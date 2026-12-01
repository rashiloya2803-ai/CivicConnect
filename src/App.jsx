import { useState, useEffect, useRef } from "react";
import {
  Routes,
  Route,
  Link,
  useNavigate,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Welcome from "./pages/Welcome";
import MyProfile from "./pages/MyProfile";
import AdminDashboard from "./AdminDashboard";
import DepartmentDashboard from "./pages/DepartmentDashboard";
import { LanguageProvider, useLanguage } from "./LanguageContext";
import ComplaintMap from "./ComplaintMap";
import RTIPage from "./pages/RTIPage";
import CategoryCard from "./components/CategoryCard";
import {
  Home,
  MapPin,
  Droplets,
  Car,
  AlertTriangle,
  Lightbulb,
  Plus,
  Heart,
  Clock,
  ShieldCheck,
  Zap,
  Trash2,
  Users,
} from "lucide-react";

import "./App.css";

function HomePage() {
  const navigate = useNavigate();
  const { language, changeLanguage, t } = useLanguage();

  const categoryTranslationKeys = {
    Roads: "roads",
    Accidents: "accidents",
    "Water Issues": "waterIssues",
    Electricity: "electricity",
    Cleanliness: "cleanliness",
    Other: "other",
  };

const getCategoryLabel = (categoryName) => {
  const labels = {
    Roads: {
      en: "Roads",
      hi: "सड़कें",
    },
    Accidents: {
      en: "Accidents",
      hi: "दुर्घटनाएँ",
    },
    "Water Issues": {
      en: "Water Issues",
      hi: "पानी की समस्याएँ",
    },
    Electricity: {
      en: "Electricity",
      hi: "बिजली",
    },
    Cleanliness: {
      en: "Cleanliness",
      hi: "स्वच्छता",
    },
    Other: {
      en: "Other",
      hi: "अन्य",
    },
  };

  return labels[categoryName]?.[language] || categoryName;
};

  const getCategoryDescription = (categoryName) => {
  const descriptions = {
    Roads: {
      en: "Potholes, road maintenance & more",
      hi: "सड़क के गड्ढे, मरम्मत और अन्य समस्याएँ",
    },
    Accidents: {
      en: "Traffic & public accidents",
      hi: "यातायात और सार्वजनिक दुर्घटनाएँ",
    },
    "Water Issues": {
      en: "Water supply & leakages",
      hi: "पानी की आपूर्ति और रिसाव",
    },
    Electricity: {
      en: "Power outages & electrical issues",
      hi: "बिजली कटौती और विद्युत समस्याएँ",
    },
    Cleanliness: {
      en: "Garbage & sanitation",
      hi: "कचरा और स्वच्छता संबंधी समस्याएँ",
    },
    Other: {
      en: "Miscellaneous issues",
      hi: "अन्य समस्याएँ",
    },
  };

  return descriptions[categoryName]?.[language] || "";
};

  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("liked");
  const [showReportForm, setShowReportForm] = useState(false);
  const [contactLoading, setContactLoading] = useState(false);
  const [contactStatus, setContactStatus] = useState("");
const [selectedProgressIncident, setSelectedProgressIncident] = useState(null);
  useEffect(() => {
    if (!contactStatus) return;

    const timer = setTimeout(() => {
      setContactStatus("");
    }, 4000);

    return () => clearTimeout(timer);
  }, [contactStatus]);

  const [formData, setFormData] = useState({
    title: "",
    category: "Roads",
    description: "",
    location: "",
    latitude: "",
    longitude: "",
  });
  const [touched, setTouched] = useState({
  title: false,
  description: false,
  location: false,
});
const isHindi = language === "hi";

const validationErrors = {
  title:
    touched.title && !formData.title.trim()
      ? isHindi
        ? "कृपया शिकायत का शीर्षक दर्ज करें।"
        : "Please enter a complaint title."
      : "",

  description:
    touched.description && !formData.description.trim()
      ? isHindi
        ? "कृपया शिकायत का विवरण दर्ज करें।"
        : "Please describe your complaint."
      : "",

  location:
    touched.location && !formData.location.trim()
      ? isHindi
        ? "कृपया शिकायत का स्थान दर्ज करें।"
        : "Please enter the complaint location."
      : "",
};

  const [isRecording, setIsRecording] = useState(false);
const [voiceError, setVoiceError] = useState("");

const recognitionRef = useRef(null);
  const [categories, setCategories] = useState([
    { name: "Roads", icon: Car },
    { name: "Accidents", icon: AlertTriangle },
    { name: "Water Issues", icon: Droplets },
    { name: "Electricity", icon: Zap },
    { name: "Cleanliness", icon: Trash2 },
    { name: "Other", icon: Plus },
  ]);
  
const suggestCategory = (description) => {
  const text = description.toLowerCase();

  if (
    /pothole|road|broken road|सड़क|गड्ढा|सड़क/.test(text)
  ) {
    return "Roads";
  }

  if (
    /water|leak|pipeline|पानी|पाइप|जल/.test(text)
  ) {
    return "Water Issues";
  }

  if (
    /electricity|light|street light|power|बिजली|लाइट/.test(text)
  ) {
    return "Electricity";
  }

  if (
    /garbage|dustbin|dirty|cleanliness|कचरा|गंदगी|सफाई/.test(text)
  ) {
    return "Cleanliness";
  }

  if (
    /accident|crash|injury|दुर्घटना|एक्सीडेंट/.test(text)
  ) {
    return "Accidents";
  }

  return "Other";
};

const startVoiceRecording = () => {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    setVoiceError(
      "Speech recognition is not supported. Please use Google Chrome."
    );
    return;
  }

  if (isRecording) {
    recognitionRef.current?.stop();
    setIsRecording(false);
    return;
  }

  setVoiceError("");

  const recognition = new SpeechRecognition();

  recognition.lang = language === "hi" ? "hi-IN" : "en-IN";
  recognition.continuous = false;
  recognition.interimResults = false;

  recognitionRef.current = recognition;

  recognition.onstart = () => {
    setIsRecording(true);
  };

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;

    setFormData((prev) => ({
      ...prev,
      description: transcript,
      category: suggestCategory(transcript),
    }));
  };

  recognition.onerror = (event) => {
    setVoiceError(
      event.error === "not-allowed"
        ? "Please allow microphone access."
        : "Voice recognition failed. Please try again."
    );
  };

  recognition.onend = () => {
    setIsRecording(false);
  };

  try {
    recognition.start();
  } catch (error) {
    setVoiceError("Unable to start recording. Please try again.");
    setIsRecording(false);
  }
};

  const [incidents, setIncidents] = useState([]);
  const [incidentsLoading, setIncidentsLoading] = useState(true);
