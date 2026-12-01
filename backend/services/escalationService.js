const Incident = require("../models/Incident");
const Notification = require("../models/Notification");
const User = require("../models/User");

const DAY = 24 * 60 * 60 * 1000;

// Create a notification
async function createNotification(
  recipient,
  incident,
  title,
  message,
  hindiTitle,
  hindiMessage,
  type
) {
  if (!recipient) return;

  await Notification.create({
    recipient,
    incident: incident._id,
    title,
    message,
    hindiTitle,
    hindiMessage,
    type,
  });
}

async function checkComplaintEscalations() {
  try {
    const now = new Date();

    // Only unresolved complaints are checked.
    const incidents = await Incident.find({
      status: { $in: ["Pending", "In Progress"] },
    });

    const admins = await User.find({ role: "admin" }).select("_id");

    const officers = await User.find({ role: "officer" }).select(
      "_id department"
    );

    for (const incident of incidents) {
      const latestHistory =
        incident.statusHistory.length > 0
          ? incident.statusHistory[incident.statusHistory.length - 1]
          : null;

      const statusStartDate = latestHistory
        ? latestHistory.changedAt
        : incident.createdAt;

      const daysElapsed = (now - statusStartDate) / DAY;

      const assignedOfficers = officers.filter(
        (officer) => officer.department === incident.department
      );

      const recipients = [
        incident.submittedBy,
        ...admins.map((admin) => admin._id),
        ...assignedOfficers.map((officer) => officer._id),
      ];

      // Pending for 3 days: first escalation.
      if (incident.status === "Pending" && daysElapsed >= 3) {
        if (
          !incident.lastEscalationAt ||
          incident.lastEscalationAt < statusStartDate
        ) {
          for (const recipient of recipients) {
            await createNotification(
              recipient,
              incident,
              "Complaint Pending for 3 Days",
              `Complaint "${incident.title}" has remained Pending for 3 days.`,
              "शिकायत 3 दिनों से लंबित है",
              `शिकायत "${incident.title}" पिछले 3 दिनों से लंबित है।`,
              "Escalation"
            );
          }

          incident.escalationLevel = 1;
          incident.isEscalated = true;
          incident.lastEscalationAt = now;
          incident.lastReminderAt = now;

          await incident.save();
        }
      }

      // In Progress for 7 days: escalation.
      if (incident.status === "In Progress" && daysElapsed >= 7) {
        if (
          !incident.lastEscalationAt ||
          incident.lastEscalationAt < statusStartDate
        ) {
          for (const recipient of recipients) {
            await createNotification(
              recipient,
              incident,
              "Complaint Resolution Delayed",
              `Complaint "${incident.title}" has remained In Progress for 7 days.`,
              "शिकायत के समाधान में देरी",
              `शिकायत "${incident.title}" पिछले 7 दिनों से प्रक्रिया में है।`,
              "Escalation"
            );
          }

          incident.escalationLevel += 1;
          incident.isEscalated = true;
          incident.lastEscalationAt = now;
          incident.lastReminderAt = now;

          await incident.save();
        }
      }

      // Send reminders every 3 days after escalation.
      if (
        incident.isEscalated &&
        incident.lastEscalationAt &&
        incident.lastReminderAt &&
        now - incident.lastReminderAt >= 3 * DAY
      ) {
        for (const recipient of recipients) {
          await createNotification(
            recipient,
            incident,
            "Complaint Follow-up Reminder",
            `Complaint "${incident.title}" is still unresolved. Please review it.`,
            "शिकायत के लिए अनुस्मारक",
            `शिकायत "${incident.title}" का अभी तक समाधान नहीं हुआ है। कृपया इसकी समीक्षा करें।`,
            "Reminder"
          );
        }

        incident.lastReminderAt = now;
        await incident.save();
      }
    }

    console.log("Automatic complaint escalation check completed.");
  } catch (error) {
    console.error("Escalation service error:", error);
  }
}

module.exports = checkComplaintEscalations;