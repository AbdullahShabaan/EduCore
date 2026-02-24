import React from "react";

import { Link } from "react-router-dom";
import certificateimg from "../../public/Images/certificate-img.png";
import element5 from "../../public/Images/element-05.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faPinterest,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import { faEnvelopeOpen } from "@fortawesome/free-regular-svg-icons/faEnvelopeOpen";
import { faMap, faPaperPlane } from "@fortawesome/free-regular-svg-icons";
import { useLanguage } from "../context/LanguageContext";

const Footer = () => {
  const { language, t, darkMode } = useLanguage();

  return (
    <div
      className={`footer-area ${darkMode ? "bg-[#0f172a]" : "bg-white"} transition-colors duration-300`}
    >
      {/* Banner */}
      <div className="banner px-[2%] lg:px-[12%] sm:px-[8%] py-[60px] relative">
        <div className="banner-content w-full z-10 bg-[#076dcd] p-8 lg:p-12 min-h-[300px] flex justify-center items-start flex-col rounded-3xl relative overflow-hidden shadow-2xl">
          <span className="text-white font-bold tracking-widest uppercase text-xs mb-3 flex items-center gap-2">
            <i className="bi bi-award"></i>
            {t("footer.getCert")}
          </span>
          <h2 className="text-white w-full md:w-[60%] text-2xl sm:text-3xl lg:text-4xl leading-tight sora-font font-bold mb-8 text-start">
            {t("footer.certSubtitle")}
          </h2>
          <button className="bg-white hover:bg-black hover:text-white text-[#076dcb] px-8 py-4 rounded-full font-bold text-sm transition-all duration-300 shadow-lg flex items-center gap-2">
            {t("footer.getStarted")}
            <i
              className={`bi bi-arrow-up-right ${language === "ar" ? "pe-1" : "ps-1"}`}
            ></i>
          </button>
          <div
            className={`certificate-img hidden lg:block absolute bottom-0 ${language === "ar" ? "left-0 xl:left-20 scale-x-[-1]" : "right-0 xl:right-20"} w-[300px] h-[380px]`}
          >
            <img
              src={certificateimg}
              alt="certificate"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        </div>
      </div>

      <div
        className={`footer px-[2%] lg:px-[12%] sm:px-[8%] pt-12 pb-8 text-start transition-colors duration-300 ${darkMode ? "bg-[#0f172a]" : "bg-white"}`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="xl:col-span-1">
            <Link to="/">
              <h1
                className={`text-3xl font-bold unbounded-font mb-6 ${darkMode ? "text-white" : "text-[#222e48]"}`}
              >
                Edu <span className="text-[#006dca]">Core</span>
              </h1>
            </Link>
            <p
              className={`text-sm leading-relaxed mb-8 ${darkMode ? "text-slate-400" : "text-gray-500"}`}
            >
              {t("footer.brandingDesc")}
            </p>
            <div className="flex gap-4">
              {[faFacebook, faTwitter, faInstagram, faPinterest].map(
                (icon, idx) => (
                  <div
                    key={idx}
                    className={`w-10 h-10 rounded-full flex justify-center items-center text-[#006dca] hover:bg-[#006dca] hover:text-white transition-all cursor-pointer shadow-sm ${darkMode ? "bg-slate-800" : "bg-blue-50"}`}
                  >
                    <FontAwesomeIcon icon={icon} />
                  </div>
                ),
              )}
            </div>
          </div>

          {/* Nav */}
          <div>
            <h3
              className={`font-bold sora-font mb-8 text-xl ${darkMode ? "text-white" : "text-[#222e48]"}`}
            >
              {t("footer.navigation")}
            </h3>
            <div
              className={`flex flex-col gap-4 text-sm font-semibold ${darkMode ? "text-slate-400" : "text-gray-500"}`}
            >
              <Link
                to="/about"
                className="hover:text-[#006dca] transition-colors"
              >
                {t("nav.about")}
              </Link>
              <Link
                to="/courses"
                className="hover:text-[#006dca] transition-colors"
              >
                {t("nav.courses")}
              </Link>
              <Link
                to="/blog"
                className="hover:text-[#006dca] transition-colors"
              >
                {t("nav.blog")}
              </Link>
              <Link
                to="/contact"
                className="hover:text-[#006dca] transition-colors"
              >
                {t("nav.contact")}
              </Link>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3
              className={`font-bold sora-font mb-8 text-xl ${darkMode ? "text-white" : "text-[#222e48]"}`}
            >
              {t("footer.category")}
            </h3>
            <div
              className={`flex flex-col gap-4 text-sm font-semibold ${darkMode ? "text-slate-400" : "text-gray-500"}`}
            >
              <Link to="/" className="hover:text-[#006dca] transition-colors">
                {language === "en" ? "UI/UX Design" : "تصميم واجهة المستخدم"}
              </Link>
              <Link to="/" className="hover:text-[#006dca] transition-colors">
                {language === "en" ? "Web Development" : "تطوير الويب"}
              </Link>
              <Link to="/" className="hover:text-[#006dca] transition-colors">
                {language === "en" ? "Python Development" : "برمجة بايثون"}
              </Link>
              <Link to="/" className="hover:text-[#006dca] transition-colors">
                {language === "en" ? "Digital Marketing" : "التسويق الرقمي"}
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3
              className={`font-bold sora-font mb-8 text-xl ${darkMode ? "text-white" : "text-[#222e48]"}`}
            >
              {t("footer.contactUs")}
            </h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="text-[#006dca] mt-1">
                  <FontAwesomeIcon icon={faPhone} />
                </div>
                <div
                  className={`text-sm font-semibold ${darkMode ? "text-slate-400" : "text-gray-500"}`}
                >
                  <p>+20 100 000 0000</p>
                  <p>+20 2 0000 0000</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-[#006dca] mt-1">
                  <FontAwesomeIcon icon={faEnvelopeOpen} />
                </div>
                <div
                  className={`text-sm font-semibold ${darkMode ? "text-slate-400" : "text-gray-500"}`}
                >
                  <p>info@educore.edu.eg</p>
                  <p>support@educore.edu.eg</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-[#006dca] mt-1">
                  <FontAwesomeIcon icon={faMap} />
                </div>
                <div
                  className={`text-sm font-semibold ${darkMode ? "text-slate-400" : "text-gray-500"}`}
                >
                  <p>address</p>
                </div>
              </div>
            </div>
          </div>

          {/* Subscribe */}
          <div>
            <h3
              className={`font-bold sora-font mb-8 text-xl ${darkMode ? "text-white" : "text-[#222e48]"}`}
            >
              {t("footer.subscribe")}
            </h3>
            <p
              className={`text-sm mb-6 leading-relaxed ${darkMode ? "text-slate-400" : "text-gray-500"}`}
            >
              {t("footer.subscribeDesc")}
            </p>
            <div className="relative group">
              <input
                type="email"
                placeholder={t("footer.emailPlaceholder")}
                className={`w-full h-14 ps-6 pe-16 rounded-2xl border outline-none focus:ring-2 focus:ring-[#076dcd] transition-all ${language === "ar" ? "text-right pe-6 ps-16" : "text-left"} ${darkMode ? "bg-slate-800 border-slate-700 text-white placeholder:text-slate-500" : "bg-gray-50 border-gray-100 text-[#222e48]"}`}
              />
              <button
                className={`absolute top-2 ${language === "ar" ? "left-2" : "right-2"} h-10 w-10 bg-[#076dcd] hover:bg-black text-white rounded-xl flex justify-center items-center transition-all shadow-md active:scale-95 cursor-pointer`}
              >
                <FontAwesomeIcon icon={faPaperPlane} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className={`pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-semibold ${darkMode ? "border-slate-800 text-slate-500" : "border-gray-50 text-gray-400"}`}
        >
          <p>© 2026 Aya Islam. {t("footer.copyright")}</p>
          <div className="flex items-center gap-1">
            <span>{t("footer.developedBy")}</span>
            <a href="#" className="text-[#006dca] hover:underline">
              Aya Islam
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
