
import { createContext, useContext, useState } from "react";

const LanguageContext = createContext();

const translations = {
  en: {
    home: "Home",
    explore: "Explore",
    reportIssue: "Report Issue",
    contact: "Contact",
    myProfile: "My Profile",

    heroTag: "YOUR VOICE. YOUR CITY.",
    heroTitle: "Make Your City",
    heroTitleSecond: "Better Together.",
    heroDescription:
      "Report public issues, connect with your community, and help create a safer and cleaner city.",
    reportAnIssue: "Report an Issue",

    browseByType: "BROWSE BY TYPE",
    incidentCategories: "Incident Categories",
    allIssues: "All Issues",

    roads: "Roads",
    accidents: "Accidents",
    waterIssues: "Water Issues",
    electricity: "Electricity",
    cleanliness: "Cleanliness",
    other: "Other",

    communityVoice: "COMMUNITY VOICE",
    mostLikedIncidents: "Most Liked Incidents",
    viewAll: "View All →",
    mostLiked: "Most Liked ↑",

    reportAnIncident: "Report an Incident",
    incidentTitle: "Incident Title",
    enterIncidentTitle: "Enter incident title",
    category: "Category",
    description: "Description",
    describeIssue: "Describe the issue...",
    incidentLocation: "Incident Location",
    enterLocation: "Enter location name or address",
    useCurrentLocation: "Use My Current Location",
    latitude: "Latitude",
    longitude: "Longitude",
    gpsLatitude: "GPS latitude",
    gpsLongitude: "GPS longitude",
    uploadPicture: "Upload Picture",
    submitIncident: "Submit Incident",

    communityFirst: "Community First",
    makingDifference: "Making a difference",
    justNow: "Just now",

    getInTouch: "GET IN TOUCH",
    contactHeading: "Let's make our",
    contactHeadingSecond: "city better.",
    contactDescription:
      "Have a question, suggestion, or need help with a civic issue? Send us a message. We're here to listen.",

    ourLocation: "Our location",
    contactLocationDescription: "CivicConnect Community Desk",
    contactLocationCity: "Bhilwara, Rajasthan, India",

    communitySupport: "Community support",
    communitySupportDescription:
      "We aim to help citizens connect with the right civic department.",

    contactArtDescription: "Your voice matters.",
    contactArtSecond: "Let's build a better city together.",
    contactArtCaption: "CITIZEN • COMMUNITY • CHANGE",

    contactUs: "CONTACT US",
    sendMessage: "Send us a message",
    contactFormDescription:
      "Fill in the details below and we'll get back to you.",

    firstName: "First name",
    lastName: "Last name",
    firstNamePlaceholder: "Your first name",
    lastNamePlaceholder: "Your last name",

    emailAddress: "Email address",
    phoneNumber: "Phone number",
    phonePlaceholder: "+91 00000 00000",
    optional: "(optional)",

    message: "Message",
    howCanWeHelp: "How can we help you?",

    send: "Send message",
    sending: "Sending...",
    contactSuccess:
      "Thank you! Your message has been sent successfully.",

    footerDescription:
      "Working together for safer, cleaner, better communities.",
    homeFooter: "Home",
    exploreIssues: "Explore issues",
    footerCopyright:
      "© 2026 CivicConnect. Built for the community.",
  },

  hi: {
    home: "होम",
    explore: "समस्याएँ देखें",
    reportIssue: "समस्या दर्ज करें",
    contact: "संपर्क",
    myProfile: "मेरी प्रोफ़ाइल",

    heroTag: "आपकी आवाज़। आपका शहर।",
    heroTitle: "अपने शहर को",
    heroTitleSecond: "मिलकर बेहतर बनाएँ।",
    heroDescription:
      "सार्वजनिक समस्याओं की रिपोर्ट करें, समुदाय से जुड़ें और एक सुरक्षित एवं स्वच्छ शहर बनाने में मदद करें।",
    reportAnIssue: "समस्या दर्ज करें",

    browseByType: "समस्या के प्रकार",
    incidentCategories: "समस्या की श्रेणियाँ",
    allIssues: "सभी समस्याएँ",

    roads: "सड़कें",
    accidents: "दुर्घटनाएँ",
    waterIssues: "पानी की समस्याएँ",
    electricity: "बिजली",
    cleanliness: "स्वच्छता",
    other: "अन्य",

    communityVoice: "समुदाय की आवाज़",
    mostLikedIncidents: "सबसे अधिक पसंद की गई समस्याएँ",
    viewAll: "सभी देखें →",
    mostLiked: "सबसे अधिक पसंद ↑",

    reportAnIncident: "समस्या की रिपोर्ट करें",
    incidentTitle: "समस्या का शीर्षक",
    enterIncidentTitle: "समस्या का शीर्षक दर्ज करें",
    category: "श्रेणी",
    description: "विवरण",
    describeIssue: "समस्या का विवरण लिखें...",
    incidentLocation: "समस्या का स्थान",
    enterLocation: "स्थान या पता दर्ज करें",
    useCurrentLocation: "वर्तमान स्थान का उपयोग करें",
    latitude: "अक्षांश",
    longitude: "देशांतर",
    gpsLatitude: "GPS अक्षांश",
    gpsLongitude: "GPS देशांतर",
    uploadPicture: "तस्वीर अपलोड करें",
    submitIncident: "समस्या जमा करें",

    communityFirst: "समुदाय सबसे पहले",
    makingDifference: "बदलाव ला रहे हैं",
    justNow: "अभी",

    getInTouch: "संपर्क करें",
    contactHeading: "आइए अपने",
    contactHeadingSecond: "शहर को बेहतर बनाएँ।",
    contactDescription:
      "कोई प्रश्न, सुझाव या नागरिक समस्या में सहायता चाहिए? हमें संदेश भेजें। हम आपकी बात सुनने के लिए यहाँ हैं।",

    ourLocation: "हमारा स्थान",
    contactLocationDescription: "सिविककनेक्ट सामुदायिक केंद्र",
    contactLocationCity: "भीलवाड़ा, राजस्थान, भारत",

    communitySupport: "सामुदायिक सहायता",
    communitySupportDescription:
      "हम नागरिकों को सही नागरिक विभाग से जुड़ने में सहायता करते हैं।",

    contactArtDescription: "आपकी आवाज़ महत्वपूर्ण है।",
    contactArtSecond: "आइए मिलकर बेहतर शहर बनाएँ।",
    contactArtCaption: "नागरिक • समुदाय • बदलाव",

    contactUs: "संपर्क करें",
    sendMessage: "हमें संदेश भेजें",
    contactFormDescription:
      "नीचे विवरण भरें। हम आपसे संपर्क करेंगे।",

    firstName: "पहला नाम",
    lastName: "अंतिम नाम",
    firstNamePlaceholder: "अपना पहला नाम लिखें",
    lastNamePlaceholder: "अपना अंतिम नाम लिखें",

    emailAddress: "ईमेल पता",
    phoneNumber: "फोन नंबर",
    phonePlaceholder: "+91 00000 00000",
    optional: "(वैकल्पिक)",

    message: "संदेश",
    howCanWeHelp: "हम आपकी कैसे सहायता कर सकते हैं?",

    send: "संदेश भेजें",
    sending: "भेजा जा रहा है...",
    contactSuccess:
      "धन्यवाद! आपका संदेश सफलतापूर्वक भेज दिया गया है।",

    footerDescription:
      "सुरक्षित, स्वच्छ और बेहतर समुदाय के लिए मिलकर काम करें।",
    homeFooter: "होम",
    exploreIssues: "समस्याएँ देखें",
    footerCopyright:
      "© 2026 CivicConnect. समुदाय के लिए बनाया गया।",
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(
  localStorage.getItem("civicLanguage") || "en"
);

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
    localStorage.setItem("civicLanguage", newLanguage);
  };

  const t = (key) => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider
      value={{ language, changeLanguage, t }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
