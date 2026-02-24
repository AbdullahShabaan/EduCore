import React, { useState } from "react";

import element1 from "../../public/Images/element-01.png";
import element4 from "../../public/Images/element-04.png";

import student1 from "../../public/Images/student-img-04.png";
import student2 from "../../public/Images/student-img-04.png";
import student3 from "../../public/Images/student-img-04.png";
import student4 from "../../public/Images/student-img-04.png";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";
import { faHome } from "@fortawesome/free-regular-svg-icons";
import { useLanguage } from "../context/LanguageContext";

const Contact = () => {
  const { language, t, darkMode } = useLanguage();
  const dm = darkMode;
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
    setTimeout(() => setSubmitted(false), 3000);
  };

  const heading = dm ? "text-white" : "text-[#222e48]";
  const subtext = dm ? "text-slate-400" : "text-[#576070]";
  const cardBg = dm ? "bg-[#1e293b] border-slate-700" : "bg-[#f3f9ff] border-gray-100";
  const inputBg = dm ? "bg-slate-700 border-slate-600 text-white placeholder:text-slate-500" : "bg-white border-gray-100 text-[#222e48]";

  return (
    <div className={`mt-[90px] transition-colors duration-300 ${dm ? 'bg-[#0f172a]' : ''}`}>

      {/* Banner */}
      <div className={`section-banner h-[300px] flex flex-col justify-center items-center relative overflow-hidden transition-colors duration-300 ${dm ? 'bg-[#1e293b]' : 'bg-[#f3f9ff]'}`}>
        <h1 className={`chakrapetch-font font-bold text-4xl lg:text-5xl mb-4 ${heading} relative z-10`}>
          {t("contact.pageTitle")}
        </h1>
        <ul className="flex items-center gap-2 relative z-10 font-medium">
          <li className={`hover:text-blue-500 transition-colors ${dm ? 'text-slate-300' : 'text-[#404a60]'}`}>
            <Link to="/" className="flex items-center gap-1">
              <FontAwesomeIcon icon={faHome} />
              <span className="text-sm">{t("nav.home")}</span>
            </Link>
          </li>
          <span className={dm ? 'text-slate-600' : 'text-gray-300'}>/</span>
          <li className="text-[#076dcb] text-sm">{t("contact.pageTitle")}</li>
        </ul>
        <img src={element1} alt="shape" className="absolute left-20 top-10 opacity-20 hidden md:block" />
        <img src={element4} alt="shape" className="absolute right-20 bottom-10 opacity-20 hidden md:block" />
      </div>

      {/* Contact Cards */}
      <div className={`flex justify-center items-center flex-col gap-10 px-[2%] lg:px-[12%] sm:px-[8%] py-[90px] lg:py-[120px] relative transition-colors duration-300 ${dm ? 'bg-[#0f172a]' : 'bg-white'}`}>
        <div className="contact-content flex flex-col text-center w-full lg:w-2/3 xl:w-1/2 relative z-10">
          <span className="text-[#076dcb] font-bold tracking-widest uppercase text-sm mb-3 block">{t("contact.subtitle")}</span>
          <h2 className={`${heading} text-3xl md:text-5xl font-bold leading-tight sora-font mb-6`}>{t("contact.title")}</h2>
          <p className={`${subtext} text-lg leading-relaxed max-w-2xl mx-auto`}>{t("contact.description")}</p>
        </div>

        <div className="contact-wrapper grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full relative z-10">
          {[
            { icon: "bi-geo-alt", title: t("contact.office"), lines: [t("contact.address")], btn: t("contact.findLocation") },
            { icon: "bi-envelope", title: t("contact.email"), lines: ["info@educore.edu.eg", "support@educore.edu.eg"], btn: t("contact.form.title") },
            { icon: "bi-telephone", title: t("contact.phone"), lines: ["+20 100 000 0000", "+20 2 0000 0000"], btn: t("contact.form.title"), span: "md:col-span-2 lg:col-span-1" },
          ].map((item, i) => (
            <div key={i} className={`contact-item w-full flex items-start gap-6 p-8 group border rounded-3xl hover:bg-[#006dca] transition-all duration-500 transform hover:-translate-y-2 shadow-sm text-start ${item.span || ''} ${cardBg}`}>
              <div className={`contact-icon min-w-[60px] h-[60px] rounded-2xl flex justify-center items-center text-2xl shadow-sm text-[#006dca] group-hover:bg-white/10 group-hover:text-white transition-all ${dm ? 'bg-slate-700' : 'bg-white'}`}>
                <i className={`bi ${item.icon}`}></i>
              </div>
              <div className="contact-info">
                <h4 className={`sora-font font-bold text-xl mb-3 group-hover:text-white transition-colors ${heading}`}>{item.title}</h4>
                {item.lines.map((line, j) => (
                  <p key={j} className={`text-sm mb-1 leading-relaxed group-hover:text-blue-50 transition-colors ${dm ? 'text-slate-400' : 'text-gray-500'}`}>{line}</p>
                ))}
                <button className="text-[#076dcb] group-hover:text-white font-bold text-sm flex items-center gap-2 transition-colors mt-3">
                  {item.btn} <i className="bi bi-arrow-right"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Form Section */}
      <div className={`py-[90px] lg:py-[150px] relative overflow-hidden transition-colors duration-300 ${dm ? 'bg-[#1e293b]' : 'bg-[#f3f9ff]'}`}>
        <div className="px-[2%] lg:px-[12%] sm:px-[8%] flex lg:flex-row flex-col justify-between items-center gap-20">
          <div className="lg:w-1/2 w-full text-start">
            <span className="text-[#076dcb] font-bold tracking-widest uppercase text-sm mb-3 block">{t("contact.form.title")}</span>
            <h2 className={`${heading} text-3xl md:text-5xl font-bold leading-tight sora-font mb-6`}>{t("contact.haveQuestions")}</h2>
            <p className={`${subtext} text-lg leading-relaxed mb-10 italic border-l-4 border-blue-500 pl-6`}>{t("whyChoose.description")}</p>
            <div className="flex flex-col gap-8 mt-12">
              <div className="flex items-center gap-10">
                <div className="flex -space-x-4">
                  {[student1, student2, student3, student4].map((s, i) => (
                    <img key={i} src={s} alt="student" className={`w-12 h-12 rounded-full border-4 shadow-sm ring-2 ring-blue-50 ${dm ? 'border-slate-700' : 'border-white'}`} />
                  ))}
                </div>
                <div className="text-start">
                  <div className="flex text-yellow-400 mb-1">
                    {[...Array(4)].map((_, i) => <i key={i} className="bi bi-star-fill"></i>)}
                    <i className="bi bi-star-half"></i>
                  </div>
                  <p className={`font-bold text-sm ${heading}`}>2.5K+ {t("course.results")} (4.9/5)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 w-full">
            <div className={`p-2 rounded-3xl shadow-2xl relative z-10 border ${dm ? 'bg-[#0f172a] border-slate-700' : 'bg-white border-gray-100'}`}>
              <form onSubmit={handleSubmit} className={`p-8 sm:p-12 rounded-2xl space-y-6 ${dm ? 'bg-[#1e293b]' : 'bg-[#f3f9ff]'}`}>
                <h3 className={`sora-font text-2xl font-bold border-b border-dashed pb-6 mb-8 text-start ${heading} ${dm ? 'border-slate-600' : 'border-gray-300'}`}>
                  {t("contact.form.title")}
                </h3>
                <div className="space-y-4">
                  {[
                    { type: "text", placeholder: t("contact.form.name") },
                    { type: "email", placeholder: t("contact.form.email") },
                  ].map((field, i) => (
                    <input key={i} type={field.type} required placeholder={field.placeholder}
                      className={`w-full px-6 py-4 rounded-2xl border outline-none focus:ring-2 focus:ring-[#006dca] transition-all ${language === 'ar' ? 'text-right' : 'text-left'} ${inputBg}`}
                    />
                  ))}
                  <textarea rows="5" required placeholder={t("contact.form.message")}
                    className={`w-full px-6 py-4 rounded-2xl border outline-none focus:ring-2 focus:ring-[#006dca] transition-all resize-none ${language === 'ar' ? 'text-right' : 'text-left'} ${inputBg}`}
                  ></textarea>
                </div>
                <button type="submit" className="w-full bg-[#006dca] hover:bg-black text-white font-bold py-5 rounded-2xl shadow-xl transition-all duration-300 transform active:scale-95 uppercase tracking-widest text-sm">
                  {t("contact.form.send")}
                </button>
                {submitted && (
                  <div className="mt-6 p-4 bg-green-500/10 border border-green-500/30 rounded-2xl">
                    <p className="text-green-500 font-bold text-sm text-center">
                      <i className="bi bi-check-circle-fill me-2"></i>{t("contact.form.success")}
                    </p>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