const [incidentsError, setIncidentsError] = useState("");
  // Notification states
const [notifications, setNotifications] = useState([]);
const [showNotifications, setShowNotifications] = useState(false);
  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        setIncidentsLoading(true);
setIncidentsError("");
        const response = await fetch(
          "https://civicconnect-backend-9h33.onrender.com/api/incidents"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch incidents");
        }

        const data = await response.json();
        setIncidents(data);
      } catch (error) {
        
        console.error("Error fetching incidents:", error);
        setIncidentsError(
  "Unable to load complaints. Please try again."
);
      }
      finally {
  setIncidentsLoading(false);
}
    };

    fetchIncidents();
  }, []);
  // Fetch notifications
const fetchNotifications = async () => {
  try {
    const token = sessionStorage.getItem("token");

    if (!token) return;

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
    console.error("Notification error:", error);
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
    console.error("Mark notification error:", error);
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
    console.error("Mark all notifications error:", error);
  }
};
// Automatically fetch notifications when the page loads
useEffect(() => {
  fetchNotifications();

  const interval = setInterval(() => {
    fetchNotifications();
  }, 30000);

  return () => clearInterval(interval);
}, []);
  const filteredIncidents =
    activeCategory === "All"
      ? incidents
      : incidents.filter(
          (incident) => incident.category === activeCategory
        );

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        setFormData((prev) => ({
          ...prev,
          latitude: latitude.toString(),
          longitude: longitude.toString(),
        }));

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
          );

          if (!response.ok) {
            throw new Error("Address lookup failed");
          }

          const data = await response.json();
          const address = data.display_name || "";

          setFormData((prev) => ({
            ...prev,
            latitude: latitude.toString(),
            longitude: longitude.toString(),
            location: address,
          }));

          alert("Location and address captured successfully!");
        } catch (error) {
          console.error(error);

          alert(
            "GPS coordinates captured, but address could not be detected."
          );
        }
      },
      (error) => {
        alert("Unable to get location. Please allow location access.");
        console.error(error);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newIncident = {
      title: formData.title,
      category: formData.category,
      description: formData.description,
      location: formData.location,
      latitude: formData.latitude
        ? Number(formData.latitude)
        : null,
      longitude: formData.longitude
        ? Number(formData.longitude)
        : null,
    };

    try {
      const token = sessionStorage.getItem("token");

      if (!token) {
        alert(
  language === "hi"
    ? "शिकायत दर्ज करने के लिए पहले लॉगिन करें।"
    : "Please login first to report an issue."
);
        navigate("/login");
        return;
      }

      const response = await fetch(
        "https://civicconnect-backend-9h33.onrender.com/api/incidents",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(newIncident),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit complaint");
      }

      const data = await response.json();

      setIncidents((prev) => [data, ...prev]);

      setFormData({
        title: "",
        category: "Roads",
        description: "",
        location: "",
        latitude: "",
        longitude: "",
      });

      setShowReportForm(false);

      alert(
  language === "hi"
    ? "शिकायत सफलतापूर्वक दर्ज की गई!"
    : "Complaint submitted successfully!"
);
    } catch (error) {
      console.error("Error submitting incident:", error);
     alert(
  language === "hi"
    ? "शिकायत दर्ज नहीं हो सकी। कृपया पुनः प्रयास करें।"
    : "Complaint submission failed. Please try again."
);
    }
  };

  const handleAddCategory = () => {
    const categoryName = prompt("Enter the new category name:");

    if (!categoryName || categoryName.trim() === "") {
      return;
    }

    const formattedName = categoryName.trim();

    const alreadyExists = categories.some(
      (category) =>
        category.name.toLowerCase() === formattedName.toLowerCase()
    );

    if (alreadyExists) {
      alert("This category already exists!");
      return;
    }

    setCategories((prev) => [
      ...prev,
      { name: formattedName, icon: Lightbulb },
    ]);

    alert("Category added successfully!");
  };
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

  if (!complaintElement) {
    console.log("Complaint not found:", incidentId);
    return;
  }

  complaintElement.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });

  complaintElement.classList.add("ticker-highlight");

  setTimeout(() => {
    complaintElement.classList.remove("ticker-highlight");
  }, 2000);
};
  return (
    <div className="app">
      {/* Animated Civic Complaint Ticker */}
<div className="complaint-ticker">
  <div className="ticker-label">
    <span className="ticker-live-dot"></span>
    {language === "hi" ? "लाइव शिकायतें" : "LIVE ISSUES"}
  </div>

  <div className="ticker-window">
    {tickerIncidents.length > 0 ? (
      <div className="ticker-track">
        {[...tickerIncidents, ...tickerIncidents].map(
          (incident, index) => (
            <button
  type="button"
  className="ticker-item"
  key={`${incident._id}-${index}`}
  onClick={() => handleTickerClick(incident._id)}
>
  <span className="ticker-alert">●</span>

  <strong>{getCategoryLabel(incident.category)}</strong>

  <span>{incident.title}</span>

  <span className="ticker-location">
    📍 {incident.location || "Location unavailable"}
  </span>

  <span className="ticker-status">
  {language === "hi"
    ? incident.status === "Pending"
      ? "लंबित"
      : incident.status === "In Progress"
        ? "कार्य प्रगति पर"
        : incident.status === "Resolved"
          ? "हल हो गया"
          : incident.status === "Rejected"
            ? "अस्वीकृत"
            : incident.status
    : incident.status}
</span>
</button>
          )
        )}
      </div>
    ) : (
      <div className="ticker-empty">
        {language === "hi"
          ? "अभी तक कोई शिकायत दर्ज नहीं हुई है।"
          : "No complaints reported yet."}
      </div>
    )}
  </div>
</div>
      <nav className="navbar">
        <div className="logo">
          <ShieldCheck size={30} />
          <span>CivicConnect</span>
        </div>

      
<div className="nav-links">
  <a href="#home">{t("home")}</a>
  <a href="#incidents">{t("explore")}</a>

  <a href="#complaint-map">
    {language === "hi" ? "शिकायत मानचित्र" : "Complaint Map"}
  </a>

  <a
    href="#report"
    onClick={() => setShowReportForm(true)}
  >
    {t("reportIssue")}
  </a>

  <a href="#contact">{t("contact")}</a>
</div>


        <div className="nav-actions">
          <div className="language-switcher">
            <button
              type="button"
              onClick={() => changeLanguage("en")}
              className={
                language === "en" ? "language-active" : ""
              }
            >
              EN
            </button>

            <button
              type="button"
              onClick={() => changeLanguage("hi")}
              className={
                language === "hi" ? "language-active" : ""
              }
            >
              हिंदी
            </button>
          </div>
          
<Link
  to="/rti"
  style={{
    textDecoration: "none",
    color: "#ffffff",
    background: "#111111",
    padding: "12px 22px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  }}
>
  RTI Assistance
</Link>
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
          {language === "hi" ? "सूचनाएँ" : "Notifications"}
        </strong>

        {notifications.some((n) => !n.isRead) && (
          <button type="button" onClick={markAllNotificationsRead}>
            {language === "hi" ? "सभी पढ़ें" : "Mark all read"}
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <p>No notifications yet.</p>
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
                language === "hi" ? "hi-IN" : "en-IN"
              )}
            </small>
          </div>
        ))
      )}
    </div>
  )}
