
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import {
  ArrowLeft,
  User,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  ShieldCheck,
  MapPin,
} from "lucide-react";

import { useLanguage } from "../LanguageContext";
import "./Auth.css";

function MyProfile() {
  const navigate = useNavigate();
  const { language, changeLanguage } = useLanguage();

  const isHindi = language === "hi";

  const text = {
    citizen: isHindi ? "नागरिक" : "Citizen",
    emailUnavailable: isHindi
      ? "ईमेल उपलब्ध नहीं है"
      : "Email not available",

    backHome: isHindi ? "होम पर वापस जाएं" : "Back to Home",
    profile: isHindi ? "नागरिक प्रोफ़ाइल" : "CITIZEN PROFILE",

    overview: isHindi
      ? "शिकायतों का विवरण"
      : "Complaint Overview",

    total: isHindi ? "कुल शिकायतें" : "Total Complaints",
    pending: isHindi ? "लंबित" : "Pending",
    inProgress: isHindi ? "प्रगति पर" : "In Progress",
    resolved: isHindi ? "समाधान हो गया" : "Resolved",

    myComplaints: isHindi ? "मेरी शिकायतें" : "My Complaints",

    track: isHindi
      ? "आपके द्वारा रिपोर्ट की गई नागरिक समस्याओं की स्थिति देखें।"
      : "Track the civic issues you have reported.",

    reportNew: isHindi
      ? "+ नई समस्या रिपोर्ट करें"
      : "+ Report New Issue",

    loading: isHindi
      ? "आपकी शिकायतें लोड हो रही हैं..."
      : "Loading your complaints...",

    fetchError: isHindi
      ? "आपकी शिकायतें लोड नहीं हो सकीं।"
      : "Failed to fetch your complaints",

    noComplaints: isHindi
      ? "अभी तक कोई शिकायत नहीं"
      : "No Complaints Yet",

    emptyDescription: isHindi
      ? "समस्या रिपोर्ट करने के बाद आपकी शिकायतें और उनकी वर्तमान स्थिति यहां दिखाई देंगी।"
      : "Your registered complaints and their current status will appear here once you report an issue.",

    reportIssue: isHindi
      ? "समस्या रिपोर्ट करें"
      : "Report an Issue",

    category: isHindi ? "श्रेणी" : "Category",

    submittedOn: isHindi
      ? "जमा करने की तारीख:"
      : "Submitted on:",

    status: isHindi ? "स्थिति" : "Status",
  };

  const getStatusText = (status) => {
    if (isHindi) {
      if (status === "Pending") return "लंबित";
      if (status === "In Progress") return "प्रगति पर";
      if (status === "Resolved") return "समाधान हो गया";
      if (status === "Rejected") return "अस्वीकृत";
    }

    return status;
  };

  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  let user = {};

  try {
    user = JSON.parse(localStorage.getItem("user") || "{}");
  } catch (error) {
    user = {};
  }

  const name = user.name || text.citizen;
  const email = user.email || text.emailUnavailable;

  useEffect(() => {
    const fetchMyComplaints = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/login");
          return;
        }

        const response = await fetch(
          "http://https://civicconnect-backend-9h33.onrender.com//api/incidents/mine",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error(text.fetchError);
        }

        const data = await response.json();

        setComplaints(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMyComplaints();
  }, [navigate]);

  const totalComplaints = complaints.length;

  const pendingComplaints = complaints.filter(
    (complaint) => complaint.status === "Pending"
  ).length;

  const inProgressComplaints = complaints.filter(
    (complaint) => complaint.status === "In Progress"
  ).length;

  const resolvedComplaints = complaints.filter(
    (complaint) => complaint.status === "Resolved"
  ).length;

  const stats = [
    {
      title: text.total,
      value: totalComplaints,
      icon: FileText,
    },
    {
      title: text.pending,
      value: pendingComplaints,
      icon: Clock,
    },
    {
      title: text.inProgress,
      value: inProgressComplaints,
      icon: AlertCircle,
    },
    {
      title: text.resolved,
      value: resolvedComplaints,
      icon: CheckCircle,
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f5f5",
        color: "#111",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Navbar */}
      <nav
        style={{
          background: "#fff",
          padding: "20px 7%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
          borderBottom: "1px solid #e5e5e5",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: "22px",
            fontWeight: "700",
          }}
        >
          <ShieldCheck size={28} />
          CivicConnect
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          <button
            type="button"
            onClick={() => changeLanguage("en")}
            style={{
              background: language === "en" ? "#222" : "transparent",
              color: language === "en" ? "#fff" : "#222",
              border: "1px solid #222",
              padding: "8px 10px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            EN
          </button>

          <button
            type="button"
            onClick={() => changeLanguage("hi")}
            style={{
              background: language === "hi" ? "#222" : "transparent",
              color: language === "hi" ? "#fff" : "#222",
              border: "1px solid #222",
              padding: "8px 10px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            हिंदी
          </button>

          <button
            onClick={() => navigate("/home")}
            style={{
              background: "#111",
              color: "#fff",
              border: "none",
              padding: "12px 20px",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              cursor: "pointer",
            }}
          >
            <ArrowLeft size={17} />
            {text.backHome}
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main
        style={{
          maxWidth: "1100px",
          margin: "40px auto",
          padding: "0 20px",
        }}
      >
        {/* Profile Header */}
        <div
          style={{
            background: "#111",
            color: "#fff",
            padding: "35px",
            borderRadius: "16px",
            display: "flex",
            alignItems: "center",
            gap: "25px",
            marginBottom: "30px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              width: "85px",
              height: "85px",
              borderRadius: "50%",
              background: "#fff",
              color: "#111",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <User size={40} />
          </div>

          <div>
            <p
              style={{
                color: "#aaa",
                margin: "0 0 8px",
                fontSize: "13px",
                letterSpacing: "2px",
              }}
            >
              {text.profile}
            </p>

            <h1 style={{ margin: "0 0 10px", fontSize: "30px" }}>
              {name}
            </h1>

            <p style={{ margin: 0, color: "#ccc" }}>
              {email}
            </p>
          </div>
        </div>

        {/* Statistics */}
        <h2 style={{ fontSize: "23px", marginBottom: "20px" }}>
          {text.overview}
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            marginBottom: "40px",
          }}
        >
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                style={{
                  background: "#fff",
                  padding: "25px",
                  borderRadius: "12px",
                  border: "1px solid #e5e5e5",
                }}
              >
                <Icon size={25} />

                <h2
                  style={{
                    fontSize: "32px",
                    margin: "18px 0 8px",
                  }}
                >
                  {stat.value}
                </h2>

                <p style={{ color: "#666", margin: 0 }}>
                  {stat.title}
                </p>
              </div>
            );
          })}
        </div>

        {/* My Complaints */}
        <div
          style={{
            background: "#fff",
            border: "1px solid #e5e5e5",
            borderRadius: "14px",
            padding: "30px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "15px",
              marginBottom: "25px",
            }}
          >
            <div>
              <h2 style={{ margin: "0 0 8px", fontSize: "23px" }}>
                {text.myComplaints}
              </h2>

              <p style={{ color: "#777", margin: 0 }}>
                {text.track}
              </p>
            </div>

            <button
              onClick={() => navigate("/home")}
              style={{
                background: "#111",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "12px 18px",
                cursor: "pointer",
              }}
            >
              {text.reportNew}
            </button>
          </div>

          {/* Loading */}
          {loading && (
            <p style={{ textAlign: "center", padding: "30px" }}>
              {text.loading}
            </p>
          )}

          {/* Error */}
          {!loading && error && (
            <p style={{ color: "red", textAlign: "center" }}>
              {error}
            </p>
          )}

          {/* Empty State */}
          {!loading && !error && complaints.length === 0 && (
            <div
              style={{
                textAlign: "center",
                padding: "55px 20px",
                background: "#fafafa",
                borderRadius: "10px",
                border: "1px dashed #ccc",
              }}
            >
              <FileText
                size={45}
                color="#888"
                style={{ marginBottom: "15px" }}
              />

              <h3 style={{ margin: "0 0 10px" }}>
                {text.noComplaints}
              </h3>

              <p
                style={{
                  color: "#777",
                  maxWidth: "400px",
                  margin: "0 auto 20px",
                  lineHeight: "1.6",
                }}
              >
                {text.emptyDescription}
              </p>

              <button
                onClick={() => navigate("/home")}
                style={{
                  background: "#111",
                  color: "#fff",
                  border: "none",
                  padding: "12px 22px",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                {text.reportIssue}
              </button>
            </div>
          )}

          {/* Complaint Cards */}
          {!loading &&
            !error &&
            complaints.map((complaint) => (
              <div
                key={complaint._id}
                style={{
                  border: "1px solid #e5e5e5",
                  borderRadius: "12px",
                  padding: "22px",
                  marginBottom: "18px",
                  background: "#fff",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    gap: "15px",
                  }}
                >
                  <div>
                    <h3 style={{ margin: "0 0 10px" }}>
                      {complaint.title}
                    </h3>

                    <p
                      style={{
                        margin: "0 0 10px",
                        color: "#666",
                      }}
                    >
                      {text.category}: {complaint.category}
                    </p>

                    <p
                      style={{
                        margin: "0 0 10px",
                        color: "#555",
                        lineHeight: "1.6",
                      }}
                    >
                      {complaint.description}
                    </p>

                    <p
                      style={{
                        margin: 0,
                        color: "#777",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      <MapPin size={15} />
                      {complaint.location}
                    </p>
                  </div>

                  <span
                    style={{
                      background:
                        complaint.status === "Resolved"
                          ? "#e8e8e8"
                          : complaint.status === "In Progress"
                          ? "#f0f0f0"
                          : "#fafafa",
                      color: "#111",
                      border: "1px solid #ddd",
                      padding: "8px 14px",
                      borderRadius: "20px",
                      fontSize: "13px",
                      fontWeight: "600",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {getStatusText(complaint.status)}
                  </span>
                </div>

                <p
                  style={{
                    margin: "18px 0 0",
                    color: "#888",
                    fontSize: "13px",
                  }}
                >
                  {text.submittedOn}{" "}
                  {new Date(complaint.createdAt).toLocaleDateString(
                    isHindi ? "hi-IN" : "en-IN"
                  )}
                </p>
              </div>
            ))}
        </div>
      </main>
    </div>
  );
}

export default MyProfile;
