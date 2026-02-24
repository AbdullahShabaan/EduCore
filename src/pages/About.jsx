import { faHome } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { Link } from "react-router-dom";

import element1 from "../../public/Images/element-01.png";
import element4 from "../../public/Images/element-04.png";

import featuresImage1 from "../../public/Images/features-icon1.png";
import featuresImage2 from "../../public/Images/features-icon2.png";
import featuresImage3 from "../../public/Images/features-icon3.png";

import whychooseImage from "../../public/Images/academic-course-image-01.jpg";

import choseImage1 from "../../public/Images/choose-icon1.png";
import choseImage2 from "../../public/Images/choose-icon2.png";
import choseImage3 from "../../public/Images/choose-icon3.png";
import choseImage4 from "../../public/Images/choose-icon4.png";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import testiImage1 from "../../public/Images/testi-img1.png";
import testiImage2 from "../../public/Images/testi-img1.png";
import testiImage3 from "../../public/Images/testi-img1.png";
import quoteImage from "../../public/Images/quote-icon.png";
import { useLanguage } from "../context/LanguageContext";

const About = () => {
  const { language, t, darkMode } = useLanguage();
  const dm = darkMode;

  const heading = dm ? "text-white" : "text-[#222e48]";
  const subtext = dm ? "text-slate-400" : "text-[#576070]";
  const cardBg = dm ? "bg-[#1e293b] border-slate-700" : "bg-white border-gray-50";
  const iconBg = dm ? "bg-slate-700" : "bg-[#f3f9ff]";

  const testimonials = [
    { ratings: 4.5, text: t("testimonials.johnd.text"), author: "John D", role: t("testimonials.johnd.role"), img: testiImage1 },
    { ratings: 4.5, text: t("testimonials.sarahl.text"), author: "Sarah L", role: t("testimonials.sarahl.role"), img: testiImage2 },
    { ratings: 4.5, text: t("testimonials.alena.text"), author: "Alena", role: t("testimonials.alena.role"), img: testiImage3 },
  ];

  const features = [
    { img: featuresImage1, title: t("about.latestSkills"), desc: t("about.latestSkillsDesc") },
    { img: featuresImage2, title: t("about.careerReady"), desc: t("about.careerReadyDesc") },
    { img: featuresImage3, title: t("about.certificate"), desc: t("about.certificateDesc"), span: "md:col-span-2 lg:col-span-1" },
  ];

  const whyChooseItems = [
    { img: choseImage1, title: t("whyChoose.academic"), desc: t("whyChoose.academicDesc"), bg: dm ? "bg-slate-700" : "bg-[#f3f9ff]" },
    { img: choseImage2, title: language === 'en' ? 'Course Excellence' : 'تميز الدورات', desc: language === 'en' ? 'Personalized learning paths for all.' : 'مسارات تعلم مخصصة للجميع.', bg: dm ? "bg-slate-700" : "bg-[#fdf6f3]" },
    { img: choseImage3, title: t("whyChoose.innovative"), desc: t("whyChoose.innovativeDesc"), bg: dm ? "bg-slate-700" : "bg-[#f3f9ff]" },
    { img: choseImage4, title: t("whyChoose.sustainability"), desc: t("whyChoose.sustainabilityDesc"), bg: dm ? "bg-slate-700" : "bg-[#fdf6f3]" },
  ];

  return (
    <div className={`mt-[90px] transition-colors duration-300 ${dm ? 'bg-[#0f172a]' : ''}`}>

      {/* Banner */}
      <div className={`section-banner h-[300px] flex flex-col justify-center items-center relative overflow-hidden transition-colors duration-300 ${dm ? 'bg-[#1e293b]' : 'bg-[#f3f9ff]'}`}>
        <h1 className={`chakrapetch-font font-bold text-4xl lg:text-5xl mb-4 ${heading} relative z-10`}>
          {t("about.pageTitle")}
        </h1>
        <ul className="flex items-center gap-2 relative z-10 font-medium">
          <li className={`hover:text-blue-500 transition-colors ${dm ? 'text-slate-300' : 'text-[#404a60]'}`}>
            <Link to="/" className="flex items-center gap-1">
              <FontAwesomeIcon icon={faHome} />
              <span className="text-sm">{t("nav.home")}</span>
            </Link>
          </li>
          <span className={dm ? 'text-slate-600' : 'text-gray-300'}>/</span>
          <li className="text-[#076dcb] text-sm">{t("about.pageTitle")}</li>
        </ul>
        <img src={element1} alt="shape" className="absolute left-20 top-10 opacity-20 hidden md:block" />
        <img src={element4} alt="shape" className="absolute right-20 bottom-10 opacity-20 hidden md:block" />
      </div>

      {/* Skills Section */}
      <div className={`learning relative px-[2%] lg:px-[12%] sm:px-[8%] py-[90px] transition-colors duration-300 ${dm ? 'bg-[#0f172a]' : ''}`}>
        <div className="flex justify-between items-center flex-col lg:flex-row w-full gap-10">
          <div className="lg:w-1/2 text-start">
            <h2 className={`text-3xl md:text-4xl md:leading-tight sora-font font-bold ${heading}`}>
              {t("about.buildSkills")}
            </h2>
          </div>
          <div className="lg:w-1/2 w-full text-start">
            <p className={`${subtext} text-lg pb-6 leading-relaxed`}>{t("about.exploreSkills")}</p>
            <Link to="/courses">
              <button className="bg-[#076dcd] hover:bg-black text-white px-8 py-4 rounded-full font-bold text-sm transition-all duration-300 shadow-xl flex items-center gap-2">
                {t("about.readMore")} <i className={`bi bi-arrow-up-right ${language === 'ar' ? 'pe-1' : 'ps-1'}`}></i>
              </button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">
          {features.map((feat, i) => (
            <div key={i} className={`feature-item hover:bg-[#006dca] group flex justify-center items-center flex-col shadow-xl rounded-3xl p-10 transition-all duration-500 transform hover:-translate-y-2 border ${feat.span || ''} ${cardBg}`}>
              <div className={`feature-icon rounded-2xl w-24 h-24 p-6 flex justify-center items-center shadow-inner group-hover:bg-white/10 transition-colors ${iconBg}`}>
                <img src={feat.img} alt="feature" className="w-12 h-12 object-contain" />
              </div>
              <div className="feature-info pt-8 text-center">
                <h4 className={`sora-font pb-3 text-xl font-bold group-hover:text-white transition-colors ${heading}`}>{feat.title}</h4>
                <p className={`text-sm group-hover:text-blue-50 transition-colors leading-relaxed ${dm ? 'text-slate-400' : 'text-gray-500'}`}>{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Bar */}
      <div className="info bg-[#006dca] py-16">
        <div className="px-[2%] lg:px-[12%] sm:px-[8%]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: "bi-camera-video", title: t("about.stats.courses"), desc: t("about.stats.coursesDesc") },
              { icon: "bi-people", title: t("about.stats.experts"), desc: t("about.stats.expertsDesc") },
              { icon: "bi-clock", title: t("about.stats.access"), desc: t("about.stats.accessDesc") },
              { icon: "bi-award", title: t("about.stats.cert"), desc: t("about.stats.certDesc") },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-4 text-start">
                <div className="bg-white/10 w-16 h-16 flex justify-center items-center text-3xl rounded-2xl text-white backdrop-blur-sm border border-white/20">
                  <i className={`bi ${stat.icon}`}></i>
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg sora-font">{stat.title}</h3>
                  <p className="text-blue-100 text-xs">{stat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className={`flex lg:flex-row flex-col justify-between items-center gap-16 px-[2%] lg:px-[12%] sm:px-[8%] py-[90px] lg:py-[150px] relative transition-colors duration-300 ${dm ? 'bg-[#0f172a]' : 'bg-white'}`}>
        <div className="w-full lg:w-1/2 h-[550px] overflow-hidden group rounded-3xl shadow-2xl relative">
          <div className="absolute inset-0 bg-blue-600/5 z-10 pointer-events-none"></div>
          <img src={whychooseImage} alt="why choose us" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        </div>

        <div className="flex flex-col lg:w-1/2 w-full text-start">
          <span className="text-[#076dcb] font-semibold sora-font pb-2 flex items-center gap-2">
            <i className="bi bi-book"></i>{t("whyChoose.subtitle")}
          </span>
          <h2 className={`text-3xl md:text-5xl md:leading-tight sora-font font-bold mb-6 ${heading}`}>{t("whyChoose.title")}</h2>
          <p className={`${subtext} pb-10 text-lg leading-relaxed italic border-l-4 border-blue-500 pl-4`}>{t("whyChoose.description")}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
            {whyChooseItems.map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-2xl p-3 flex items-center justify-center shadow-sm ${item.bg}`}>
                  <img src={item.img} alt={item.title} className="w-full h-full object-contain" />
                </div>
                <div>
                  <h4 className={`font-bold text-lg mb-1 sora-font ${heading}`}>{item.title}</h4>
                  <p className={`text-xs leading-relaxed ${dm ? 'text-slate-400' : 'text-gray-500'}`}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <Link to="/courses">
            <button className="bg-[#076dcd] hover:bg-black text-white px-8 py-4 rounded-full font-bold text-sm transition-all duration-300 shadow-xl flex items-center gap-2">
              {t("about.readMore")} <i className={`bi bi-arrow-up-right ${language === 'ar' ? 'pe-1' : 'ps-1'}`}></i>
            </button>
          </Link>
        </div>
      </div>

      {/* Testimonials */}
      <div className={`testimonials px-[2%] lg:px-[12%] sm:px-[8%] py-[90px] lg:py-[150px] relative overflow-hidden transition-colors duration-300 ${dm ? 'bg-[#1e293b]' : 'bg-[#f3f9ff]'}`}>
        <div className="flex flex-col text-center w-full lg:w-2/3 mx-auto mb-16 relative z-[2]">
          <span className="text-[#076dcb] font-bold tracking-widest uppercase text-sm mb-3 block">{t("testimonials.subtitle")}</span>
          <h2 className={`text-3xl md:text-5xl font-bold leading-tight sora-font mb-6 ${heading}`}>{t("testimonials.title")}</h2>
          <p className={`text-lg leading-relaxed ${subtext}`}>{t("testimonials.description")}</p>
        </div>

        <Swiper
          modules={[Navigation]}
          spaceBetween={30}
          slidesPerView={2}
          loop={true}
          navigation={{ nextEl: ".swiper-testi-next", prevEl: ".swiper-testi-prev" }}
          breakpoints={{ 1199: { slidesPerView: 2 }, 767: { slidesPerView: 1.5 }, 0: { slidesPerView: 1 } }}
          className="w-full relative z-[2]"
        >
          {testimonials.map((testi, index) => (
            <SwiperSlide key={index}>
              <div className={`rounded-3xl p-8 shadow-xl border h-full flex flex-col justify-between group transition-all duration-300 hover:shadow-2xl ${dm ? 'bg-[#0f172a] border-slate-700' : 'bg-white border-gray-100'}`}>
                <div>
                  <div className="flex gap-1 text-[#ff9f29] mb-6">
                    {Array.from({ length: 5 }, (_, i) => (
                      <i key={i} className={`bi ${i < Math.floor(testi.ratings) ? "bi-star-fill" : "bi-star"}`}></i>
                    ))}
                  </div>
                  <p className={`text-lg lg:text-xl italic leading-relaxed mb-8 relative ${dm ? 'text-slate-300' : 'text-[#222e48]'}`}>
                    <img src={quoteImage} className="absolute -top-4 -left-4 w-10 opacity-10" alt="quote" />
                    "{testi.text}"
                  </p>
                </div>
                <div className={`flex justify-between items-center border-t pt-6 mt-4 text-start ${dm ? 'border-slate-700' : 'border-gray-50'}`}>
                  <div className="flex items-center gap-4">
                    <img src={testi.img} alt={testi.author} className={`w-14 h-14 rounded-full border-2 shadow-sm ${dm ? 'border-slate-600' : 'border-blue-50'}`} />
                    <div>
                      <h4 className={`font-bold text-lg sora-font leading-none mb-1 ${heading}`}>{testi.author}</h4>
                      <p className={`text-xs font-semibold uppercase tracking-wider ${dm ? 'text-slate-500' : 'text-gray-400'}`}>{testi.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="flex gap-4 mt-12 justify-center relative z-[2]">
          <button className={`swiper-testi-prev w-12 h-12 rounded-full flex justify-center items-center shadow-md hover:bg-[#076dcb] hover:text-white transition-all cursor-pointer ${dm ? 'bg-slate-700 text-slate-300' : 'bg-white text-[#076dcb]'}`}>
            <i className="bi bi-arrow-left"></i>
          </button>
          <button className={`swiper-testi-next w-12 h-12 rounded-full flex justify-center items-center shadow-md hover:bg-[#076dcb] hover:text-white transition-all cursor-pointer ${dm ? 'bg-slate-700 text-slate-300' : 'bg-white text-[#076dcb]'}`}>
            <i className="bi bi-arrow-right"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
