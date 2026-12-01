
import React, { useState, useEffect } from "react";

function RTIPage() {
  const [language, setLanguage] = useState("English");

  const [applicantName, setApplicantName] = useState("");
  const [address, setAddress] = useState("");
  const [department, setDepartment] = useState("");
  const [departmentAddress, setDepartmentAddress] = useState("");
  const [information, setInformation] = useState("");
  const [period, setPeriod] = useState("");
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");

  // RTI application tracking
  const [referenceNumber, setReferenceNumber] = useState("");
  const [submissionDate, setSubmissionDate] = useState("");
  const [savedApplications, setSavedApplications] = useState([]);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  const isHindi = language === "Hindi";

  const departments = [
    "Municipal Corporation",
    "Public Works Department (PWD)",
    "Water Supply Department",
    "Electricity Department",
    "Police Department",
    "Transport Department",
    "Education Department",
    "Health Department",
    "Other",
  ];

  // Generate RTI Draft
  const generateDraft = () => {
    if (
      !applicantName.trim() ||
      !address.trim() ||
      !department ||
      !information.trim()
    ) {
      setError(
        isHindi
          ? "कृपया सभी आवश्यक जानकारी भरें।"
          : "Please fill in all required fields."
      );
      return;
    }

    setError("");

    const englishDraft = `To,
The Public Information Officer (PIO),
${department},
${departmentAddress || "[Department Address]"}

Subject: Application under the Right to Information Act, 2005

Respected Sir/Madam,

I, ${applicantName}, a citizen of India, hereby request the following information under Section 6(1) of the Right to Information Act, 2005.

Information Requested:

${information}

Relevant Time Period:
${period || "As applicable to the requested records"}

I request that the information be provided in the form of certified copies wherever applicable.

If any part of this application relates to another public authority, kindly transfer the relevant part under Section 6(3) of the RTI Act, 2005, wherever applicable.

I am willing to pay the prescribed application fee and any additional charges as per the applicable rules.

Thank you.

Yours faithfully,

${applicantName}
${address}
Date: ${new Date().toLocaleDateString("en-IN")}

Note: Please verify the applicable fee and submission requirements before filing this application.`;

    const hindiDraft = `सेवा में,
लोक सूचना अधिकारी (PIO),
${department},
${departmentAddress || "[विभाग का पता]"}

विषय: सूचना का अधिकार अधिनियम, 2005 के अंतर्गत आवेदन

महोदय/महोदया,

मैं, ${applicantName}, भारत का नागरिक, सूचना का अधिकार अधिनियम, 2005 की धारा 6(1) के अंतर्गत निम्नलिखित जानकारी प्राप्त करना चाहता/चाहती हूँ।

मांगी गई जानकारी:

${information}

संबंधित समय अवधि:
${period || "मांगे गए अभिलेखों के अनुसार"}

कृपया उपलब्ध जानकारी की प्रमाणित प्रतियां प्रदान करने की कृपा करें, जहां लागू हो।

यदि मांगी गई जानकारी किसी अन्य लोक प्राधिकरण से संबंधित है, तो कृपया लागू होने पर RTI अधिनियम की धारा 6(3) के अंतर्गत आवेदन का संबंधित भाग स्थानांतरित करें।

मैं निर्धारित आवेदन शुल्क और लागू अतिरिक्त शुल्क का भुगतान करने के लिए तैयार हूँ।

धन्यवाद।

भवदीय,

${applicantName}
${address}
दिनांक: ${new Date().toLocaleDateString("hi-IN")}

नोट: आवेदन जमा करने से पहले लागू शुल्क और संबंधित विभाग की आवश्यकताओं की पुष्टि करें।`;

    setDraft(isHindi ? hindiDraft : englishDraft);
  };

  // Save submitted RTI application
  const saveApplication = async () => {
    if (!referenceNumber.trim() || !submissionDate || !department) {
      setSaveMessage(
        isHindi
          ? "कृपया संदर्भ संख्या, विभाग और जमा करने की तारीख भरें।"
          : "Please enter the reference number, department and submission date."
      );
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setSaveMessage(
        isHindi
          ? "आवेदन सहेजने से पहले लॉगिन करें।"
          : "Please login before saving your RTI application."
      );
      return;
    }

    try {
      setSaving(true);
      setSaveMessage("");

      const response = await fetch("http://https://civicconnect-backend-9h33.onrender.com//api/rti/save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          referenceNumber,
          department,
          submissionDate,
          language,
          draftContent: draft,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save application.");
      }

      setSavedApplications((previous) => [
        data.application,
        ...previous,
      ]);

      setReferenceNumber("");
      setSubmissionDate("");

      setSaveMessage(
        isHindi
          ? "आपका RTI आवेदन सफलतापूर्वक सहेजा गया!"
          : "Your submitted RTI application has been saved successfully!"
      );
    } catch (error) {
      setSaveMessage(error.message);
    } finally {
      setSaving(false);
    }
  };

  // Load previously saved RTI applications
  useEffect(() => {
    const fetchApplications = async () => {
      const token = localStorage.getItem("token");

      if (!token) return;

      try {
        const response = await fetch(
          "http://https://civicconnect-backend-9h33.onrender.com//api/rti/my-applications",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load RTI applications.");
        }

        const data = await response.json();
        setSavedApplications(data);
      } catch (error) {
        console.error("RTI applications error:", error);
      }
    };

    fetchApplications();
  }, []);

  // Download PDF using browser print
  const downloadPDF = () => {
    if (!draft.trim()) {
      setError(
        isHindi
          ? "पहले RTI ड्राफ्ट तैयार करें।"
          : "Please generate your RTI draft first."
      );
      return;
    }

    const safeDraft = draft.replace(
      /[&<>"']/g,
      (character) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[character]
    );

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      setError(
        isHindi
          ? "PDF डाउनलोड करने के लिए कृपया पॉप-अप की अनुमति दें।"
          : "Please allow pop-ups to download your PDF."
      );
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>RTI Application</title>
        <meta charset="UTF-8">
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 45px;
            color: #111;
            line-height: 1.8;
            white-space: pre-wrap;
          }
          h2 {
            text-align: center;
            margin-bottom: 30px;
          }
          @page {
            size: A4;
            margin: 20mm;
          }
        </style>
      </head>
      <body>
        <h2>RTI APPLICATION</h2>
        <div>${safeDraft}</div>
        <script>
          window.onload = function() {
            window.print();
          };
        <\/script>
      </body>
      </html>
    `);

    printWindow.document.close();
    setError("");
  };

  const inputStyle = {
    width: "100%",
    padding: "13px 15px",
    border: "1px solid #e1e1e1",
    borderRadius: "9px",
    fontSize: "14px",
    outline: "none",
    background: "#fff",
    color: "#111",
    boxSizing: "border-box",
    marginTop: "8px",
  };

  const labelStyle = {
    display: "block",
    fontSize: "13px",
    fontWeight: "600",
    color: "#333",
    marginTop: "19px",
  };

  const cardStyle = {
    background: "#fff",
    border: "1px solid #eaeaea",
    borderRadius: "15px",
    padding: "25px",
    boxShadow: "0 4px 18px rgba(0,0,0,0.035)",
  };

  const primaryButton = {
    background: "#111",
    color: "#fff",
    border: "none",
    padding: "13px 22px",
    borderRadius: "9px",
    fontWeight: "600",
    fontSize: "14px",
    cursor: "pointer",
  };

  return (
    <div className="rti-page">
      <style>{`
        .rti-page {
          min-height: 100vh;
          background: #f7f7f7;
          color: #111;
          padding: 35px 5%;
          box-sizing: border-box;
          font-family: Arial, sans-serif;
        }

        .rti-container {
          max-width: 1150px;
          margin: auto;
        }

        .rti-hero {
          background: #111;
          color: white;
          padding: 35px;
          border-radius: 17px;
          margin-bottom: 28px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
        }

        .rti-hero h1 {
          font-size: 30px;
          margin: 0 0 10px;
        }

        .rti-hero p {
          color: #ccc;
          font-size: 14px;
          line-height: 1.7;
          margin: 0;
          max-width: 600px;
        }

        .rti-language {
          display: flex;
          background: #292929;
          padding: 5px;
          border-radius: 9px;
          gap: 4px;
        }

        .rti-language button {
          border: none;
          border-radius: 7px;
          padding: 10px 15px;
          cursor: pointer;
          background: transparent;
          color: #ddd;
          font-weight: 600;
        }

        .rti-language button.active {
          background: white;
          color: #111;
        }

        .rti-section-title {
          font-size: 19px;
          margin: 0 0 7px;
        }

        .rti-muted {
          color: #777;
          font-size: 13px;
          line-height: 1.6;
        }

        .rti-main-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.6fr) minmax(250px, 0.8fr);
          gap: 22px;
          align-items: start;
        }

        .rti-card {
          min-width: 0;
        }

        .rti-page textarea {
          resize: vertical;
          font-family: Arial, sans-serif;
        }

        .rti-page input:focus,
        .rti-page select:focus,
        .rti-page textarea:focus {
          border-color: #555 !important;
          box-shadow: 0 0 0 3px rgba(0,0,0,0.05);
        }

        .rti-help-item {
          padding: 15px 0;
          border-bottom: 1px solid #eee;
        }

        .rti-help-item:last-child {
          border-bottom: none;
        }

        .rti-help-number {
          width: 27px;
          height: 27px;
          border-radius: 50%;
          background: #111;
          color: white;
          display: inline-flex;
          justify-content: center;
          align-items: center;
          font-size: 12px;
          font-weight: bold;
          margin-right: 9px;
          flex-shrink: 0;
        }

        .rti-action-row {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 20px;
        }

        .rti-outline-button {
          background: white;
          color: #111;
          border: 1px solid #ccc;
          padding: 12px 18px;
          border-radius: 9px;
          font-weight: 600;
          cursor: pointer;
        }

        .rti-error {
          color: #b42318;
          background: #fff0ef;
          border: 1px solid #f5c7c3;
          padding: 12px;
          border-radius: 8px;
          font-size: 13px;
          margin-top: 15px;
        }

        .rti-note {
          background: #f6f6f6;
          border-radius: 9px;
          padding: 14px;
          font-size: 12px;
          color: #666;
          line-height: 1.7;
          margin-top: 18px;
        }

        .rti-portal-card {
          text-align: center;
          padding: 20px !important;
        }

        .rti-portal-card a:hover {
          background: #333 !important;
        }

        @media (max-width: 760px) {
          .rti-page {
            padding: 20px 14px;
          }

          .rti-hero {
            padding: 25px 20px;
          }

          .rti-hero h1 {
            font-size: 24px;
          }

          .rti-main-grid {
            grid-template-columns: 1fr;
          }

          .rti-card {
            padding: 19px !important;
          }
        }
      `}</style>

      <div className="rti-container">

        {/* HERO SECTION */}
        <div className="rti-hero">
          <div>
            <div style={{
              fontSize: "12px",
              color: "#bbb",
              letterSpacing: "2px",
              marginBottom: "12px",
              fontWeight: "600",
            }}>
              CIVICCONNECT / CITIZEN SERVICES
            </div>

            <h1>
              {isHindi
                ? "RTI सहायता एवं ट्रैकिंग"
                : "RTI Assistance & Tracking"}
            </h1>

            <p>
              {isHindi
                ? "सूचना का अधिकार अधिनियम के अंतर्गत अपने आवेदन तैयार करें और उनकी प्रगति को एक ही स्थान पर व्यवस्थित रखें।"
                : "Prepare your Right to Information applications and keep track of your submitted requests in one place."}
            </p>
          </div>

          <div className="rti-language">
            <button
              className={!isHindi ? "active" : ""}
              onClick={() => setLanguage("English")}
            >
              English
            </button>

            <button
              className={isHindi ? "active" : ""}
              onClick={() => setLanguage("Hindi")}
            >
              हिंदी
            </button>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="rti-main-grid">

          {/* FORM */}
          <div className="rti-card" style={cardStyle}>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "22px",
            }}>
              <div style={{
                background: "#111",
                color: "white",
                width: "42px",
                height: "42px",
                borderRadius: "10px",
                display: "grid",
                placeItems: "center",
                fontSize: "20px",
              }}>
                ✎
              </div>

              <div>
                <h2 className="rti-section-title">
                  {isHindi ? "RTI आवेदन तैयार करें" : "Create RTI Application"}
                </h2>

                <div className="rti-muted">
                  {isHindi
                    ? "नीचे मांगी गई जानकारी भरें"
                    : "Fill in the details below to prepare your draft"}
                </div>
              </div>
            </div>

            <label style={labelStyle}>
              {isHindi ? "आवेदक का नाम *" : "Applicant Name *"}

              <input
                style={inputStyle}
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                placeholder={isHindi ? "अपना पूरा नाम लिखें" : "Enter your full name"}
              />
            </label>

            <label style={labelStyle}>
              {isHindi ? "पूरा पता *" : "Full Address *"}

              <textarea
                style={{ ...inputStyle, minHeight: "85px" }}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder={isHindi ? "अपना पता लिखें" : "Enter your address"}
              />

              <button
                type="button"
                onClick={() => {
                  if (!navigator.geolocation) {
                    setError("Your browser does not support location access.");
                    return;
                  }

                  setError("");

                  navigator.geolocation.getCurrentPosition(
                    async (position) => {
                      try {
                        const { latitude, longitude } = position.coords;

                        const response = await fetch(
                          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
                        );

                        if (!response.ok) {
                          throw new Error("Address lookup failed");
                        }

                        const data = await response.json();

                        if (!data.display_name) {
                          throw new Error("Address not found");
                        }

                        setAddress(data.display_name);
                        setError("");
                      } catch (error) {
                        setError("Unable to fetch address. Please enter it manually.");
                      }
                    },
                    () => {
                      setError("Location permission denied. Please allow location access.");
                    },
                    {
                      enableHighAccuracy: true,
                      timeout: 15000,
                    }
                  );
                }}
                style={{
                  marginTop: "10px",
                  padding: "10px 15px",
                  background: "#f3f3f3",
                  color: "#111",
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "600",
                  fontSize: "13px",
                }}
              >
                📍 {isHindi ? "मेरा वर्तमान स्थान उपयोग करें" : "Use My Current Location"}
              </button>
            </label>

            <label style={labelStyle}>
              {isHindi ? "सरकारी विभाग *" : "Government Department *"}

              <select
                style={inputStyle}
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              >
                <option value="">
                  {isHindi ? "विभाग चुनें" : "Select Department"}
                </option>

                {departments.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>

            <label style={labelStyle}>
              {isHindi ? "विभाग का पता (वैकल्पिक)" : "Department Address (Optional)"}

              <input
                style={inputStyle}
                value={departmentAddress}
                onChange={(e) => setDepartmentAddress(e.target.value)}
                placeholder={isHindi ? "विभाग का पता" : "Enter department address"}
              />
            </label>

            <label style={labelStyle}>
              {isHindi ? "आप कौन-सी जानकारी चाहते हैं? *" : "What Information Do You Need? *"}

              <textarea
                style={{ ...inputStyle, minHeight: "125px" }}
                value={information}
                onChange={(e) => setInformation(e.target.value)}
                placeholder={
                  isHindi
                    ? "उदाहरण: मेरे क्षेत्र में सड़क मरम्मत पर हुए खर्च का विवरण..."
                    : "Example: Provide copies of road repair work orders and expenditure records for my locality..."
                }
              />
            </label>

            <label style={labelStyle}>
              {isHindi ? "संबंधित समय अवधि" : "Relevant Time Period"}

              <input
                style={inputStyle}
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                placeholder="e.g. January 2025 – December 2025"
              />
            </label>

            {error && <div className="rti-error">{error}</div>}

            <div className="rti-action-row">
              <button style={primaryButton} onClick={generateDraft}>
                ✦ {isHindi ? "ड्राफ्ट तैयार करें" : "Generate RTI Draft"}
              </button>

              <button
                className="rti-outline-button"
                onClick={() => {
                  setApplicantName("");
                  setAddress("");
                  setDepartment("");
                  setDepartmentAddress("");
                  setInformation("");
                  setPeriod("");
                  setDraft("");
                  setError("");
                }}
              >
                {isHindi ? "रीसेट करें" : "Clear Form"}
              </button>
            </div>

            <div className="rti-note">
              {isHindi
                ? "यह टूल एक प्रारंभिक RTI ड्राफ्ट तैयार करता है। यह आवेदन सरकारी पोर्टल पर जमा नहीं करता।"
                : "This tool prepares a draft only. It does not submit your RTI application to any government portal."}
            </div>
          </div>

          {/* RIGHT SIDE HELP */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}>

            {/* HOW IT WORKS */}
            <div className="rti-card" style={cardStyle}>
              <h2 className="rti-section-title">
                {isHindi ? "यह कैसे काम करता है?" : "How It Works"}
              </h2>

              <p className="rti-muted">
                {isHindi
                  ? "अपना RTI आवेदन तैयार करने के लिए इन आसान चरणों का पालन करें।"
                  : "Follow these simple steps to prepare your RTI application."}
              </p>

              {[
                isHindi ? "अपनी व्यक्तिगत जानकारी भरें।" : "Enter your applicant details.",
                isHindi ? "संबंधित सरकारी विभाग चुनें।" : "Select the relevant government department.",
                isHindi ? "स्पष्ट रूप से जानकारी का विवरण लिखें।" : "Describe the records you are requesting.",
                isHindi ? "ड्राफ्ट तैयार करें और डाउनलोड करें।" : "Generate and download your draft.",
              ].map((item, index) => (
                <div className="rti-help-item" key={index}>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <span className="rti-help-number">{index + 1}</span>

                    <span style={{
                      fontSize: "13px",
                      lineHeight: "1.5",
                      fontWeight: "500",
                    }}>
                      {item}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* IMPORTANT INFORMATION */}
            <div className="rti-card" style={cardStyle}>
              <div style={{
                fontSize: "23px",
                marginBottom: "12px",
              }}>
                ℹ
              </div>

              <h2 className="rti-section-title">
                {isHindi ? "महत्वपूर्ण जानकारी" : "Important Information"}
              </h2>

              <p className="rti-muted">
                {isHindi
                  ? "RTI के माध्यम से मौजूदा सरकारी रिकॉर्ड, दस्तावेज और डेटा मांगे जा सकते हैं। व्यक्तिगत राय या स्पष्टीकरण मांगने के बजाय विशिष्ट रिकॉर्ड मांगें।"
                  : "RTI is generally used to request existing government records, documents and data. Ask for specific records rather than opinions or explanations."}
              </p>

              <div className="rti-note">
                {isHindi
                  ? "आवेदन जमा करने से पहले सही लोक सूचना अधिकारी, शुल्क और संबंधित विभाग की प्रक्रिया की पुष्टि करें।"
                  : "Before filing, verify the correct Public Information Officer, applicable fee and the department's submission procedure."}
              </div>
            </div>

            {/* QUICK RTI SUBMISSION LINK */}
            <div className="rti-card rti-portal-card" style={cardStyle}>
              <div style={{
                fontSize: "25px",
                marginBottom: "8px",
              }}>
                ↗
              </div>

              <h2 style={{
                fontSize: "15px",
                margin: "0 0 8px",
              }}>
                {isHindi ? "RTI ऑनलाइन जमा करें" : "Submit RTI Online"}
              </h2>

              <p className="rti-muted" style={{
                margin: "0 0 12px",
              }}>
                {isHindi
                  ? "आधिकारिक पोर्टल के माध्यम से आवेदन जमा करें।"
                  : "Submit your application through the official government portal."}
              </p>

              <a
                href="https://rtionline.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  background: "#111",
                  color: "#fff",
                  padding: "10px 16px",
                  borderRadius: "8px",
                  textDecoration: "none",
                  fontSize: "12px",
                  fontWeight: "600",
                }}
              >
                {isHindi ? "पोर्टल खोलें ↗" : "Open Portal ↗"}
              </a>

              <p style={{
                fontSize: "10px",
                color: "#888",
                margin: "10px 0 0",
                lineHeight: "1.5",
              }}>
                {isHindi
                  ? "केवल केंद्र सरकार के सार्वजनिक प्राधिकरणों के लिए। राज्य विभागों के लिए संबंधित राज्य पोर्टल का उपयोग करें।"
                  : "For Central Government public authorities only. Use the relevant state portal for State Government authorities."}
              </p>
            </div>

          </div>
        </div>

        {/* GENERATED DRAFT */}
        {draft && (
          <div className="rti-card" style={{
            ...cardStyle,
            marginTop: "25px",
          }}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "15px",
            }}>
              <div>
                <h2 className="rti-section-title">
                  {isHindi ? "आपका RTI ड्राफ्ट" : "Your RTI Draft"}
                </h2>

                <p className="rti-muted">
                  {isHindi
                    ? "डाउनलोड करने से पहले ड्राफ्ट की जांच और संपादन करें।"
                    : "Review and edit your draft before downloading."}
                </p>
              </div>

              <span style={{
                background: "#eee",
                padding: "7px 12px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: "600",
              }}>
                {isHindi ? "संपादन योग्य" : "Editable"}
              </span>
            </div>

            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              style={{
                ...inputStyle,
                minHeight: "400px",
                lineHeight: "1.8",
                fontSize: "14px",
                padding: "20px",
                marginTop: "20px",
              }}
            />

            <div className="rti-action-row">
              <button style={primaryButton} onClick={downloadPDF}>
                ↓ {isHindi ? "PDF डाउनलोड करें" : "Download as PDF"}
              </button>

              <button
                className="rti-outline-button"
                onClick={() => {
                  navigator.clipboard.writeText(draft);
                }}
              >
                {isHindi ? "कॉपी करें" : "Copy Draft"}
              </button>
            </div>
          </div>
        )}

        {/* SAVE SUBMITTED APPLICATION */}
        <div style={{
          marginTop: "25px",
          padding: "22px",
          background: "#fff",
          border: "1px solid #eaeaea",
          borderRadius: "12px",
        }}>
          <h3 style={{ fontSize: "16px", margin: "0 0 5px" }}>
            {isHindi ? "जमा किया गया आवेदन सहेजें" : "Save Submitted Application"}
          </h3>

          <p className="rti-muted" style={{ margin: "0 0 12px" }}>
            {isHindi
              ? "सरकारी पोर्टल पर जमा करने के बाद आवेदन का विवरण भरें।"
              : "Enter your RTI details after submitting it through the official channel."}
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: "12px",
            alignItems: "end",
          }}>
            <label style={{ ...labelStyle, marginTop: 0 }}>
              {isHindi ? "संदर्भ संख्या *" : "Reference Number *"}

              <input
                style={inputStyle}
                value={referenceNumber}
                onChange={(e) => setReferenceNumber(e.target.value)}
                placeholder="e.g. RTI/2026/00123"
              />
            </label>

            <label style={{ ...labelStyle, marginTop: 0 }}>
              {isHindi ? "जमा करने की तारीख *" : "Submission Date *"}

              <input
                type="date"
                style={inputStyle}
                value={submissionDate}
                onChange={(e) => setSubmissionDate(e.target.value)}
              />
            </label>

            <label style={{ ...labelStyle, marginTop: 0 }}>
              {isHindi ? "विभाग *" : "Department *"}

              <select
                style={inputStyle}
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              >
                <option value="">
                  {isHindi ? "विभाग चुनें" : "Select Department"}
                </option>

                {departments.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>

          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "15px",
            flexWrap: "wrap",
            marginTop: "16px",
          }}>
            <button
              style={primaryButton}
              onClick={saveApplication}
              disabled={saving}
            >
              {saving
                ? (isHindi ? "सहेजा जा रहा है..." : "Saving...")
                : (isHindi ? "आवेदन सहेजें" : "+ Save Application")}
            </button>

            {saveMessage && (
              <span style={{
                fontSize: "13px",
                color: saveMessage.includes("successfully") ? "#216e39" : "#b42318",
              }}>
                {saveMessage}
              </span>
            )}
          </div>
        </div>

        {/* SAVED APPLICATIONS */}
        <div style={{ marginTop: "25px" }}>
          <h3 style={{ fontSize: "17px", marginBottom: "15px" }}>
            {isHindi ? "मेरे सहेजे गए आवेदन" : "Saved Applications"}
          </h3>

          {savedApplications.length === 0 ? (
            <div style={{
              textAlign: "center",
              padding: "35px 15px",
              background: "#fafafa",
              border: "1px dashed #ddd",
              borderRadius: "10px",
            }}>
              <div style={{ fontSize: "32px", marginBottom: "12px" }}>
                📄
              </div>

              <strong>
                {isHindi
                  ? "अभी कोई आवेदन सहेजा नहीं गया है"
                  : "No applications saved yet"}
              </strong>

              <p className="rti-muted">
                {isHindi
                  ? "आपके सहेजे गए RTI आवेदन यहां दिखाई देंगे।"
                  : "Your saved RTI applications will appear here."}
              </p>
            </div>
          ) : (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "15px",
            }}>
              {savedApplications.map((application) => (
                <div
                  key={application._id}
                  style={{
                    background: "#fff",
                    border: "1px solid #e5e5e5",
                    borderRadius: "11px",
                    padding: "18px",
                  }}
                >
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "10px",
                    flexWrap: "wrap",
                    marginBottom: "15px",
                  }}>
                    <strong style={{ fontSize: "14px" }}>
                      {application.referenceNumber}
                    </strong>

                    <span style={{
                      background: "#eee",
                      padding: "5px 9px",
                      borderRadius: "20px",
                      fontSize: "11px",
                      fontWeight: "600",
                    }}>
                      {application.status}
                    </span>
                  </div>

                  <p className="rti-muted">
                    <strong>Department:</strong> {application.department}
                  </p>

                  <p className="rti-muted">
                    <strong>Submitted:</strong>{" "}
                    {new Date(application.submissionDate).toLocaleDateString("en-IN")}
                  </p>

                  <p className="rti-muted">
                    <strong>Expected response:</strong>{" "}
                    {application.expectedResponseDate
                      ? new Date(application.expectedResponseDate).toLocaleDateString("en-IN")
                      : "Not available"}
                  </p>

                  <div className="rti-note">
                    Expected response date is indicative. Actual statutory deadlines
                    may vary depending on the RTI request and applicable rules.
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <p style={{
          textAlign: "center",
          color: "#999",
          fontSize: "12px",
          marginTop: "30px",
        }}>
          CivicConnect · Making citizen services accessible
        </p>

      </div>
    </div>
  );
}

export default RTIPage;