</div>
          <Link
            to="/profile"
            style={{
              textDecoration: "none",
              color: "#ffffff",
              background: "#111111",
              padding: "12px 22px",
              borderRadius: "8px",
              fontSize: "14px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            {t("myProfile")}
          </Link>
        </div>
      </nav>

      <main>
        {showReportForm && (
          <div className="form-overlay">
            <div className="report-form" id="report">
              <div className="form-header">
                <h2>{t("reportAnIncident")}</h2>

                <button
                  className="close-btn"
                  onClick={() => setShowReportForm(false)}
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <label>{t("incidentTitle")}</label>

                <input
                  type="text"
                  placeholder={t("enterIncidentTitle")}
                  value={formData.title}
                  onChange={(e) => {
  setFormData({
    ...formData,
    title: e.target.value,
  });
  setTouched((prev) => ({
    ...prev,
    title: true,
  }));
}}

                  required
                />
{validationErrors.title && (
  <small style={{ color: "red" }}>
    {validationErrors.title}
  </small>
)}
                <label>{t("category")}</label>

                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      category: e.target.value,
                    })
                  }
                >
                  {categories.map((category) => (
                    <option
                      key={category.name}
                      value={category.name}
                    >
                      {getCategoryLabel(category.name)}
                    </option>
                  ))}
                </select>

                <label>{t("description")}</label>

                <textarea
  placeholder={t("describeIssue")}
  value={formData.description}
  onChange={(e) => {
    setFormData({
      ...formData,
      description: e.target.value,
    });
    setTouched((prev) => ({
      ...prev,
      description: true,
    }));
  }}
  required
/>

{validationErrors.description && (
  <small style={{ color: "red" }}>
    {validationErrors.description}
  </small>
)}
                 

{/* PASTE THE MICROPHONE BUTTON HERE */}
<button
  type="button"
  className="voice-btn"
  onClick={startVoiceRecording}
>
  🎤{" "}
  {isRecording
    ? language === "hi"
      ? "रिकॉर्डिंग रोकें"
      : "Stop Recording"
    : language === "hi"
      ? "आवाज़ से शिकायत दर्ज करें"
      : "Report Using Voice"}
</button>

{isRecording && (
  <p className="voice-status">
    {language === "hi"
      ? "सुन रहा है... बोलिए"
      : "Listening... Please speak"}
  </p>
)}

{voiceError && (
  <p className="voice-error">{voiceError}</p>
)}

                <label>{t("incidentLocation")}</label>

                <input
  type="text"
  placeholder={t("enterLocation")}
  value={formData.location}
  onChange={(e) => {
    setFormData({
      ...formData,
      location: e.target.value,
    });
    setTouched((prev) => ({
      ...prev,
      location: true,
    }));
  }}
  required
/>

{validationErrors.location && (
  <small style={{ color: "red" }}>
    {validationErrors.location}
  </small>
)}

                <button
                  type="button"
                  className="location-btn"
                  onClick={getCurrentLocation}
                >
                  <MapPin size={18} />
                  {t("useCurrentLocation")}
                </button>

                <label>{t("latitude")}</label>

                <input
                  type="text"
                  value={formData.latitude}
                  placeholder={t("gpsLatitude")}
                  readOnly
                />

                <label>{t("longitude")}</label>

                <input
                  type="text"
                  value={formData.longitude}
                  placeholder={t("gpsLongitude")}
                  readOnly
                />

                <label>{t("uploadPicture")}</label>

                <input type="file" accept="image/*" />

                <button type="submit" className="submit-btn">
                  {t("submitIncident")}
                </button>
              </form>
            </div>
          </div>
        )}

        <section className="hero" id="home">
          <div className="hero-content">
            <span className="hero-tag">
              {t("heroTag")}
            </span>

            <h1>
              {t("heroTitle")}
              <br />
              <span>{t("heroTitleSecond")}</span>
            </h1>

            <p>{t("heroDescription")}</p>

            <button
              className="report-btn"
              onClick={() => setShowReportForm(true)}
            >
              <Plus size={20} />
              {t("reportAnIssue")}
            </button>
          </div>

  
        </section>

        <section className="categories-section">
          <div className="section-heading">
            <div>
              <span className="small-label">
                {t("browseByType")}
              </span>

              <h2>{t("incidentCategories")}</h2>
            </div>
          </div>
           <div className="categories">
          <CategoryCard
  icon={Home}
  label={t("allIssues")}
  isAllIssues={true}
  active={activeCategory === "All"}
  onClick={() => setActiveCategory("All")}
