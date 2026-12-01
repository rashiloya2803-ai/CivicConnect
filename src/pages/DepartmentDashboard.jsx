
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./DepartmentDashboard.css";
import { useLanguage } from "../LanguageContext";
import ComplaintMap from "../ComplaintMap";

import {
  LayoutDashboard,
  ClipboardList,
  Clock,
  CheckCircle,
  XCircle,
  LogOut,
  RefreshCw,
  MapPin,
  User,
  AlertCircle,
  X,
} from "lucide-react";

const API_URL = "http://https://civicconnect-backend-9h33.onrender.com//api/officer";

function DepartmentDashboard() {
  const navigate = useNavigate();
  const { language, changeLanguage } = useLanguage();

  const isHindi = language === "hi";

  // All dashboard translations
  const translations = {
    en: {
      loading: "Loading Department Dashboard...",
      workspace: "WORKSPACE",
      dashboard: "Dashboard",
      departmentComplaints: "Department Complaints",
      logout: "Logout",
      heading: "Department Dashboard",
      subtitle: "Manage and resolve complaints assigned to your department.",
      officer: "Department Officer",
      department: "Department",
      retry: "Retry",
      total: "Total Complaints",
      pending: "Pending",
      inProgress: "In Progress",
      resolved: "Resolved",
      rejected: "Rejected",
      review: "Review complaints assigned to",
      refresh: "Refresh",
      all: "All",
      noComplaints: "No complaints found",
      noComplaintsText: "There are no complaints under this filter.",
      reportedBy: "Reported by",
      citizen: "Citizen",
      viewDetails: "View Details",
      details: "Complaint Details",
      category: "Category",
      description: "Description",
      location: "Location",
      currentStatus: "Current Status",
      gps: "GPS Coordinates",
      resolutionRemarks: "Resolution Remarks",
      updateComplaint: "Update Complaint",
      newStatus: "New Status",
      remarks: "Remarks",
      remarksPlaceholder: "Enter work progress or resolution remarks...",
      updating: "Updating...",
      saveUpdate: "Save Status Update",
      history: "Status History",
      noRemarks: "No remarks added.",
      noHistory: "No status history available yet.",
      invalidSession:
        "Your session is invalid or your officer account is not authorized.",
      loadError: "Unable to load department dashboard.",
      somethingWrong: "Something went wrong.",
      detailsError: "Unable to load complaint details.",
      resolutionRequired:
        "Please enter resolution remarks before resolving the complaint.",
      updateError: "Unable to update complaint.",
      updateSuccess: "Complaint status updated successfully!",
      roads: "Roads Department",
      accidents: "Accidents Department",
      water: "Water Issues Department",
      electricity: "Electricity Department",
      cleanliness: "Cleanliness Department",
      other: "Other Department",
    },

    hi: {
      loading: "विभागीय डैशबोर्ड लोड हो रहा है...",
      workspace: "कार्यस्थल",
      dashboard: "डैशबोर्ड",
      departmentComplaints: "विभाग की शिकायतें",
      logout: "लॉग आउट",
      heading: "विभागीय डैशबोर्ड",
      subtitle:
        "अपने विभाग को सौंपी गई शिकायतों का प्रबंधन करें और उनका समाधान करें।",
      officer: "विभागीय अधिकारी",
      department: "विभाग",
      retry: "दोबारा प्रयास करें",
      total: "कुल शिकायतें",
      pending: "लंबित",
      inProgress: "कार्य प्रगति पर",
      resolved: "समाधान हो गया",
      rejected: "अस्वीकृत",
      review: "आपके विभाग को सौंपी गई शिकायतें देखें:",
      refresh: "रिफ्रेश करें",
      all: "सभी",
      noComplaints: "कोई शिकायत नहीं मिली",
      noComplaintsText: "इस फ़िल्टर में कोई शिकायत उपलब्ध नहीं है।",
      reportedBy: "शिकायतकर्ता",
      citizen: "नागरिक",
      viewDetails: "विवरण देखें",
      details: "शिकायत का विवरण",
      category: "श्रेणी",
      description: "विवरण",
      location: "स्थान",
      currentStatus: "वर्तमान स्थिति",
      gps: "GPS निर्देशांक",
      resolutionRemarks: "समाधान संबंधी टिप्पणी",
      updateComplaint: "शिकायत अपडेट करें",
      newStatus: "नई स्थिति",
      remarks: "टिप्पणी",
      remarksPlaceholder: "कार्य की प्रगति या समाधान का विवरण लिखें...",
      updating: "अपडेट हो रहा है...",
      saveUpdate: "स्थिति अपडेट सेव करें",
      history: "स्थिति का इतिहास",
      noRemarks: "कोई टिप्पणी नहीं जोड़ी गई।",
      noHistory: "अभी तक कोई स्थिति इतिहास उपलब्ध नहीं है।",
      invalidSession:
        "आपका सेशन अमान्य है या आपका अधिकारी अकाउंट अधिकृत नहीं है।",
      loadError: "विभागीय डैशबोर्ड लोड नहीं हो सका।",
      somethingWrong: "कुछ गलत हो गया।",
      detailsError: "शिकायत का विवरण लोड नहीं हो सका।",
      resolutionRequired:
        "शिकायत का समाधान करने से पहले कृपया समाधान संबंधी टिप्पणी लिखें।",
      updateError: "शिकायत अपडेट नहीं हो सकी।",
      updateSuccess: "शिकायत की स्थिति सफलतापूर्वक अपडेट हो गई!",
      roads: "सड़क विभाग",
      accidents: "दुर्घटना विभाग",
      water: "जल विभाग",
      electricity: "बिजली विभाग",
      cleanliness: "स्वच्छता विभाग",
      other: "अन्य विभाग",
    },
  };

  const t = (key) => translations[isHindi ? "hi" : "en"][key] || key;

  // Translate department names without changing database values
  const getDepartmentName = (name) => {
    if (!name) return t("department");
    if (!isHindi) return name;

    const departments = {
      Roads: t("roads"),
      Accidents: t("accidents"),
      "Water Issues": t("water"),
      Electricity: t("electricity"),
      Cleanliness: t("cleanliness"),
      Other: t("other"),
    };

    return departments[name] || name;
  };

  // Translate complaint statuses only for display
  const getStatusName = (status) => {
    const statuses = {
      Pending: t("pending"),
      "In Progress": t("inProgress"),
      Resolved: t("resolved"),
      Rejected: t("rejected"),
    };

    return statuses[status] || status;
  };

  // Translate categories only for display
  const getCategoryName = (category) => {
    if (!isHindi) return category;

    const categories = {
      Roads: "सड़कें",
      Potholes: "सड़क के गड्ढे",
      Accidents: "दुर्घटनाएँ",
      "Water Issues": "जल संबंधी समस्याएँ",
      Electricity: "बिजली",
      Cleanliness: "स्वच्छता",
      Garbage: "कचरा",
      Other: "अन्य",
    };

    return categories[category] || category;
  };

  const [statistics, setStatistics] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
    rejected: 0,
  });

  const [department, setDepartment] = useState("");
  const [complaints, setComplaints] = useState([]);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [filter, setFilter] = useState("All");
  const [remarks, setRemarks] = useState("");
  const [newStatus, setNewStatus] = useState("In Progress");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");
  // Notification states
