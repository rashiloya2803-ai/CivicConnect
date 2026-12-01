import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { useLanguage } from "../LanguageContext";
import "./Auth.css";
function Login() {
  const navigate = useNavigate();
const { language, changeLanguage } = useLanguage();

  const isHindi = language === "hi";

  const text = {
    brand: "CivicConnect",

    heroTitle: isHindi
      ? ["आपका शहर।", "आपकी आवाज़।", "आपका योगदान।"]
      : ["Your city.", "Your voice.", "Your impact."],

    heroDescription: isHindi
      ? "बदलाव का हिस्सा बनें। नागरिक समस्याओं की रिपोर्ट करें, उनकी प्रगति देखें और मिलकर एक बेहतर समुदाय बनाएं।"
      : "Be a part of the change. Report civic issues, track their progress, and help build a better community together.",

    featureTitle: isHindi
      ? "अपनी आवाज़ को महत्व दें।"
      : "Make your voice count.",

    featureDescription: isHindi
      ? "हर रिपोर्ट हमें एक स्वच्छ, सुरक्षित और बेहतर शहर की ओर ले जाती है।"
      : "Every report brings us one step closer to a cleaner, safer, and better city.",

    footer: isHindi
      ? "© 2026 CivicConnect. समुदाय के लिए बनाया गया।"
      : "© 2026 CivicConnect. Built for the community.",

    welcome: isHindi ? "वापसी पर स्वागत है" : "WELCOME BACK",

    home: isHindi ? "← होम" : "← Home",

    heading: isHindi
      ? "अपने खाते में लॉगिन करें"
      : "Login to your account",

    subtitle: isHindi
      ? "अपने CivicConnect खाते तक पहुँचने के लिए अपनी जानकारी दर्ज करें।"
      : "Enter your credentials to access your CivicConnect account.",

    email: isHindi ? "ईमेल पता" : "Email Address",

    emailPlaceholder: isHindi
      ? "आपका ईमेल"
      : "you@example.com",

    password: isHindi ? "पासवर्ड" : "Password",

    passwordPlaceholder: isHindi
      ? "अपना पासवर्ड दर्ज करें"
      : "Enter your password",

    forgotPassword: isHindi
      ? "पासवर्ड भूल गए?"
      : "Forgot Password?",

    login: isHindi ? "लॉगिन →" : "Login →",

    loggingIn: isHindi
      ? "लॉगिन हो रहा है..."
      : "Logging In...",

    noAccount: isHindi
      ? "क्या आपका खाता नहीं है?"
      : "Don't have an account?",

    createAccount: isHindi
      ? "खाता बनाएं"
      : "Create Account",

    loginSuccess: isHindi
      ? "लॉगिन सफल!"
      : "Login successful!",

    loginFailed: isHindi
      ? "लॉगिन विफल!"
      : "Login failed!",

    serverError: isHindi
      ? "सर्वर से कनेक्ट नहीं हो पा रहा है। कृपया पुनः प्रयास करें।"
      : "Unable to connect to the server. Please try again.",
      emailRequired: isHindi
  ? "कृपया अपना ईमेल पता दर्ज करें।"
  : "Please enter your email address.",

invalidEmail: isHindi
  ? "कृपया सही ईमेल पता दर्ज करें।"
  : "Please enter a valid email address.",

passwordRequired: isHindi
  ? "कृपया अपना पासवर्ड दर्ज करें।"
  : "Please enter your password.",
  };

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [touched, setTouched] = useState({
  email: false,
  password: false,
});
  const [message, setMessage] = useState("");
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
  email:
    touched.email && !formData.email.trim()
      ? text.emailRequired
      : touched.email &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
      ? text.invalidEmail
      : "",

  password:
    touched.password && !formData.password
      ? text.passwordRequired
      : "",
};

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setTouched({
  email: true,
  password: true,
});

if (
  !formData.email.trim() ||
  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) ||
  !formData.password
) {
  return;
}
    setLoading(true);

    try {
      const response = await fetch(
        "http://https://civicconnect-backend-9h33.onrender.com//api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        setMessage(text.loginSuccess);

        if (data.user.role === "admin") {
  navigate("/admin");
} else if (data.user.role === "officer") {
  navigate("/department");
} else {
  navigate("/home");
}
      } else {
        setMessage(data.message || text.loginFailed);
      }
    } catch (error) {
      setMessage(text.serverError);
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

  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
    <button
      type="button"
      onClick={() => changeLanguage("en")}
      style={{
        background: language === "en" ? "#222" : "transparent",
        color: language === "en" ? "#fff" : "#222",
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
        background: language === "hi" ? "#222" : "transparent",
        color: language === "hi" ? "#fff" : "#222",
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
                required
              />
              {validationErrors.password && (
  <small style={{ color: "red" }}>
    {validationErrors.password}
  </small>
)}
            </label>

            <div className="auth-forgot">
              <Link to="/forgot-password">
                {text.forgotPassword}
              </Link>
            </div>

            {message && (
              <p className="auth-message">
                {message}
              </p>
            )}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading ? text.loggingIn : text.login}
            </button>
          </form>

          <div className="auth-switch">
            {text.noAccount}
            <Link to="/register">
              {text.createAccount}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Login;
