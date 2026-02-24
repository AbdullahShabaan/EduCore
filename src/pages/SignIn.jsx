import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import element1 from "../../public/Images/element-01.png";
import element4 from "../../public/Images/element-04.png";
import learningImage from "../../public/Images/learning_image.png";
import { Link } from "react-router-dom";
import { faHome } from "@fortawesome/free-regular-svg-icons";
import { useLanguage } from "../context/LanguageContext";

const SignIn = () => {
  const { language, t, darkMode } = useLanguage();
  const dm = darkMode;
  const heading = dm ? "text-white" : "text-[#222e48]";
  const inputBg = dm
    ? "bg-slate-700 border-slate-600 text-white placeholder:text-slate-500 focus:ring-blue-500"
    : "bg-white border-gray-100 text-[#222e48] focus:ring-[#076dcd]";
  const formBg = dm ? "bg-[#1e293b] border-slate-700" : "bg-[#f3f9ff] border-gray-100";

  return (
    <div className={`mt-[90px] transition-colors duration-300 ${dm ? 'bg-[#0f172a]' : ''}`}>

      {/* Banner */}
      <div className={`section-banner h-[300px] flex flex-col justify-center items-center relative overflow-hidden transition-colors duration-300 ${dm ? 'bg-[#1e293b]' : 'bg-[#f3f9ff]'}`}>
        <h1 className={`chakrapetch-font font-bold text-4xl lg:text-5xl mb-4 ${heading} relative z-10`}>
          {t("nav.signin")}
        </h1>
        <ul className="flex items-center gap-2 relative z-10 font-medium">
          <li className={`hover:text-blue-500 transition-colors ${dm ? 'text-slate-300' : 'text-[#404a60]'}`}>
            <Link to="/" className="flex items-center gap-1">
              <FontAwesomeIcon icon={faHome} />
              <span className="text-sm">{t("nav.home")}</span>
            </Link>
          </li>
          <span className={dm ? 'text-slate-600' : 'text-gray-300'}>/</span>
          <li className="text-[#076dcb] text-sm">{t("nav.signin")}</li>
        </ul>
        <img src={element1} alt="shape" className="absolute left-20 top-10 opacity-20 hidden md:block" />
        <img src={element4} alt="shape" className="absolute right-20 bottom-10 opacity-20 hidden md:block" />
      </div>

      <div className={`px-[2%] lg:px-[12%] sm:px-[8%] py-[90px] w-full flex flex-col lg:flex-row gap-20 justify-between items-center relative transition-colors duration-300 ${dm ? 'bg-[#0f172a]' : 'bg-white'}`}>

        {/* Form */}
        <div className="lg:w-1/2 w-full">
          <form className={`w-full border p-10 sm:p-12 rounded-3xl shadow-xl space-y-6 text-start relative z-10 ${formBg}`}>
            <div>
              <h2 className={`text-3xl font-bold mb-2 sora-font ${heading}`}>{t("auth.welcomeBack")}</h2>
              <p className={`text-sm ${dm ? 'text-slate-400' : 'text-gray-500'}`}>{t("auth.signInDesc")}</p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col gap-2">
                <label className={`font-bold text-sm ${heading}`}>{t("auth.emailLabel")}</label>
                <input type="email" required placeholder={t("auth.emailPlaceholder")}
                  className={`w-full h-14 border px-6 rounded-2xl outline-none focus:ring-2 transition-all shadow-sm ${language === 'ar' ? 'text-right' : 'text-left'} ${inputBg}`}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className={`font-bold text-sm ${heading}`}>{t("auth.passwordLabel")}</label>
                <input type="password" required placeholder={t("auth.passwordPlaceholder")}
                  className={`w-full h-14 border px-6 rounded-2xl outline-none focus:ring-2 transition-all shadow-sm ${language === 'ar' ? 'text-right' : 'text-left'} ${inputBg}`}
                />
              </div>
            </div>

            <div className="flex justify-between items-center text-sm pt-2 flex-wrap gap-2">
              <Link to="" className="text-[#f37739] font-bold hover:underline">{t("auth.forgetPassword")}</Link>
              <p className={dm ? 'text-slate-400' : 'text-gray-500'}>
                {t("auth.noAccount")}{" "}
                <Link to="/signup" className="text-[#076dcd] font-bold hover:underline">{t("nav.signup")}</Link>
              </p>
            </div>

            <div className="pt-4">
              <button className="w-full bg-[#076dcd] hover:bg-black text-white font-bold py-5 rounded-2xl shadow-xl transition-all duration-300 transform active:scale-95 uppercase tracking-widest text-sm flex items-center justify-center gap-2">
                {t("nav.signin")}
                <i className={`bi bi-arrow-up-right ${language === 'ar' ? 'pe-1' : 'ps-1'}`}></i>
              </button>
            </div>
          </form>
        </div>

        {/* Image */}
        <div className="lg:w-1/2 w-full flex justify-center">
          <div className={`learning-image rounded-full w-[350px] sm:w-[500px] lg:w-[600px] aspect-square p-10 flex items-center justify-center shadow-inner relative transform ${language === 'ar' ? 'lg:rotate-12' : 'lg:-rotate-12'} ${dm ? 'bg-slate-800' : 'bg-[#f3f9ff]'}`}>
            <img src={learningImage} alt="learning" className="w-full h-full object-contain relative z-10" />
            <div className="absolute inset-0 bg-[#076dcd]/5 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