const [notifications, setNotifications] = useState([]);
const [showNotifications, setShowNotifications] = useState(false);
  const token = localStorage.getItem("token");
const [progressDescription, setProgressDescription] = useState("");
const [progressImage, setProgressImage] = useState(null);
const [postingProgress, setPostingProgress] = useState(false);
  const authHeaders = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Fetch dashboard data
  const fetchDashboard = async () => {
    try {
      setError("");

      const [dashboardResponse, complaintsResponse] = await Promise.all([
        fetch(`${API_URL}/dashboard`, {
          headers: authHeaders,
        }),
        fetch(`${API_URL}/complaints`, {
          headers: authHeaders,
        }),
      ]);

      if (
        dashboardResponse.status === 401 ||
        dashboardResponse.status === 403 ||
        complaintsResponse.status === 401 ||
        complaintsResponse.status === 403
      ) {
        setError(t("invalidSession"));
        return;
      }

      if (!dashboardResponse.ok || !complaintsResponse.ok) {
        throw new Error(t("loadError"));
      }

      const dashboardData = await dashboardResponse.json();
      const complaintsData = await complaintsResponse.json();

      setDepartment(dashboardData.department || "");
      setStatistics(dashboardData.statistics || {});
      setComplaints(
        Array.isArray(complaintsData) ? complaintsData : []
      );
    } catch (err) {
      setError(err.message || t("somethingWrong"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    fetchDashboard();
  }, []);

  // Open complaint details
  const openComplaint = async (id) => {
    try {
      const response = await fetch(`${API_URL}/complaints/${id}`, {
        headers: authHeaders,
      });

      if (!response.ok) {
        throw new Error(t("detailsError"));
      }

      const data = await response.json();

      setSelectedComplaint(data);
      setNewStatus(data.status || "Pending");
      setRemarks("");
      setProgressDescription("");
setProgressImage(null);
    } catch (err) {
      setError(err.message || t("detailsError"));
    }
  };

  // Update complaint status
 const postProgressUpdate = async () => {
  if (!progressDescription.trim()) {
    alert(
      isHindi
        ? "कृपया प्रगति का विवरण लिखें।"
        : "Please enter a progress description."
    );
    return;
  }
  if (!progressImage) {
  alert(
    isHindi
      ? "कृपया प्रगति की फोटो अपलोड करें।"
      : "Please upload a progress photo."
  );
  return;
}

  try {
    setUpdating(true);
    setPostingProgress(true);

    // First: Update complaint status
    const statusResponse = await fetch(
      `${API_URL}/complaints/${selectedComplaint._id}/status`,
      {
        method: "PATCH",
        headers: authHeaders,
        body: JSON.stringify({
          status: newStatus,
          remarks: progressDescription,
        }),
      }
    );

    const statusData = await statusResponse.json();

    if (!statusResponse.ok) {
      throw new Error(statusData.message || t("updateError"));
    }

   // Second: Post progress description and image
const formData = new FormData();
formData.append("description", progressDescription);
formData.append("image", progressImage);

    const progressResponse = await fetch(
      `${API_URL}/complaints/${selectedComplaint._id}/progress`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      }
    );

    const progressData = await progressResponse.json();

    if (!progressResponse.ok) {
      throw new Error(
        progressData.message ||
          "Status updated, but progress could not be posted."
      );
    }

    // Refresh complaint details
    const detailsResponse = await fetch(
      `${API_URL}/complaints/${selectedComplaint._id}`,
      {
        headers: authHeaders,
      }
    );

    if (!detailsResponse.ok) {
      throw new Error("Update saved, but complaint details could not refresh.");
    }

    const updatedComplaint = await detailsResponse.json();

    setSelectedComplaint(updatedComplaint);
    setProgressDescription("");
    setProgressImage(null);
    setRemarks("");

    await fetchDashboard();

    alert(
      isHindi
        ? "शिकायत की स्थिति और प्रगति सफलतापूर्वक अपडेट हो गई!"
        : "Complaint status and progress updated successfully!"
    );
  } catch (error) {
    alert(error.message);
  } finally {
    setUpdating(false);
    setPostingProgress(false);
  }
};
  // Fetch department officer notifications
const fetchNotifications = async () => {
  try {
    if (!token) return;

    const response = await fetch(
      "http://https://civicconnect-backend-9h33.onrender.com//api/notifications",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch notifications");
    }

    const data = await response.json();
    setNotifications(data);
  } catch (error) {
    console.error("Department notification error:", error);
  }
};

// Mark one notification as read
const markNotificationRead = async (id) => {
  try {
    const response = await fetch(
      `http://https://civicconnect-backend-9h33.onrender.com//api/notifications/${id}/read`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.ok) {
      fetchNotifications();
    }
  } catch (error) {
    console.error("Mark notification error:", error);
  }
};

// Mark all notifications as read
const markAllNotificationsRead = async () => {
  try {
    const response = await fetch(
      "http://https://civicconnect-backend-9h33.onrender.com//api/notifications/read-all",
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.ok) {
      fetchNotifications();
    }
  } catch (error) {
    console.error("Mark all notifications error:", error);
  }
};
// Automatically refresh notifications every 30 seconds
useEffect(() => {
  if (!token) return;

  fetchNotifications();

  const interval = setInterval(() => {
    fetchNotifications();
  }, 30000);

  return () => clearInterval(interval);
}, []);
  // Filter complaints using original English status values
  const filteredComplaints =
    filter === "All"
      ? complaints
      : complaints.filter(
          (complaint) => complaint.status === filter
        );

  const statusColor = (status) => {
    switch (status) {
      case "Resolved":
        return "#237a45";
      case "In Progress":
        return "#8a6515";
      case "Rejected":
        return "#b33a3a";
      default:
        return "#555";
    }
  };

  const statCards = [
    {
      label: t("total"),
      value: statistics.total,
      icon: ClipboardList,
    },
    {
      label: t("pending"),
      value: statistics.pending,
      icon: Clock,
    },
    {
      label: t("inProgress"),
      value: statistics.inProgress,
      icon: RefreshCw,
    },
    {
      label: t("resolved"),
      value: statistics.resolved,
      icon: CheckCircle,
    },
    {
      label: t("rejected"),
      value: statistics.rejected,
      icon: XCircle,
    },
  ];

  const statusOptions = [
    { value: "Pending", label: t("pending") },
    { value: "In Progress", label: t("inProgress") },
    { value: "Resolved", label: t("resolved") },
    { value: "Rejected", label: t("rejected") },
  ];

  if (loading) {
    return (
      <div style={styles.center}>
        {t("loading")}
      </div>
    );
  }

  return (
    <div className="department-page" style={styles.page}>
      {/* Sidebar */}
      <aside className="department-sidebar" style={styles.sidebar}>
        <div style={styles.logo}>
          <LayoutDashboard size={25} />
          <span>CivicConnect</span>
        </div>

        <div style={styles.sidebarSection}>
          <p style={styles.sidebarHeading}>
            {t("workspace")}
          </p>

          <div style={styles.activeMenu}>
            <LayoutDashboard size={18} />
            {t("dashboard")}
          </div>

          <div
  style={{
    ...styles.menuItem,
    cursor: "pointer",
  }}
  onClick={() => {
    document
      .getElementById("department-complaints")
      ?.scrollIntoView({ behavior: "smooth" });
  }}
>
  <ClipboardList size={20} />
  <span>Department Complaints</span>
</div>
        </div>

        <div style={styles.sidebarBottom}>
          <button
            style={styles.logoutButton}
            onClick={logout}
          >
            <LogOut size={18} />
            {t("logout")}
          </button>
        </div>
      </aside>

      {/* Main Dashboard */}
      <main className="department-main" style={styles.main}>
        
<header className="department-header" style={styles.header}>
  <div>
    <h1 style={styles.heading}>
      {t("heading")}
    </h1>

    <p style={styles.subtitle}>
      {t("subtitle")}
    </p>
  </div>

  <div className="department-header-right" style={styles.headerRight}>
    {/* Notification Bell */}
    <div style={styles.notificationWrapper}>
      <button
        type="button"
        style={styles.notificationButton}
        onClick={() => setShowNotifications((prev) => !prev)}
      >
        🔔
        {notifications.filter((n) => !n.isRead).length > 0 && (
          <span style={styles.notificationCount}>
            {notifications.filter((n) => !n.isRead).length}
          </span>
        )}
      </button>

      {showNotifications && (
        <div style={styles.notificationDropdown}>
          <div style={styles.notificationHeading}>
            <strong>
              {isHindi ? "सूचनाएँ" : "Notifications"}
            </strong>

            {notifications.some((n) => !n.isRead) && (
              <button
                type="button"
                onClick={markAllNotificationsRead}
                style={styles.markAllButton}
              >
                {isHindi ? "सभी पढ़ें" : "Mark all read"}
              </button>
            )}
          </div>

          {notifications.length === 0 ? (
            <p>
              {isHindi
                ? "अभी कोई सूचना नहीं है।"
                : "No notifications yet."}
            </p>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification._id}
                style={{
                  ...styles.notificationItem,
                  ...(notification.isRead
                    ? styles.notificationRead
                    : styles.notificationUnread),
                }}
                onClick={() =>
                  markNotificationRead(notification._id)
                }
              >
                <strong>
  {isHindi
    ? notification.hindiTitle || notification.title
    : notification.title}
</strong>
                <p>
  {isHindi
    ? notification.hindiMessage || notification.message
    : notification.message}
</p>
                <small>
                  {new Date(notification.createdAt).toLocaleString(
                    isHindi ? "hi-IN" : "en-IN"
                  )}
                </small>
              </div>
            ))
          )}
        </div>
      )}
    </div>

    {/* Language Switch */}
    <div style={styles.languageSwitch}>
      <button
        onClick={() => changeLanguage("en")}
        style={{
          ...styles.languageButton,
          ...(!isHindi ? styles.activeLanguage : {}),
        }}
      >
        EN
      </button>

      <button
        onClick={() => changeLanguage("hi")}
        style={{
          ...styles.languageButton,
          ...(isHindi ? styles.activeLanguage : {}),
        }}
      >
        हिंदी
      </button>
    </div>

    {/* Officer Information */}
    <div style={styles.officerInfo}>
      <div style={styles.avatar}>
        <User size={20} />
      </div>

      <div>
        <strong>{t("officer")}</strong>
        <p style={styles.smallText}>
          {getDepartmentName(department)}
        </p>
      </div>
    </div>
  </div>
