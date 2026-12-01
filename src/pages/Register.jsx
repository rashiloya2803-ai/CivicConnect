
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { useLanguage } from "../LanguageContext";
import "./Auth.css";

function Register() {
  const navigate = useNavigate();
  const { language, changeLanguage } = useLanguage();

  const isHindi = language === "hi";

  const text = {
    brand: "CivicConnect",

    heroTitle: isHindi
      ? ["एक साथ,", "हम बना सकते हैं", "बदलाव।"]
      : ["Together,", "we can make", "a difference."],

    heroDescription: isHindi
      ? "अपने समुदाय से जुड़ें और अपने शहर को स्वच्छ, सुरक्षित और नागरिकों की जरूरतों के प्रति अधिक संवेदनशील बनाने में मदद करें।"
      : "Join your community and help make your city cleaner, safer, and more responsive to citizens' needs.",

    featureTitle: isHindi
      ? "अपने शहर का हिस्सा बनें।"
      : "Become a part of your city.",

    featureDescription: isHindi
      ? "समस्याओं की रिपोर्ट करने और उनकी प्रगति देखने के लिए अपना खाता बनाएं।"
      : "Create your account to report issues and follow their progress.",

    footer: isHindi
      ? "© 2026 CivicConnect. समुदाय के लिए बनाया गया।"
      : "© 2026 CivicConnect. Built for the community.",

    welcome: isHindi
      ? "CIVICCONNECT से जुड़ें"
      : "JOIN CIVICCONNECT",

    home: isHindi ? "← होम" : "← Home",

    heading: isHindi
      ? "अपना खाता बनाएं"
      : "Create your account",

    subtitle: isHindi
      ? "नागरिक के रूप में पंजीकरण करें और बदलाव लाना शुरू करें।"
      : "Register as a citizen and start making a difference.",

    name: isHindi ? "पूरा नाम" : "Full Name",

    namePlaceholder: isHindi
      ? "अपना पूरा नाम दर्ज करें"
      : "Enter your full name",

    email: isHindi ? "ईमेल पता" : "Email Address",

    emailPlaceholder: isHindi
      ? "आपका ईमेल"
      : "you@example.com",

    password: isHindi ? "पासवर्ड" : "Password",

    passwordPlaceholder: isHindi
      ? "एक पासवर्ड बनाएं"
      : "Create a password",

    confirmPassword: isHindi
      ? "पासवर्ड की पुष्टि करें"
      : "Confirm Password",

    confirmPasswordPlaceholder: isHindi
      ? "अपना पासवर्ड दोबारा दर्ज करें"
      : "Confirm your password",

    createAccount: isHindi
      ? "खाता बनाएं →"
      : "Create Account →",

    creatingAccount: isHindi
      ? "खाता बनाया जा रहा है..."
      : "Creating Account...",

    alreadyAccount: isHindi
      ? "क्या आपका पहले से खाता है?"
      : "Already have an account?",

    login: isHindi ? "लॉगिन" : "Login",

    passwordMismatch: isHindi
      ? "पासवर्ड मेल नहीं खाते!"
      : "Passwords do not match!",
    nameRequired: isHindi
  ? "कृपया अपना पूरा नाम दर्ज करें।"
  : "Please enter your full name.",

invalidEmail: isHindi
  ? "कृपया सही ईमेल पता दर्ज करें।"
  : "Please enter a valid email address.",

passwordShort: isHindi
  ? "पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।"
  : "Password must be at least 6 characters long.",

passwordRequired: isHindi
  ? "कृपया पासवर्ड दर्ज करें।"
  : "Please enter a password.",
    registrationSuccess: isHindi
      ? "खाता सफलतापूर्वक बनाया गया! लॉगिन पेज पर जा रहे हैं..."
      : "Account created successfully! Redirecting to login...",

    registrationFailed: isHindi
      ? "पंजीकरण विफल!"
      : "Registration failed!",

    serverError: isHindi
      ? "सर्वर से कनेक्ट नहीं हो पा रहा है। कृपया पुनः प्रयास करें।"
      : "Unable to connect to the server. Please try again.",
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [touched, setTouched] = useState({
  name: false,
  email: false,
  password: false,
  confirmPassword: false,
});
const [message, setMessage] = useState("");
const [messageType, setMessageType] = useState("");
const [loading, setLoading] = useState(false);
 const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));

  setTouched((prev) => ({
    ...prev,
    [name]: true,
  }));
};
const validationErrors = {
  name:
    touched.name && !formData.name.trim()
      ? text.nameRequired
      : "",

  email:
    touched.email &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
      ? text.invalidEmail
      : "",

  password:
    touched.password && formData.password.length < 6
      ? text.passwordShort
      : "",

  confirmPassword:
    touched.confirmPassword &&
    formData.confirmPassword !== formData.password
      ? text.passwordMismatch
      : "",
};
 const handleSubmit = async (e) => {
  e.preventDefault();

  setMessage("");
  setMessageType("");

  const name = formData.name.trim();
  const email = formData.email.trim();

  // Name validation
  if (!name) {
    setMessage(text.nameRequired);
    setMessageType("error");
    return;
  }

  // Email validation
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setMessage(text.invalidEmail);
    setMessageType("error");
    return;
  }

  // Password validation
  if (!formData.password) {
    setMessage(text.passwordRequired);
    setMessageType("error");
    return;
  }

  if (formData.password.length < 6) {
    setMessage(text.passwordShort);
    setMessageType("error");
    return;
  }

  // Confirm password validation
  if (formData.password !== formData.confirmPassword) {
    setMessage(text.passwordMismatch);
    setMessageType("error");
    return;
  }

  setLoading(true);

  try {
    const response = await fetch(
      "http://https://civicconnect-backend-9h33.onrender.com//api/auth/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password: formData.password,
        }),
      }
    );

    const data = await response.json();

    if (response.ok) {
      setMessage(text.registrationSuccess);
      setMessageType("success");

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } else {
      setMessage(data.message || text.registrationFailed);
      setMessageType("error");
    }
  } catch (error) {
    setMessage(text.serverError);
    setMessageType("error");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="auth-page">
      <section className="auth-left">
        <Link to="/" className="auth-brand">
          <ShieldCheck />
          {text.brand}
        </Link>

        <div className="auth-left-content">
          <h1>
            {text.heroTitle[0]}
            <br />
            {text.heroTitle[1]}
            <br />
            <span>{text.heroTitle[2]}</span>
          </h1>

          <p>{text.heroDescription}</p>

          <div className="auth-feature">
            <strong>{text.featureTitle}</strong>
            <p>{text.featureDescription}</p>
          </div>
        </div>

        <div className="auth-left-footer">
          {text.footer}
        </div>
      </section>

      <section className="auth-right">
        <div className="auth-card">
          <div className="auth-card-top">
            <span>{text.welcome}</span>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <button
                type="button"
                onClick={() => changeLanguage("en")}
                style={{
                  background:
                    language === "en" ? "#222" : "transparent",
                  color:
                    language === "en" ? "#fff" : "#222",
                  border: "1px solid #222",
                  padding: "6px 10px",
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
                  background:
                    language === "hi" ? "#222" : "transparent",
                  color:
                    language === "hi" ? "#fff" : "#222",
                  border: "1px solid #222",
                  padding: "6px 10px",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                हिंदी
              </button>

              <Link to="/" className="auth-home-link">
                {text.home}
              </Link>
            </div>
          </div>

          <h2>{text.heading}</h2>

          <p className="auth-subtitle">
            {text.subtitle}
          </p>

          <form
  onSubmit={handleSubmit}
  className="auth-form"
  noValidate
>
            <label>
              {text.name}

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={text.namePlaceholder}
                required
              />
              {validationErrors.name && (
  <small style={{ color: "red" }}>
    {validationErrors.name}
  </small>
)}
            </label>

            <label>
              {text.email}

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={text.emailPlaceholder}
                required
              />
              {validationErrors.email && (
  <small style={{ color: "red" }}>
    {validationErrors.email}
  </small>
)}
            </label>

            <label>
              {text.password}

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder={text.passwordPlaceholder}
                minLength="6"
                required
              />
              {validationErrors.password && (
  <small style={{ color: "red" }}>
    {validationErrors.password}
  </small>
)}
            </label>

            <label>
              {text.confirmPassword}

              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder={text.confirmPasswordPlaceholder}
                minLength="6"
                required
              />
              {validationErrors.confirmPassword && (
  <small style={{ color: "red" }}>
    {validationErrors.confirmPassword}
  </small>
)}
            </label>

            {message && (
  <p
    className="auth-message"
    style={{
      color: messageType === "success" ? "green" : "red",
      textAlign: "center",
      fontSize: "14px",
    }}
    role="alert"
  >
    {message}
  </p>
)}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading
                ? text.creatingAccount
                : text.createAccount}
            </button>
          </form>

          <div className="auth-switch">
            {text.alreadyAccount}
            <Link to="/login">{text.login}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Register;