/>

{categories.map((category) => (
  <CategoryCard
    key={category.name}
    icon={category.icon}
    label={getCategoryLabel(category.name)}
    description={getCategoryDescription(category.name)}
    active={activeCategory === category.name}
    onClick={() => setActiveCategory(category.name)}
  />
))}
</div>
        </section>

        <section className="incidents-section" id="incidents">
          <div className="section-heading">
            <div>
              <span className="small-label">
                {t("communityVoice")}
              </span>

              <h2>{t("mostLikedIncidents")}</h2>
            </div>

            <button
              className="view-all"
              onClick={() =>
                setSortBy((prev) =>
                  prev === "liked" ? "latest" : "liked"
                )
              }
            >
              {sortBy === "liked"
                ? t("viewAll")
                : t("mostLiked")}
            </button>
          </div>

          <div className="incident-grid">
            {incidentsLoading ? (
  <p>Loading complaints...</p>
) : incidentsError ? (
  <div>
    <p style={{ color: "red" }}>{incidentsError}</p>
    <button onClick={() => window.location.reload()}>
      Retry
    </button>
  </div>
) : filteredIncidents.length === 0 ? (
  <p>No complaints found.</p>
) : (
  [...filteredIncidents]
              .sort((a, b) =>
                sortBy === "liked"
                  ? (b.likes || 0) - (a.likes || 0)
                  : new Date(b.createdAt || 0) -
                    new Date(a.createdAt || 0)
              )
              .map((incident, index) => (
                <div
  className="incident-card"
  key={incident._id}
  id={`incident-${incident._id}`}
>
                  <div className="incident-image">
                    <div className="image-placeholder">
                      <MapPin size={40} />
                    </div>

                    <span className="incident-category">
                      {getCategoryLabel(incident.category)}
                    </span>
                  </div>

                  <div className="incident-content">
                    <h3>{incident.title}</h3>

                    <div className="incident-meta">
                      <span>
                        <MapPin size={15} />
                        {incident.location}
                      </span>

                      <span>
                        <Clock size={15} />

                        {incident.createdAt
                          ? new Date(
                              incident.createdAt
                            ).toLocaleString(
                              language === "hi"
                                ? "hi-IN"
                                : "en-IN",
                              {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              }
                            )
                          : t("justNow")}
                      </span>
                    </div>

                    <div className="incident-footer">
                      <button
                        className="like-btn"
                        onClick={async () => {
                          try {
                            const token =
                              sessionStorage.getItem("token");

                            if (!token) {
                              alert(
                                "Please login to like a complaint."
                              );
                              navigate("/login");
                              return;
                            }

                            const response = await fetch(
                              `https://civicconnect-backend-9h33.onrender.com/api/incidents/${incident._id}/like`,
                              {
                                method: "POST",
                                headers: {
                                  Authorization: `Bearer ${token}`,
                                },
                              }
                            );

                            if (!response.ok) {
                              throw new Error(
                                "Failed to update like"
                              );
                            }

                            const data =
                              await response.json();

                            setIncidents((prevIncidents) =>
                              prevIncidents.map((item) =>
                                item._id === incident._id
                                  ? {
                                      ...item,
                                      likes: data.likes,
                                      likedBy: data.likedBy,
                                    }
                                  : item
                              )
                            );
                          } catch (error) {
                            console.error(
                              "Like error:",
                              error
                            );

                            alert(
                              "Unable to update like. Please try again."
                            );
                          }
                        }}
                      >
                        <Heart
                          size={17}
                          color="#111111"
                          fill={
                            incident.likedBy?.some(
                              (id) =>
                                String(id) ===
                                String(
                                  JSON.parse(
                                    sessionStorage.getItem(
                                      "user"
                                    ) || "{}"
                                  ).id
                                )
                            )
                              ? "#111111"
                              : "none"
                          }
                        />

                        {incident.likes || 0}
                      </button>
                      <button
  className="view-progress-btn"
  onClick={() => setSelectedProgressIncident(incident)}
>
  {language === "hi" ? "प्रगति देखें" : "View Progress"}
</button>
                      <span
                        className={`status ${incident.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        {incident.status}
                      </span>
                    </div>
                                                


                  </div>
                </div>
              )))}

          </div>
        </section>

<section
  id="complaint-map"
  style={{ padding: "60px 8%" }}
>
  <h2 style={{ textAlign: "center", marginBottom: "25px" }}>
    {language === "hi"
      ? "शिकायत मानचित्र"
      : "Civic Complaint Map"}
  </h2>

  <p style={{ textAlign: "center", marginBottom: "25px" }}>
    {language === "hi"
      ? "विभिन्न क्षेत्रों में दर्ज शिकायतों का मानचित्र देखें।"
      : "Explore complaints reported in different areas."}
  </p>

  <ComplaintMap />
</section>

        
          <section className="contact-section" id="contact">
            <div className="contact-intro">
              <span className="contact-eyebrow">
                {t("getInTouch")}
              </span>

              <h2>
                {t("contactHeading")}
                <br />
                <span>{t("contactHeadingSecond")}</span>
              </h2>

              <p>{t("contactDescription")}</p>

              <div className="contact-detail">
                <span className="contact-detail-icon">
                  <MapPin size={19} />
                </span>

                <div>
                  <strong>{t("ourLocation")}</strong>

                  <p>
                    {t("contactLocationDescription")}
                    <br />
                    {t("contactLocationCity")}
                  </p>
                </div>
              </div>

              <div className="contact-detail">
                <span className="contact-detail-icon">
                  <Users size={19} />
                </span>

                <div>
                  <strong>{t("communitySupport")}</strong>

                  <p>{t("communitySupportDescription")}</p>
                </div>
              </div>
            </div>

            <div className="contact-art">
              <div className="contact-art-inner">
                <span className="contact-art-mark">
                  <ShieldCheck size={44} />
                </span>

                <span className="contact-art-title">
                  CivicConnect
                </span>

                <p>
                  {t("contactArtDescription")}
                  <br />
                  {t("contactArtSecond")}
                </p>

                <div className="contact-art-line"></div>

                <span className="contact-art-caption">
                  {t("contactArtCaption")}
                </span>
              </div>
            </div>

            <form
              className="contact-form"
              onSubmit={async (e) => {
                e.preventDefault();

                const form = e.currentTarget;
                const contactFormData = new FormData(form);

                const contactData = {
                  firstName: contactFormData.get("firstName")?.trim() || "",
                  lastName: contactFormData.get("lastName")?.trim() || "",
                  email: contactFormData.get("email")?.trim() || "",
                  phone: contactFormData.get("phone")?.trim() || "",
                  message: contactFormData.get("message")?.trim() || "",
                };

                if (
                  !contactData.firstName ||
                  !contactData.lastName ||
                  !contactData.email ||
                  !contactData.message
                ) {
                  setContactStatus("Please fill all required fields.");
                  return;
                }

                try {
                  setContactLoading(true);
                  setContactStatus("");

                  const response = await fetch(
                    "https://civicconnect-backend-9h33.onrender.com/api/contact",
                    {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                      },
                      body: JSON.stringify(contactData),
                    }
                  );

                  const data = await response.json();

                  if (!response.ok) {
                    throw new Error(
                      data.message || "Failed to send message."
                    );
                  }

                  setContactStatus(
                    data.message || t("contactSuccess")
                  );
                  form.reset();
                } catch (error) {
                  console.error("Contact form error:", error);
                  setContactStatus(
                    error.message || "Something went wrong. Please try again."
                  );
                } finally {
                  setContactLoading(false);
                }
              }}
            >
              <div className="contact-form-heading">
                <span>{t("contactUs")}</span>

                <h3>{t("sendMessage")}</h3>

                <p>{t("contactFormDescription")}</p>
              </div>

              <div className="contact-name-row">
                <label>
                  {t("firstName")}

                  <input
                    type="text"
                    name="firstName"
                    placeholder={t("firstNamePlaceholder")}
                    required
                  />
                </label>

                <label>
                  {t("lastName")}

                  <input
                    type="text"
                    name="lastName"
                    placeholder={t("lastNamePlaceholder")}
                    required
                  />
                </label>
              </div>

              <label>
                {t("emailAddress")}

                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                />
              </label>

              <label>
                {t("phoneNumber")}{" "}
                <span className="optional">
                  {t("optional")}
                </span>

                <input
                  type="tel"
                  name="phone"
                  placeholder={t("phonePlaceholder")}
                />
              </label>

              <label>
                {t("message")}

                <textarea
                  name="message"
                  placeholder={t("howCanWeHelp")}
                  rows="4"
                  required
                />
              </label>

              <button
                type="submit"
                className="contact-submit"
                disabled={contactLoading}
              >
                {contactLoading
                  ? t("sending")
                  : t("send")}

                {!contactLoading && <span>↗</span>}
              </button>

              {contactStatus && (
                <p className="contact-status">
                  {contactStatus}
                </p>
              )}
            </form>
          </section>
        
      </main>
      {selectedProgressIncident && (
  <div className="progress-modal-overlay">
    <div className="progress-modal">
      <button
        className="progress-modal-close"
        onClick={() => setSelectedProgressIncident(null)}
      >
        ×
      </button>

      <h2>
        {language === "hi" ? "कार्य की प्रगति" : "Work Progress"}
      </h2>

      <h3>{selectedProgressIncident.title}</h3>

      <p>
        {language === "hi" ? "वर्तमान स्थिति: " : "Current Status: "}
        {selectedProgressIncident.status}
      </p>

      {selectedProgressIncident.progressUpdates
        ?.filter((update) => update.isPublic !== false)
        .length > 0 ? (
        selectedProgressIncident.progressUpdates
          .filter((update) => update.isPublic !== false)
          .map((update, index) => (
            <div className="progress-modal-item" key={update._id || index}>
              <p className="progress-update-description">
  {update.description || "No progress description available."}
</p>

              {update.imageUrl && (
                <img
                  src={update.imageUrl}
                  alt="Work progress evidence"
                  className="progress-modal-image"
                />
              )}

              <small>
                {update.postedBy?.name || "Department Officer"}
                {" · "}
                {update.department}
                {" · "}
                {new Date(update.createdAt).toLocaleString(
                  language === "hi" ? "hi-IN" : "en-IN"
                )}
              </small>
            </div>
          ))
      ) : (
        <p>
          {language === "hi"
            ? "अभी तक कोई प्रगति अपडेट उपलब्ध नहीं है।"
            : "No progress updates available yet."}
        </p>
      )}
    </div>
  </div>
)}
      <footer className="site-footer">
        <div className="footer-brand">
          <ShieldCheck size={25} />
          <span>CivicConnect</span>
        </div>

        <p>{t("footerDescription")}</p>

        <div className="footer-links">
          <a href="#home">{t("homeFooter")}</a>
          <a href="#incidents">{t("exploreIssues")}</a>
          <a href="#contact">{t("contact")}</a>
        </div>

        <small>{t("footerCopyright")}</small>
      </footer>
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
  path="/home"
  element={
    <ProtectedRoute allowedRoles={["citizen"]}>
      <HomePage />
    </ProtectedRoute>
  }
/>

<Route
  path="/profile"
  element={
    <ProtectedRoute allowedRoles={["citizen"]}>
      <MyProfile />
    </ProtectedRoute>
  }
/>

<Route
  path="/rti"
  element={
    <ProtectedRoute allowedRoles={["citizen"]}>
      <RTIPage />
    </ProtectedRoute>
  }
/>
        <Route
  path="/admin"
  element={
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminDashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/department"
  element={
    <ProtectedRoute allowedRoles={["officer"]}>
      <DepartmentDashboard />
    </ProtectedRoute>
  }
/>
      </Routes>
    </LanguageProvider>
  );
}
function ProtectedRoute({ children, allowedRoles }) {
  const token = sessionStorage.getItem("token");
  const user = JSON.parse(sessionStorage.getItem("user") || "null");

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    if (user.role === "admin") {
      return <Navigate to="/admin" replace />;
    }

    if (user.role === "officer") {
      return <Navigate to="/department" replace />;
    }

    return <Navigate to="/home" replace />;
  }

  return children;
}
export default App;