</header>


        {/* Error Message */}
        {error && (
          <div style={styles.error}>
            <AlertCircle size={18} />

            {error}

            <button
              onClick={fetchDashboard}
              style={styles.retryButton}
            >
              {t("retry")}
            </button>
          </div>
        )}

        {/* Statistics */}
        <section style={styles.statsGrid}>
          {statCards.map((item) => {
            const Icon = item.icon;

            return (
              <div
                style={styles.statCard}
                key={item.label}
              >
                <div style={styles.statTop}>
                  <span>{item.label}</span>
                  <Icon size={20} />
                </div>

                <h2>{item.value ?? 0}</h2>
              </div>
            );
          })}
        </section>
{/* Department Complaint Map */}
<section
  style={{
    ...styles.complaintsSection,
    marginBottom: "25px",
  }}
>
  <div style={styles.sectionHeader}>
    <div>
      <h2>
        {isHindi
          ? "विभागीय शिकायत मानचित्र"
          : "Department Complaint Map"}
      </h2>

      <p>
        {isHindi
          ? "अपने विभाग की शिकायतों के स्थान देखें।"
          : "View complaint locations reported to your department."}
      </p>
    </div>
  </div>

  <ComplaintMap department={department} />
</section>
        {/* Complaints Section */}
<section
  id="department-complaints"
  style={styles.complaintsSection}
