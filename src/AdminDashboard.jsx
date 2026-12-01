
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "./LanguageContext";
import ComplaintMap from "./ComplaintMap";

import {
  ShieldCheck,
  LogOut,
  LayoutDashboard,
  ClipboardList,
  Search,
  MapPin,
  Heart,
  Clock3,
  CheckCircle2,
  AlertCircle,
  Menu,
  ArrowLeft,
} from "lucide-react";

import "./AdminDashboard.css";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";
function AdminDashboard() {
  const navigate = useNavigate();
  const { language, changeLanguage } = useLanguage();
  const isHindi = language === "hi";
  // Notification states
const [notifications, setNotifications] = useState([]);
const [showNotifications, setShowNotifications] = useState(false);
  const [activeSection, setActiveSection] = useState("dashboard");

  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [selectedProgressIncident, setSelectedProgressIncident] = useState(null);
  const text = {
    logoSubtitle: isHindi ? "प्रशासन" : "ADMINISTRATION",
    menu: isHindi ? "मेन्यू" : "MENU",
    dashboard: isHindi ? "डैशबोर्ड" : "Dashboard",
    complaints: isHindi ? "शिकायतें" : "Complaints",
    administrator: isHindi ? "प्रशासक" : "Administrator",
    systemAdmin: isHindi ? "सिस्टम एडमिन" : "System Admin",
    logout: isHindi ? "लॉग आउट" : "Logout",
    welcome: isHindi ? "नमस्कार, एडमिन।" : "Good day, Admin.",
    overviewDescription: isHindi
      ? "आपके समुदाय की नागरिक शिकायतों का अवलोकन।"
      : "Here's an overview of civic complaints in your community.",
    complaintOverview: isHindi
      ? "शिकायतों का अवलोकन"
      : "Complaint Overview",
    totalComplaints: isHindi ? "कुल शिकायतें" : "Total Complaints",
    allSubmissions: isHindi
      ? "सभी नागरिक शिकायतें"
      : "All citizen submissions",
    pending: isHindi ? "लंबित" : "Pending",
    awaitingAction: isHindi
      ? "कार्रवाई की प्रतीक्षा में"
      : "Awaiting action",
    inProgress: isHindi ? "प्रगति पर" : "In Progress",
    currentlyHandled: isHindi
      ? "वर्तमान में निपटाई जा रही हैं"
      : "Currently being handled",
    resolved: isHindi ? "समाधान हो गया" : "Resolved",
    successfullyResolved: isHindi
      ? "सफलतापूर्वक हल की गई"
      : "Successfully resolved",
    allComplaints: isHindi ? "सभी शिकायतें" : "All Complaints",
    manageDescription: isHindi
      ? "नागरिकों द्वारा दर्ज की गई समस्याओं का प्रबंधन और निगरानी करें।"
      : "Manage and monitor citizen-reported issues.",
    complaintsCount: isHindi ? "शिकायतें" : "complaints",
    searchPlaceholder: isHindi
      ? "शिकायतें, नागरिक या स्थान खोजें..."
      : "Search complaints, citizens, locations...",
    allStatuses: isHindi ? "सभी स्थितियाँ" : "All Statuses",
    loading: isHindi
      ? "शिकायतें लोड हो रही हैं..."
      : "Loading complaints...",
    fetchError: isHindi
      ? "शिकायतें लोड नहीं हो सकीं। कृपया पुनः प्रयास करें।"
      : "Unable to load complaints. Please try again.",
    noComplaints: isHindi
      ? "कोई शिकायत नहीं मिली।"
      : "No complaints found.",
    complaint: isHindi ? "शिकायत" : "COMPLAINT",
    citizen: isHindi ? "नागरिक" : "CITIZEN",
    location: isHindi ? "स्थान" : "LOCATION",
    status: isHindi ? "स्थिति" : "STATUS",
    department: isHindi ? "विभाग" : "DEPARTMENT",
    unassigned: isHindi ? "आवंटित नहीं" : "Unassigned",
    departmentUpdateSuccess: isHindi
      ? "विभाग सफलतापूर्वक अपडेट हो गया!"
      : "Department assigned successfully!",
    departmentUpdateError: isHindi
      ? "विभाग अपडेट नहीं हो सका।"
      : "Failed to update department.",
    likes: isHindi ? "पसंद" : "LIKES",
    date: isHindi ? "तारीख" : "DATE",
    unknownCitizen: isHindi ? "अज्ञात नागरिक" : "Unknown Citizen",
    noEmail: isHindi ? "ईमेल उपलब्ध नहीं" : "No email",
    notProvided: isHindi ? "उपलब्ध नहीं" : "Not provided",
    updateSuccess: isHindi
      ? "शिकायत की स्थिति सफलतापूर्वक अपडेट हो गई!"
      : "Complaint status updated successfully!",
    updateError: isHindi
      ? "शिकायत अपडेट करने में विफल।"
      : "Failed to update complaint",

  };

  const statusLabels = {
    Pending: isHindi ? "लंबित" : "Pending",
    "In Progress": isHindi ? "प्रगति पर" : "In Progress",
    Resolved: isHindi ? "समाधान हो गया" : "Resolved",
  };

  // Fetch complaints
  // Fetch complaints
useEffect(() => {
  let isMounted = true;

  const fetchIncidents = async () => {
    try {
      const response = await fetch(
        "https://civicconnect-backend-9h33.onrender.com/api/incidents"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch incidents");
      }

      const data = await response.json();

      if (isMounted) {
        setIncidents(data);
        setError("");
      }
    } catch (error) {
      console.error("Error fetching incidents:", error);

      if (isMounted) {
        setError(text.fetchError);
      }
    } finally {
      if (isMounted) {
        setLoading(false);
      }
    }
  };

  fetchIncidents();

  const interval = setInterval(fetchIncidents, 15000);

  return () => {
    isMounted = false;
    clearInterval(interval);
  };
}, []);

  // Fetch admin notifications
const fetchNotifications = async () => {
  try {
    const token = sessionStorage.getItem("token");

    const response = await fetch(
      "https://civicconnect-backend-9h33.onrender.com/api/notifications",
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
    console.error("Admin notification error:", error);
  }
};

// Mark one notification as read
const markNotificationRead = async (id) => {
  try {
    const token = sessionStorage.getItem("token");

    const response = await fetch(
      `https://civicconnect-backend-9h33.onrender.com/api/notifications/${id}/read`,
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
    console.error(error);
  }
};

// Mark all notifications as read
const markAllNotificationsRead = async () => {
  try {
    const token = sessionStorage.getItem("token");

    const response = await fetch(
      "https://civicconnect-backend-9h33.onrender.com/api/notifications/read-all",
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
    console.error(error);
  }
};

// Automatically refresh notifications every 30 seconds
useEffect(() => {
  fetchNotifications();

  const interval = setInterval(fetchNotifications, 30000);

  return () => clearInterval(interval);
}, []);

  // Fetch admin notifications


// Mark one notification as read


// Mark all notifications as read

// Automatically refresh notifications every 30 seconds
useEffect(() => {
  fetchNotifications();

  const interval = setInterval(fetchNotifications, 30000);

  return () => clearInterval(interval);
}, []);
  // Logout
  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    navigate("/login");
  };

  // Update complaint status
  const handleStatusUpdate = async (incidentId, newStatus) => {
    try {
      const token = sessionStorage.getItem("token");

      const response = await fetch(
        `https://civicconnect-backend-9h33.onrender.com/api/incidents/${incidentId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || text.updateError);
      }

      setIncidents((prevIncidents) =>
        prevIncidents.map((incident) =>
          incident._id === incidentId
            ? { ...incident, status: newStatus }
            : incident
        )
      );

      setError("");
      alert(text.updateSuccess);
    } catch (error) {
      setError(error.message);
      alert(error.message);
    }
  };

  // Assign complaint to a department
  const handleDepartmentUpdate = async (incidentId, newDepartment) => {
    try {
      const token = sessionStorage.getItem("token");

      const response = await fetch(
        `https://civicconnect-backend-9h33.onrender.com/api/incidents/${incidentId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            department: newDepartment,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || text.departmentUpdateError);
      }

      setIncidents((prevIncidents) =>
        prevIncidents.map((incident) =>
          incident._id === incidentId
            ? { ...incident, department: newDepartment }
            : incident
        )
      );

      setError("");
      alert(text.departmentUpdateSuccess);
    } catch (error) {
      setError(error.message);
      alert(error.message);
    }
  };

  // Complaint statistics
  const pendingCount = incidents.filter(
    (incident) => incident.status === "Pending"
  ).length;

  const progressCount = incidents.filter(
    (incident) => incident.status === "In Progress"
  ).length;

  const resolvedCount = incidents.filter(
    (incident) => incident.status === "Resolved"
  ).length;
  // Analytics chart data

// 1. Complaint Status Distribution
const statusChartData = [
  {
    name: isHindi ? "लंबित" : "Pending",
    value: pendingCount,
  },
  {
    name: isHindi ? "प्रगति पर" : "In Progress",
    value: progressCount,
  },
  {
    name: isHindi ? "समाधान हो गया" : "Resolved",
    value: resolvedCount,
  },
  {
    name: isHindi ? "अस्वीकृत" : "Rejected",
    value: incidents.filter(
      (incident) => incident.status === "Rejected"
    ).length,
  },
];

// 2. Department-wise Complaints
const departmentChartData = [
  "Roads",
  "Accidents",
  "Water Issues",
  "Electricity",
  "Cleanliness",
  "Other",
].map((department) => ({
  department: department,
  complaints: incidents.filter(
    (incident) => incident.department === department
  ).length,
}));

// 3. Resolved Complaints by Department
const resolutionChartData = departmentChartData.map((item) => ({
  department: item.department,
  resolved: incidents.filter(
    (incident) =>
      incident.department === item.department &&
      incident.status === "Resolved"
  ).length,
}));

// Chart colors
const CHART_COLORS = ["#111111", "#404040", "#737373", "#bdbdbd"];
  // Complaint search and filtering
  const filteredIncidents = incidents.filter((incident) => {
    const query = search.toLowerCase();

    const matchesSearch =
      incident.title?.toLowerCase().includes(query) ||
      incident.category?.toLowerCase().includes(query) ||
      incident.submittedBy?.name?.toLowerCase().includes(query) ||
      incident.location?.toLowerCase().includes(query);

    const matchesStatus =
      statusFilter === "All" || incident.status === statusFilter;

    return matchesSearch && matchesStatus;
  });
  const tickerIncidents = [...incidents]
  .sort(
    (a, b) =>
      new Date(b.createdAt || 0) -
      new Date(a.createdAt || 0)
  )
  .slice(0, 8);

const handleTickerClick = (incidentId) => {
  const complaintElement = document.getElementById(
    `incident-${incidentId}`
  );

  if (complaintElement) {
    complaintElement.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    complaintElement.classList.add("ticker-highlight");

    setTimeout(() => {
      complaintElement.classList.remove("ticker-highlight");
    }, 2000);
  }
};

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside
        className={`admin-sidebar ${
          sidebarOpen ? "sidebar-open" : ""
        }`}
      >
        <div className="admin-logo">
          <div className="admin-logo-icon">
            <ShieldCheck size={23} />
          </div>

          <div>
            <h2>CivicConnect</h2>
            <span>{text.logoSubtitle}</span>
          </div>
        </div>

        <div className="sidebar-label">{text.menu}</div>

        <button
  type="button"
  className={`sidebar-link ${
    activeSection === "dashboard" ? "active" : ""
  }`}
  onClick={() => {
    setActiveSection("dashboard");
    setSidebarOpen(false);
    document.getElementById("overview")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }}
>
  <LayoutDashboard size={19} />
  {text.dashboard}
</button>

<button
  type="button"
  className="sidebar-link"
  onClick={() => {
    setActiveSection("dashboard");
    setSidebarOpen(false);
    setTimeout(() => {
      document.getElementById("analytics")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  }}
>
  <LayoutDashboard size={19} />
  {isHindi ? "विश्लेषण" : "Analytics"}
</button>

<button
  type="button"
  className="sidebar-link"
  onClick={() => {
    setActiveSection("dashboard");
    setSidebarOpen(false);
    setTimeout(() => {
      document.getElementById("complaints")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  }}
>
  <ClipboardList size={19} />
  {text.complaints}
</button>
        <button
  type="button"
  className="sidebar-link"
  onClick={() => {
    setActiveSection("dashboard");
    setSidebarOpen(false);

    setTimeout(() => {
      document
        .getElementById("complaints")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 100);
  }}
>
 <button
  type="button"
  className="sidebar-link"
  onClick={() => {
    setActiveSection("dashboard");
    setSidebarOpen(false);
    setTimeout(() => {
      document.getElementById("complaints")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  }}
>
  
</button>
  
</button>
        <div className="sidebar-bottom">
          <div className="admin-user">
            <div className="admin-avatar">A</div>

            <div>
              <strong>{text.administrator}</strong>
              <span>{text.systemAdmin}</span>
            </div>
          </div>

          <button
            className="sidebar-logout"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            {text.logout}
          </button>
        </div>
      </aside>

      {/* Main Dashboard */}
      <main className="admin-main">
        {/* Topbar */}
        
<header className="admin-topbar">
  <div className="topbar-left">
    <button
      className="mobile-menu"
      onClick={() => setSidebarOpen(!sidebarOpen)}
      type="button"
    >
      <Menu size={22} />
    </button>
  </div>

  <div className="topbar-right">
    <div className="admin-status-dot"></div>
    <span>{text.administrator}</span>

    {/* Notification Bell */}
    <div className="notification-wrapper">
      <button
        type="button"
        className="notification-button"
        onClick={() => setShowNotifications((prev) => !prev)}
      >
        🔔
        {notifications.filter((n) => !n.isRead).length > 0 && (
          <span className="notification-count">
            {notifications.filter((n) => !n.isRead).length}
          </span>
        )}
      </button>

      {showNotifications && (
        <div className="notification-dropdown">
          <div className="notification-heading">
            <strong>
              {isHindi ? "सूचनाएँ" : "Notifications"}
            </strong>

            {notifications.some((n) => !n.isRead) && (
              <button
                type="button"
                onClick={markAllNotificationsRead}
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
                className={`notification-item ${
                  notification.isRead ? "read" : "unread"
                }`}
                onClick={() => markNotificationRead(notification._id)}
              >
                <strong>{notification.title}</strong>
                <p>{notification.message}</p>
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
    <div className="language-switch">
      <button
        type="button"
        onClick={() => changeLanguage("en")}
        className={language === "en" ? "active" : ""}
      >
        EN
      </button>

      <button
        type="button"
        onClick={() => changeLanguage("hi")}
        className={language === "hi" ? "active" : ""}
      >
        हिंदी
      </button>
    </div>
  </div>
</header>


        {/* Dashboard Section */}
        {activeSection === "dashboard" && (
          <section className="admin-content" id="overview">
            <div className="dashboard-welcome">
              <div>
                <h1>{text.welcome}</h1>
                <p>{text.overviewDescription}</p>
              </div>

              <div className="dashboard-date">
                <Clock3 size={16} />
                {text.complaintOverview}
              </div>
            </div>

            {/* Statistics */}
            <div className="admin-stats">
              <div className="admin-stat-card">
                <div className="stat-top">
                  <span>{text.totalComplaints}</span>
                  <div className="stat-icon black-icon">
                    <ClipboardList size={20} />
                  </div>
                </div>
                <h2>{incidents.length}</h2>
                <p>{text.allSubmissions}</p>
              </div>

              <div className="admin-stat-card">
                <div className="stat-top">
                  <span>{text.pending}</span>
                  <div className="stat-icon">
                    <AlertCircle size={20} />
                  </div>
                </div>
                <h2>{pendingCount}</h2>
                <p>{text.awaitingAction}</p>
              </div>

              <div className="admin-stat-card">
                <div className="stat-top">
                  <span>{text.inProgress}</span>
                  <div className="stat-icon">
                    <Clock3 size={20} />
                  </div>
                </div>
                <h2>{progressCount}</h2>
                <p>{text.currentlyHandled}</p>
              </div>

              <div className="admin-stat-card">
                <div className="stat-top">
                  <span>{text.resolved}</span>
                  <div className="stat-icon">
                    <CheckCircle2 size={20} />
                  </div>
                </div>
                <h2>{resolvedCount}</h2>
                <p>{text.successfullyResolved}</p>
              </div>
            </div>
{/* Analytics Dashboard */}
<section className="analytics-section" id="analytics">
  <div className="complaints-heading">
    <div>
      <h2>{isHindi ? "शिकायत विश्लेषण" : "Complaint Analytics"}</h2>
      <p>
        {isHindi
          ? "शिकायतों और विभागों के प्रदर्शन का विश्लेषण।"
          : "Visual insights into complaints and department performance."}
      </p>
    </div>
  </div>

  <div className="analytics-grid">

    {/* Chart 1: Complaint Status Distribution */}
    <div className="analytics-card">
      <h3>
        {isHindi ? "शिकायत स्थिति वितरण" : "Complaint Status Distribution"}
      </h3>

      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={statusChartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={90}
            label
          >
            {statusChartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={CHART_COLORS[index]}
              />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>

    {/* Chart 2: Department-wise Complaints */}
    <div className="analytics-card">
      <h3>
        {isHindi ? "विभाग के अनुसार शिकायतें" : "Department-wise Complaints"}
      </h3>

      <ResponsiveContainer width="100%" height={280}>
        <BarChart
          data={departmentChartData}
          layout="vertical"
          margin={{ left: 15, right: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" allowDecimals={false} />
          <YAxis
            type="category"
            dataKey="department"
            width={100}
            tick={{ fontSize: 11 }}
          />
          <Tooltip />
          <Bar
            dataKey="complaints"
            fill="#111111"
            radius={[0, 5, 5, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>

    {/* Chart 3: Resolved Complaints by Department */}
    <div className="analytics-card analytics-wide">
      <h3>
        {isHindi
          ? "विभाग के अनुसार हल की गई शिकायतें"
          : "Resolved Complaints by Department"}
      </h3>

      <ResponsiveContainer width="100%" height={280}>
        <LineChart
          data={resolutionChartData}
          margin={{ top: 10, right: 25, left: 5, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="department"
            tick={{ fontSize: 11 }}
          />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="resolved"
            name={isHindi ? "हल की गई शिकायतें" : "Resolved Complaints"}
            stroke="#111111"
            strokeWidth={3}
            activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>

  </div>
</section>
            {/* Civic Complaint Map */}
            <section
              className="complaints-section"
              
              style={{ marginBottom: "30px" }}
            >
              <div className="complaints-heading">
                <div>
                  <h2>
                    {isHindi ? "शिकायत मानचित्र" : "Civic Complaint Map"}
                  </h2>
                  <p>
                    {isHindi
                      ? "सभी विभागों में दर्ज शिकायतों के स्थान देखें।"
                      : "View complaint locations across all departments."}
                  </p>
                </div>
              </div>

              <ComplaintMap />
            </section>

            {/* Complaints Section */}
            <section className="complaints-section" id="complaints">
              <div className="complaints-heading">
                <div>
                  <h2>{text.allComplaints}</h2>
                  <p>{text.manageDescription}</p>
                </div>

                <div className="complaints-total">
                  {filteredIncidents.length} {text.complaintsCount}
                </div>
              </div>

              <div className="complaints-toolbar">
                <div className="admin-search">
                  <Search size={18} />
                  <input
                    type="text"
                    placeholder={text.searchPlaceholder}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <select
                  className="admin-filter"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">{text.allStatuses}</option>
                  <option value="Pending">{text.pending}</option>
                  <option value="In Progress">{text.inProgress}</option>
                  <option value="Resolved">{text.resolved}</option>
                </select>
              </div>

              {loading && (
                <div className="admin-empty">{text.loading}</div>
              )}

              {error && (
                <div className="admin-empty admin-error">{error}</div>
              )}

              {!loading && !error && filteredIncidents.length === 0 && (
                <div className="admin-empty">{text.noComplaints}</div>
              )}

              {!loading && !error && filteredIncidents.length > 0 && (
                <div className="admin-table-wrapper">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>{text.complaint}</th>
                        <th>{text.citizen}</th>
                        <th>{text.location}</th>
                        <th>{text.department}</th>
                        <th>{text.status}</th>
                        <th>{text.likes}</th>
                        <th>{text.date}</th>
                      <th>{isHindi ? "प्रगति" : "Progress"}</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredIncidents.map((incident) => (
                        <tr key={incident._id}>
                          <td>
                            <div className="complaint-title">
                              {incident.title}
                            </div>
                            <span className="complaint-category">
                              {incident.category}
                            </span>
                          </td>

                          <td>
                            <div className="citizen-cell">
                              <div className="citizen-avatar">
                                {incident.submittedBy?.name
                                  ? incident.submittedBy.name
                                      .charAt(0)
                                      .toUpperCase()
                                  : "?"}
                              </div>
                              <div>
                                <strong>
                                  {incident.submittedBy?.name ||
                                    text.unknownCitizen}
                                </strong>
                                <span>
                                  {incident.submittedBy?.email || text.noEmail}
                                </span>
                              </div>
                            </div>
                          </td>

                          <td>
                            <div className="location-cell">
                              <MapPin size={15} />
                              {incident.location || text.notProvided}
                            </div>
                          </td>

                          <td>
                            <select
                              value={incident.department || "Unassigned"}
                              onChange={(e) =>
                                handleDepartmentUpdate(
                                  incident._id,
                                  e.target.value
                                )
                              }
                              style={{
                                padding: "10px",
                                border: "1px solid #111",
                                borderRadius: "8px",
                                backgroundColor: "#fff",
                                color: "#000",
                                minWidth: "145px",
                                fontSize: "13px",
                              }}
                            >
                              <option value="Unassigned">Unassigned</option>
                              <option value="Roads">Roads</option>
                              <option value="Accidents">Accidents</option>
                              <option value="Water Issues">Water Issues</option>
                              <option value="Electricity">Electricity</option>
                              <option value="Cleanliness">Cleanliness</option>
                              <option value="Other">Other</option>
                            </select>
                          </td>

                          <td>
                            <select
                              className="admin-status-select"
                              value={incident.status || "Pending"}
                              onChange={(e) =>
                                handleStatusUpdate(
                                  incident._id,
                                  e.target.value
                                )
                              }
                            >
                              <option value="Pending">
                                {statusLabels.Pending}
                              </option>
                              <option value="In Progress">
                                {statusLabels["In Progress"]}
                              </option>
                              <option value="Resolved">
                                {statusLabels.Resolved}
                              </option>
                            </select>
                          </td>

                          <td>
                            <div className="likes-cell">
                              <Heart size={15} />
                              {incident.likes || 0}
                            </div>
                          </td>

                          <td>
                            <span className="date-cell">
                              {incident.createdAt
                                ? new Date(
                                    incident.createdAt
                                  ).toLocaleDateString(
                                    isHindi ? "hi-IN" : "en-IN"
                                  )
                                : "—"}
                            </span>
                          </td>
                           <td>
  {incident.progressUpdates?.filter(
    (update) => update.isPublic !== false
  ).length > 0 ? (
    <button
      className="view-progress-btn"
      onClick={() => setSelectedProgressIncident(incident)}
    >
      View Progress
    </button>
  ) : (
    "—"
  )}
</td>

                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </section>
        )}

      </main>
      {/* Admin Progress Modal */}
{selectedProgressIncident && (
  <div
    className="admin-progress-modal-overlay"
    onClick={() => setSelectedProgressIncident(null)}
  >
    <div
      className="admin-progress-modal"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className="admin-progress-modal-close"
        onClick={() => setSelectedProgressIncident(null)}
      >
        ×
      </button>

      <h2>Work Progress</h2>
      <h3>{selectedProgressIncident.title}</h3>

      <p>
        Current Status: {selectedProgressIncident.status}
      </p>

      {selectedProgressIncident.progressUpdates
        ?.filter((update) => update.isPublic !== false)
        .map((update, index) => (
          <div
            className="admin-progress-modal-item"
            key={update._id || index}
          >
            <p>{update.description}</p>

            {update.imageUrl && (
              <img
                src={update.imageUrl}
                alt="Work progress evidence"
                className="admin-progress-modal-image"
              />
            )}

            <small>
              {update.postedBy?.name || "Department Officer"}
              {" · "}
              {update.department}
              {" · "}
              {new Date(update.createdAt).toLocaleString(
                isHindi ? "hi-IN" : "en-IN"
              )}
            </small>
          </div>
        ))}
    </div>
  </div>
)}
    </div>
  );
}

export default AdminDashboard;
