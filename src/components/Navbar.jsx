import { faCircleUser, faGlobe, faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const { language, toggleLanguage, t, darkMode, toggleDarkMode } = useLanguage();
  const isRTL = language === 'ar';

  useEffect(() => {
    const handleScroll = () => {
      setIsActive(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when sidebar is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      {/* ===== Top Navbar ===== */}
      <nav
        className={`nav w-full flex justify-between items-center px-[2%] lg:px-[12%] sm:px-[8%] h-[90px] fixed top-0 left-0 right-0 z-50 border border-[#045eb014] transition-all duration-300 ${
          isActive
            ? darkMode
              ? "bg-[#0f172a] shadow-lg shadow-black/30"
              : "bg-white shadow-lg"
            : darkMode
            ? "bg-[#0f172a]/95"
            : "bg-white/90 backdrop-blur-md"
        }`}
      >
        {/* Logo */}
        <div className="nav-left flex items-center">
          <div className="nav-logo">
            <Link to="/">
              <h1 className={`text-3xl font-bold unbounded-font ${darkMode ? 'text-white' : 'text-[#222e48]'}`}>
                Edu <span className="text-[#006dca]">Core</span>
              </h1>
            </Link>
          </div>

          <ul className={`hidden xl:flex gap-8 items-center ${isRTL ? 'me-20' : 'ms-20'} nav-menu`}>
            {[
              { to: "/", label: t("nav.home") },
              { to: "/about", label: t("nav.about") },
              { to: "/courses", label: t("nav.courses") },
              { to: "/blog", label: t("nav.blog") },
              { to: "/contact", label: t("nav.contact") },
            ].map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className={`font-semibold text-md ${darkMode ? '!text-slate-200 hover:!text-white' : ''}`}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Actions */}
        <div className="nav-right flex gap-2 items-center">
          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className={`lang-btn hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl font-bold transition-all shadow-sm border text-sm ${
              darkMode
                ? 'bg-slate-800 text-blue-400 border-slate-700 hover:bg-slate-700'
                : 'bg-[#f3f9ff] text-[#006dca] border-blue-50 hover:bg-blue-100'
            }`}
          >
            <FontAwesomeIcon icon={faGlobe} />
            <span>{isRTL ? 'English' : 'العربية'}</span>
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            title={darkMode ? t("common.lightMode") : t("common.darkMode")}
            className={`flex items-center justify-center w-10 h-10 rounded-xl font-bold transition-all shadow-sm border ${
              darkMode
                ? 'bg-yellow-400/20 text-yellow-300 border-yellow-500/30 hover:bg-yellow-400/30'
                : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
            }`}
          >
            <FontAwesomeIcon icon={darkMode ? faSun : faMoon} />
          </button>

          {/* User Icon */}
          <div className={`user text-xl min-h-[40px] min-w-[40px] transition-colors duration-300 shadow-xl p-2 flex justify-center items-center rounded-xl cursor-pointer ${
            darkMode
              ? 'bg-slate-800 text-slate-200 hover:bg-blue-600 hover:text-white'
              : 'bg-white text-[#222e48] hover:bg-[#006dca] hover:text-white'
          }`}>
            <Link to="/signin">
              <FontAwesomeIcon icon={faCircleUser} title={t("nav.signin")} />
            </Link>
          </div>

          {/* Hamburger */}
          <div
            className={`open-sidebar min-h-[40px] min-w-[40px] text-xl transition-colors duration-300 shadow-xl p-1 justify-center items-center rounded-full flex xl:hidden cursor-pointer ${
              darkMode
                ? 'bg-slate-800 text-slate-200 hover:bg-blue-600 hover:text-white'
                : 'bg-white text-[#222e48] hover:bg-[#006dca] hover:text-white'
            }`}
            onClick={() => setIsOpen(true)}
          >
            <FontAwesomeIcon icon={faBars} />
          </div>
        </div>
      </nav>

      {/* ===== Sidebar Overlay ===== */}
      {isOpen && (
        <div className="sidebar-overlay" onClick={closeSidebar} />
      )}

      {/* ===== Sidebar ===== */}
      <div
        className={`sidebar ${isRTL ? 'sidebar-rtl' : ''} ${isOpen ? "active" : ""} ${
          darkMode ? 'bg-[#1e293b] border-r border-slate-700' : 'bg-white'
        }`}
      >
        {/* Sidebar Header */}
        <div className="nav-logo flex justify-between items-center mb-8">
          <Link to="/" onClick={closeSidebar}>
            <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-[#222e48]'}`}>
              Edu <span className="text-[#006dca]">Core</span>
            </h1>
          </Link>
          {/* Close Button */}
          <button
            className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl cursor-pointer transition-colors ${
              darkMode
                ? 'bg-slate-700 text-slate-200 hover:bg-red-500 hover:text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-red-500 hover:text-white'
            }`}
            onClick={closeSidebar}
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        {/* Nav Links */}
        <ul className="flex gap-4 items-start flex-col w-full text-start">
          {[
            { to: "/", label: t("nav.home") },
            { to: "/about", label: t("nav.about") },
            { to: "/courses", label: t("nav.courses") },
            { to: "/blog", label: t("nav.blog") },
            { to: "/contact", label: t("nav.contact") },
          ].map(({ to, label }) => (
            <li key={to} className="w-full">
              <Link
                to={to}
                onClick={closeSidebar}
                className={`font-bold transition-colors duration-300 chakrapetch-font uppercase text-xl border-b pb-3 w-full flex items-center gap-3 ${
                  darkMode
                    ? 'text-slate-200 hover:text-blue-400 border-slate-700'
                    : 'text-gray-700 hover:text-[#006dca] border-gray-100'
                }`}
              >
                {label}
              </Link>
            </li>
          ))}

          {/* Language Toggle in Sidebar */}
          <li className="w-full pt-4">
            <button
              onClick={() => { toggleLanguage(); closeSidebar(); }}
              className="w-full flex items-center justify-center gap-3 px-4 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold transition-all shadow-lg"
            >
              <FontAwesomeIcon icon={faGlobe} />
              <span>{isRTL ? 'Switch to English' : 'التبديل للعربية'}</span>
            </button>
          </li>

          {/* Dark Mode Toggle in Sidebar */}
          <li className="w-full">
            <button
              onClick={() => { toggleDarkMode(); }}
              className={`w-full flex items-center justify-center gap-3 px-4 py-4 rounded-2xl font-bold transition-all shadow-sm border ${
                darkMode
                  ? 'bg-yellow-400/20 text-yellow-300 border-yellow-500/30 hover:bg-yellow-400/30'
                  : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
              }`}
            >
              <FontAwesomeIcon icon={darkMode ? faSun : faMoon} />
              <span>{darkMode ? t("common.lightMode") : t("common.darkMode")}</span>
            </button>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Navbar;