>
          <div style={styles.sectionHeader}>
            <div>
              <h2>{t("departmentComplaints")}</h2>

              <p>
                {t("review")}{" "}
                {getDepartmentName(department)}.
              </p>
            </div>

            <button
              style={styles.refreshButton}
              onClick={fetchDashboard}
            >
              <RefreshCw size={16} />
              {t("refresh")}
            </button>
          </div>

          {/* Complaint Filters */}
          <div style={styles.filters}>
            {[
              "All",
              "Pending",
              "In Progress",
              "Resolved",
              "Rejected",
            ].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                style={{
                  ...styles.filterButton,
                  ...(filter === status
                    ? styles.activeFilter
                    : {}),
                }}
              >
                {status === "All"
                  ? t("all")
                  : getStatusName(status)}
              </button>
            ))}
          </div>

          {/* Empty State */}
          {filteredComplaints.length === 0 ? (
            <div style={styles.empty}>
              <ClipboardList size={35} />

              <h3>{t("noComplaints")}</h3>

              <p>{t("noComplaintsText")}</p>
            </div>
          ) : (
            <div style={styles.complaintList}>
              {filteredComplaints.map((complaint) => (
                <div
                  style={styles.complaintCard}
                  key={complaint._id}
                >
                  <div style={styles.complaintTop}>
                    <span style={styles.category}>
                      {getCategoryName(complaint.category)}
                    </span>

                    <span
                      style={{
                        ...styles.status,
                        color: statusColor(complaint.status),
                      }}
                    >
                      {getStatusName(complaint.status)}
                    </span>
                  </div>

                  <h3>{complaint.title}</h3>

                  <p style={styles.description}>
                    {complaint.description}
                  </p>

                  <p style={styles.location}>
                    <MapPin size={15} />
                    {complaint.location}
                  </p>

                  <div style={styles.cardFooter}>
                    <span>
                      {t("reportedBy")}:{" "}
                      {complaint.submittedBy?.name || t("citizen")}
                    </span>

                    <button
                      style={styles.viewButton}
                      onClick={() =>
                        openComplaint(complaint._id)
                      }
                    >
                      {t("viewDetails")}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Complaint Details Modal */}
      {selectedComplaint && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <div style={styles.modalHeader}>
              <h2>{t("details")}</h2>

              <button
                style={styles.closeButton}
                onClick={() => setSelectedComplaint(null)}
              >
                <X size={22} />
              </button>
            </div>

            <h3>{selectedComplaint.title}</h3>

            <p>
              <strong>{t("category")}:</strong>{" "}
              {getCategoryName(selectedComplaint.category)}
            </p>

            <p>
              <strong>{t("description")}:</strong>{" "}
              {selectedComplaint.description}
            </p>

            <p>
              <strong>{t("location")}:</strong>{" "}
              {selectedComplaint.location}
            </p>

            <p>
              <strong>{t("reportedBy")}:</strong>{" "}
              {selectedComplaint.submittedBy?.name || t("citizen")}
            </p>

            <p>
              <strong>{t("currentStatus")}:</strong>{" "}
              {getStatusName(selectedComplaint.status)}
            </p>

            {selectedComplaint.latitude != null &&
              selectedComplaint.longitude != null && (
                <p>
                  <strong>{t("gps")}:</strong>{" "}
                  {selectedComplaint.latitude},{" "}
                  {selectedComplaint.longitude}
                </p>
              )}

            {selectedComplaint.resolutionDetails && (
              <p>
                <strong>{t("resolutionRemarks")}:</strong>{" "}
                {selectedComplaint.resolutionDetails}
              </p>
            )}

            {/* Update Complaint */}
            <div style={styles.updateSection}>
              <h3>{t("updateComplaint")}</h3>

              <label style={styles.label}>
                {t("newStatus")}
              </label>

              <select
                style={styles.select}
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
              >
                {statusOptions.map((option) => (
                  <option
                    key={option.value}
                    value={option.value}
                  >
                    {option.label}
                  </option>
                ))}
              </select>

                
             
            </div>
            {/* Progress Updates */}
<div style={styles.history}>
  <h3>
  {isHindi ? "शिकायत स्थिति और प्रगति अपडेट" : "Complaint Status & Progress Update"}
</h3>

  <textarea
    value={progressDescription}
    onChange={(e) => setProgressDescription(e.target.value)}
    placeholder={
      isHindi
        ? "कार्य की प्रगति का विवरण लिखें..."
        : "Describe the progress made..."
    }
    style={styles.textarea}
  />

  <input
    type="file"
    accept="image/jpeg,image/png,image/webp"
    onChange={(e) =>
      setProgressImage(e.target.files[0] || null)
    }
  />

  {progressImage && (
    <p>{progressImage.name}</p>
  )}

  <button
    onClick={postProgressUpdate}
    disabled={postingProgress}
    style={styles.saveButton}
  >
    {postingProgress
      ? isHindi
        ? "पोस्ट हो रहा है..."
        : "Posting..."
      : isHindi
        ? "प्रगति अपडेट पोस्ट करें"
        : "Post Progress Update"}
  </button>

  <h3>{isHindi ? "पहले के अपडेट" : "Previous Updates"}</h3>

  {selectedComplaint.progressUpdates?.length > 0 ? (
    selectedComplaint.progressUpdates.map((update, index) => (
      <div key={update._id || index} style={styles.historyItem}>
        <p>{update.description}</p>

        {update.imageUrl && (
          <img
            src={update.imageUrl}
            alt="Progress"
            style={{
              maxWidth: "100%",
              maxHeight: "250px",
              borderRadius: "8px",
              marginTop: "10px",
            }}
          />
        )}

        <small>
          {update.department} ·{" "}
          {new Date(update.createdAt).toLocaleString()}
        </small>
      </div>
    ))
  ) : (
    <p>
      {isHindi
        ? "अभी तक कोई प्रगति अपडेट नहीं है।"
        : "No progress updates yet."}
    </p>
  )}
</div>
            {/* Status History */}
            <div style={styles.history}>
              <h3>{t("history")}</h3>

              {selectedComplaint.statusHistory?.length > 0 ? (
                selectedComplaint.statusHistory.map(
                  (item, index) => (
                    <div
                      style={styles.historyItem}
                      key={index}
                    >
                      <strong>
                        {getStatusName(item.status)}
                      </strong>

                      <p>
                        {item.remarks || t("noRemarks")}
                      </p>

                      <small>
                        {item.changedAt
                          ? new Date(
                              item.changedAt
                            ).toLocaleString(
                              isHindi ? "hi-IN" : "en-IN"
                            )
                          : ""}
                      </small>
                    </div>
                  )
                )
              ) : (
                <p>{t("noHistory")}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    background: "#f5f5f5",
    color: "#171717",
    fontFamily: "Arial, sans-serif",
  },

  sidebar: {
    width: "235px",
    background: "#171717",
    color: "white",
    padding: "25px 18px",
    display: "flex",
    flexDirection: "column",
    flexShrink: 0,
  },

  logo: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontSize: "20px",
    fontWeight: "bold",
    padding: "5px",
    marginBottom: "55px",
  },

  sidebarSection: {
    flex: 1,
  },

  sidebarHeading: {
    fontSize: "11px",
    color: "#999",
    letterSpacing: "1.5px",
    marginBottom: "18px",
  },

  activeMenu: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "13px",
    background: "#383838",
    borderRadius: "7px",
    fontSize: "14px",
  },

  menuItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "13px",
    color: "#bbb",
    fontSize: "14px",
  },

  sidebarBottom: {
    marginTop: "auto",
  },

  logoutButton: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    width: "100%",
    padding: "13px",
    background: "transparent",
    border: "1px solid #555",
    borderRadius: "7px",
    color: "white",
    cursor: "pointer",
  },

  main: {
    flex: 1,
    padding: "32px",
    minWidth: 0,
  },

  headerRight: {
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  flexDirection: "row",
  gap: "16px",
  marginLeft: "auto",
  flexWrap: "nowrap",
},

  heading: {
    fontSize: "27px",
    margin: 0,
  },

  subtitle: {
    color: "#777",
    marginTop: "8px",
    fontSize: "14px",
  },

  
  languageSwitch: {
    display: "flex",
    gap: "6px",
  },

  languageButton: {
    padding: "8px 12px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    background: "white",
    color: "#171717",
    cursor: "pointer",
    fontWeight: "bold",
  },

  activeLanguage: {
    background: "#171717",
    color: "white",
    borderColor: "#171717",
  },

  officerInfo: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  avatar: {
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    background: "#e5e5e5",
    display: "grid",
    placeItems: "center",
  },

  smallText: {
    margin: "5px 0 0",
    color: "#777",
    fontSize: "12px",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(155px, 1fr))",
    gap: "15px",
    marginBottom: "30px",
  },

  statCard: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    border: "1px solid #e5e5e5",
  },

  statTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "#666",
    fontSize: "13px",
    gap: "8px",
  },

  error: {
    padding: "14px",
    background: "#fff0f0",
    color: "#a22",
    border: "1px solid #e5baba",
    borderRadius: "8px",
    marginBottom: "20px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    flexWrap: "wrap",
  },

  retryButton: {
    marginLeft: "auto",
    padding: "7px 12px",
    cursor: "pointer",
  },

  complaintsSection: {
    background: "white",
    border: "1px solid #e5e5e5",
    borderRadius: "10px",
    padding: "24px",
  },

  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "15px",
    flexWrap: "wrap",
  },

  refreshButton: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "9px 13px",
    background: "white",
    border: "1px solid #ccc",
    borderRadius: "6px",
    cursor: "pointer",
  },

  filters: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
    margin: "22px 0",
  },

  filterButton: {
    padding: "9px 14px",
    border: "1px solid #ddd",
    borderRadius: "20px",
    background: "white",
    cursor: "pointer",
    fontSize: "12px",
  },

  activeFilter: {
    background: "#171717",
    color: "white",
    borderColor: "#171717",
  },

  empty: {
    textAlign: "center",
    padding: "45px 15px",
    color: "#888",
  },

  complaintList: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "16px",
  },

  complaintCard: {
    border: "1px solid #e5e5e5",
    borderRadius: "9px",
    padding: "18px",
  },

  complaintTop: {
    display: "flex",
    justifyContent: "space-between",
    gap: "10px",
    marginBottom: "14px",
  },

  category: {
    fontSize: "12px",
    color: "#666",
    background: "#eee",
    padding: "5px 9px",
    borderRadius: "4px",
  },

  status: {
    fontSize: "12px",
    fontWeight: "bold",
  },

  description: {
    color: "#666",
    fontSize: "13px",
    lineHeight: 1.5,
  },

  location: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    color: "#777",
    fontSize: "12px",
  },

  cardFooter: {
    borderTop: "1px solid #eee",
    paddingTop: "13px",
    marginTop: "15px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px",
    flexWrap: "wrap",
    fontSize: "11px",
    color: "#777",
  },

  viewButton: {
    padding: "8px 12px",
    background: "#171717",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  center: {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    fontFamily: "Arial, sans-serif",
  },

  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.55)",
    display: "grid",
    placeItems: "center",
    padding: "15px",
    zIndex: 1000,
  },

  modal: {
    background: "white",
    width: "100%",
    maxWidth: "650px",
    maxHeight: "90vh",
    overflowY: "auto",
    borderRadius: "12px",
    padding: "25px",
  },

  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  closeButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
  },

  updateSection: {
    borderTop: "1px solid #eee",
    marginTop: "22px",
    paddingTop: "15px",
  },

  label: {
    display: "block",
    fontSize: "13px",
    fontWeight: "bold",
    margin: "14px 0 7px",
  },

  select: {
    width: "100%",
    padding: "11px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    background: "white",
  },

  textarea: {
    width: "100%",
    minHeight: "90px",
    padding: "11px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    resize: "vertical",
    boxSizing: "border-box",
  },

  saveButton: {
    marginTop: "14px",
    padding: "12px 18px",
    background: "#171717",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  history: {
    borderTop: "1px solid #eee",
    marginTop: "25px",
    paddingTop: "15px",
  },

  historyItem: {
    borderLeft: "3px solid #777",
    padding: "5px 12px",
    margin: "12px 0",
  },
  progressSection: {
  marginTop: "20px",
  padding: "15px",
  border: "1px solid #ddd",
  borderRadius: "10px",
  background: "#fff",
},

progressTextarea: {
  width: "100%",
  minHeight: "90px",
  padding: "10px",
  marginTop: "10px",
  marginBottom: "10px",
  border: "1px solid #ccc",
  borderRadius: "6px",
  resize: "vertical",
  fontFamily: "inherit",
  boxSizing: "border-box",
},

progressButton: {
  background: "#000",
  color: "#fff",
  border: "none",
  padding: "10px 16px",
  borderRadius: "6px",
  cursor: "pointer",
  marginTop: "10px",
},

progressItem: {
  padding: "12px",
  marginTop: "12px",
  border: "1px solid #eee",
  borderRadius: "8px",
  background: "#fafafa",
},
  notificationWrapper: {
  position: "relative",
  display: "inline-block",
    flexShrink: 0,
},

notificationButton: {
  position: "relative",
  background: "#171717",
  color: "white",
  border: "none",
  borderRadius: "7px",
  padding: "9px 13px",
  fontSize: "20px",
  cursor: "pointer",
},

notificationCount: {
  position: "absolute",
  top: "-7px",
  right: "-7px",
  background: "#d22",
  color: "white",
  fontSize: "11px",
  fontWeight: "bold",
  borderRadius: "50%",
  minWidth: "19px",
  height: "19px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
},

notificationDropdown: {
  position: "absolute",
  top: "48px",
  right: 0,
  width: "330px",
  maxHeight: "400px",
  overflowY: "auto",
  background: "white",
  color: "#171717",
  border: "1px solid #ddd",
  borderRadius: "10px",
  boxShadow: "0 5px 20px rgba(0,0,0,0.2)",
  zIndex: 2000,
  padding: "12px",
},

notificationHeading: {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  paddingBottom: "10px",
  borderBottom: "1px solid #eee",
},

markAllButton: {
  background: "none",
  border: "none",
  cursor: "pointer",
  fontSize: "12px",
  textDecoration: "underline",
},

notificationItem: {
  padding: "12px 8px",
  borderBottom: "1px solid #eee",
  cursor: "pointer",
},

notificationUnread: {
  background: "#f3f3f3",
},

notificationRead: {
  opacity: 0.7,
},
};

export default DepartmentDashboard;
