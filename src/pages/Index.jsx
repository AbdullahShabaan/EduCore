import React, { useState } from "react";
import { BsCheckAll } from "react-icons/bs";

import element1 from "../../public/Images/element-01.png";
import element2 from "../../public/Images/element-02.png";
import element3 from "../../public/Images/element-03.png";
import element4 from "../../public/Images/element-04.png";
import element5 from "../../public/Images/element-05.png";
import element6 from "../../public/Images/element-06.png";

import about1 from "../../public/Images/about-img1.png";
import about2 from "../../public/Images/about-img2.png";
import user from "../../public/Images/user.png";
import aboutimage from "../../public/Images/academic-course-image-04.jpg";

import whychoose from "../../public/Images/webdesign-course-image-03.jpg";

import featureicon1 from "../../public/Images/feature-icon1.png";
import featureicon2 from "../../public/Images/feature-icon2.png";
import featureicon3 from "../../public/Images/feature-icon3.png";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar, faUserCircle } from "@fortawesome/free-regular-svg-icons";

import CoursesData from "../CoursesData.json";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

import article1 from "../../public/Images/blog-image-07.jpg";
import article2 from "../../public/Images/learning_image.png";
import article3 from "../../public/Images/articles-03.jpg";

const Index = () => {
  const { language, t, darkMode } = useLanguage();
  const categoriesList = CoursesData.Categories[language];
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const getCourses = () => {
    const activeCategoryEN = CoursesData.Categories.en[activeCategoryIndex];
    if (activeCategoryEN === "All") {
      return Object.values(CoursesData.Courses).flatMap((cat) => cat.slice(0, 1));
    }
    return CoursesData.Courses[activeCategoryEN] || [];
  };

  const courses = getCourses();

  // Shortcut helpers
  const dm = darkMode;
  const heading = dm ? "text-white" : "text-[#222e48]";
  const subtext = dm ? "text-slate-400" : "text-[#576070]";
  const cardBg = dm ? "bg-[#1e293b] border-slate-700" : "bg-white border-gray-100";
  const sectionBg = dm ? "bg-[#0f172a]" : "bg-white";
  const altSectionBg = dm ? "bg-[#1e293b]" : "bg-[#f3f9ff]";
  const iconBg = dm ? "bg-slate-800" : "bg-[#f3f9ff]";
  const iconWhiteBg = dm ? "bg-slate-700" : "bg-white";

  return (
    <div className={`mt-[90px] transition-colors duration-300 ${sectionBg}`}>

      {/* ===== HERO ===== */}
      <div className={`hero flex justify-between items-center gap-10 px-[2%] lg:px-[12%] sm:px-[8%] py-[50px] lg:py-[90px] min-h-[calc(100vh-90px)] relative overflow-hidden`}>
        <div className="hero-content text-center mx-auto w-full flex flex-col items-center relative z-[9]">
          <span className="text-[#076dcb] font-semibold chakrapetch-font flex items-center gap-2">
            <i className="bi bi-book"></i>
            {t("hero.subtitle")}
          </span>
          <h2 className={`text-3xl text-black sm:text-5xl lg:text-7xl leading-tight lg:leading-snug font-bold sora-font py-2 w-full xl:w-[85%] uppercase`}>
            {t("hero.title1")} <span className="text-[#18a54a]">{t("hero.title2")}</span> {t("hero.title3")}{" "}
            <span className="text-[#e58209]">{t("hero.title4")}</span>
          </h2>

          <p className={`w-full text-black lg:w-[65%] pb-8 text-sm sm:text-lg leading-relaxed`}>
            {t("hero.description")}
          </p>
          <div className="flex gap-4 flex-wrap justify-center">
            <Link to="/signup">
              <button className="btn custom-btn bg-[#076dcb] hover:bg-black text-white px-8 py-4 rounded-full font-bold text-sm cursor-pointer transition-all duration-300 shadow-xl flex items-center gap-2" type="button">
                {t("hero.getStarted")}
                <i className={`bi bi-arrow-up-right ${language === "ar" ? "pe-1" : "ps-1"}`}></i>
              </button>
            </Link>
            <Link to="/courses">
              <button className={`btn custom-btn border-2 border-[#076dcb] px-8 py-4 rounded-full font-bold text-sm cursor-pointer transition-all duration-300 flex items-center gap-2 ${dm ? 'text-blue-400 hover:bg-[#076dcb] hover:text-white' : 'text-[#076dcb] hover:bg-[#076dcb] hover:text-white'}`} type="button">
                {t("hero.findCourses")}
                <i className={`bi bi-arrow-up-right ${language === "ar" ? "pe-1" : "ps-1"}`}></i>
              </button>
            </Link>
          </div>
        </div>

        <img src={element1} alt="shape" className="element1 absolute left-30 top-30 object-contain hidden md:block opacity-30"/>
        <img src={element2} alt="shape" className="element2 absolute left-20 top-60 object-contain hidden md:block opacity-30"/>
        <img src={element3} alt="shape" className="element3 absolute right-96 bottom-10 z-[2] object-contain hidden lg:block opacity-30"/>
        <img src={element4} alt="shape" className="element4 absolute right-40 bottom-50 z-[2] object-contain hidden lg:block opacity-30"/>
        <img src={element5} alt="shape" className="element5 absolute right-30 top-70 w-[20px] h-[20px] hidden sm:flex opacity-20"/>
        <img src={element5} alt="shape" className="element5 absolute left-10 bottom-50 w-[25px] h-[25px] hidden sm:flex opacity-20"/>
        <img src={element6} alt="shape" className="element6 absolute right-50 top-20 w-[25px] hidden lg:flex opacity-20"/>
      </div>

      {/* ===== ABOUT ===== */}
      <div className={`about flex lg:flex-row flex-col justify-between items-center gap-16 px-[2%] lg:px-[12%] sm:px-[8%] py-[90px] lg:py-[150px] relative transition-colors duration-300 ${sectionBg}`}>
        <div className="about-content flex flex-col lg:w-1/2 w-full text-start">
          <span className="text-[#076dcb] font-semibold sora-font pb-2 flex items-center gap-2">
            <i className="bi bi-book"></i>
            {t("about.subtitle")}
          </span>
          <h2 className={`${heading} text-3xl md:text-5xl md:leading-tight sora-font font-bold mb-6`}>
            {t("about.title")}
          </h2>
          <p className={`${subtext} pb-10 text-lg leading-relaxed italic border-l-4 border-blue-500 pl-4`}>
            {t("about.description")}
          </p>

          <ul className="flex flex-col gap-8 pb-12">
            <li className="flex gap-5 sm:flex-nowrap flex-wrap items-center">
              <div className={`${iconBg} rounded-2xl min-w-[80px] h-[80px] flex justify-center items-center p-4 shadow-sm`}>
                <img src={about1} alt="about" className="object-contain w-12 h-12" />
              </div>
              <div className="flex-grow">
                <h4 className={`${heading} font-bold text-xl sora-font mb-1`}>{t("about.mission")}</h4>
                <p className={`${subtext} text-sm lg:text-base leading-relaxed`}>{t("about.missionDesc")}</p>
              </div>
            </li>
            <li className="flex gap-5 sm:flex-nowrap flex-wrap items-center">
              <div className={`${iconBg} rounded-2xl min-w-[80px] h-[80px] flex justify-center items-center p-4 shadow-sm`}>
                <img src={about2} alt="about" className="object-contain w-12 h-12" />
              </div>
              <div className="flex-grow">
                <h4 className={`${heading} font-bold text-xl sora-font mb-1`}>{t("about.vision")}</h4>
                <p className={`${subtext} text-sm lg:text-base leading-relaxed`}>{t("about.visionDesc")}</p>
              </div>
            </li>
          </ul>

          <div className="pt-8 flex items-center gap-10 flex-wrap">
            <Link to="/about">
              <button className="btn custom-btn bg-[#076dcd] hover:bg-black text-white px-8 py-4 rounded-full font-bold text-sm cursor-pointer transition-all duration-300 shadow-lg flex items-center gap-2" type="button">
                {t("about.readMore")}
                <i className={`bi bi-arrow-up-right ${language === "ar" ? "pe-1" : "ps-1"}`}></i>
              </button>
            </Link>
            <div className="about-user flex items-center gap-3">
              <img src={user} className="w-12 h-12 rounded-full border-2 border-blue-100" alt="ceo" />
              <div>
                <span className={`sora-font text-base font-bold ${heading}`}>{t("about.ceo")}</span>
                <p className={`${subtext} text-xs font-medium uppercase tracking-wider`}>{t("about.ceoTitle")}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="about-image w-full lg:w-1/2 h-[600px] overflow-hidden group rounded-3xl shadow-2xl relative">
          <div className="absolute inset-0 bg-blue-600/10 z-10 pointer-events-none"></div>
          <img src={aboutimage} alt="about" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 z-0"/>
        </div>
      </div>

      {/* ===== FEATURES ===== */}
      <div className={`feature flex justify-center items-center flex-col gap-10 px-[2%] lg:px-[12%] sm:px-[8%] py-[90px] lg:py-[120px] relative transition-colors duration-300 ${altSectionBg}`}>
        <div className="feature-content z-[2] flex flex-col text-center w-full lg:w-[60%] xl:w-[50%]">
          <h2 className={`${heading} text-2xl sm:text-3xl md:text-4xl md:leading-10 sora-font font-bold`}>
            {t("features.title")}
          </h2>
          <p className={`${subtext} pt-3 pb-8 text-sm sm:text-md`}>
            {t("features.description")}
          </p>
        </div>

        <Swiper
          slidesPerView={3}
          spaceBetween={30}
          loop={true}
          breakpoints={{
            1399: { slidesPerView: 3 },
            1199: { slidesPerView: 2.5 },
            767: { slidesPerView: 2 },
            0: { slidesPerView: 1 },
          }}
          className="feature-wrapper w-full"
        >
          {[
            { icon: featureicon1, title: t("features.lang"), desc: t("features.langDesc") },
            { icon: featureicon2, title: t("features.creative"), desc: t("features.creativeDesc") },
            { icon: featureicon3, title: t("features.health"), desc: t("features.healthDesc") },
          ].map((feat, i) => (
            <SwiperSlide key={i}>
              <div className={`feature-item hover:bg-[#006dca] group flex justify-center items-start flex-col shadow-xl rounded-2xl py-10 px-8 transition-all duration-500 border ${dm ? 'bg-[#1e293b] border-slate-700' : 'bg-[#f3f9ff] border-transparent'}`}>
                <div className={`feature-icon w-fit ${iconWhiteBg} rounded-2xl p-5 shadow-sm`}>
                  <img src={feat.icon} alt="feature" className="w-12 h-12 object-contain" />
                </div>
                <div className="feature-info pt-8">
                  <h4 className={`${heading} sora-font pb-2 text-xl font-bold group-hover:text-white transition-colors`}>
                    {feat.title}
                  </h4>
                  <p className={`${subtext} text-sm group-hover:text-blue-50 transition-colors leading-relaxed`}>
                    {feat.desc}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <img src={element3} alt="shape" className="absolute right-[-5%] bottom-[-5%] z-[1] object-contain hidden lg:block opacity-10"/>
        <img src={element5} alt="shape" className="absolute left-[5%] top-[10%] w-[20px] h-[20px] opacity-10"/>
      </div>

      {/* ===== ACHIEVEMENTS ===== */}
      <div className={`our-achievements grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 px-[2%] lg:px-[12%] sm:px-[8%] py-[90px] lg:py-[120px] relative transition-colors duration-300 ${sectionBg}`}>
        {[
          { icon: "bi-people", color: "text-[#f37739]", bg: dm ? "bg-[#2a1f1a] border-orange-900/30" : "bg-[#fdf6f3] border-orange-50", count: "1.4K", label: t("achievements.trained") },
          { icon: "bi-camera-video", color: "text-[#006dca]", bg: dm ? "bg-[#182030] border-blue-900/30" : "bg-[#f1f6fd] border-blue-50", count: "2K", label: t("achievements.completed") },
          { icon: "bi-hand-thumbs-up", color: "text-[#f37739]", bg: dm ? "bg-[#2a1f1a] border-orange-900/30" : "bg-[#fdf6f3] border-orange-50", count: "2.5K", label: t("achievements.satisfaction") },
          { icon: "bi-person", color: "text-[#006dca]", bg: dm ? "bg-[#182030] border-blue-900/30" : "bg-[#f1f6fd] border-blue-50", count: "5K", label: t("achievements.community") },
        ].map((item, i) => (
          <div key={i} className={`achievements-item z-[2] h-[250px] flex justify-center items-center flex-col p-8 text-center w-full border rounded-3xl transition-transform hover:-translate-y-2 shadow-sm ${item.bg}`}>
            <div className={`achievements-icon ${item.color} ${iconWhiteBg} w-20 h-20 flex justify-center items-center rounded-2xl mx-auto text-4xl mb-6 shadow-md`}>
              <i className={`bi ${item.icon}`}></i>
            </div>
            <h2 className={`${heading} text-3xl font-bold sora-font mb-2`}>{item.count}</h2>
            <span className={`${subtext} font-medium`}>{item.label}</span>
          </div>
        ))}
      </div>

      {/* ===== COURSES ===== */}
      <div className={`courses px-[2%] lg:px-[12%] sm:px-[8%] py-[90px] lg:py-[150px] relative overflow-hidden transition-colors duration-300 ${altSectionBg}`}>
        <div className="flex justify-between items-end flex-col lg:flex-row w-full gap-8 mb-16">
          <div className="lg:w-1/2 text-start">
            <span className="text-[#076dcb] font-bold tracking-widest uppercase text-sm mb-3 block">
              {t("nav.courses")}
            </span>
            <h2 className={`${heading} text-3xl md:text-5xl font-bold leading-tight sora-font`}>
              {language === "en" ? "Explore Our Academic Courses" : "استكشف دوراتنا الأكاديمية"}
            </h2>
          </div>
          <div className={`lg:w-1/2 w-full ${language === "ar" ? "lg:text-start" : "lg:text-end"}`}>
            <p className={`${subtext} text-lg pb-6 leading-relaxed`}>
              {language === "en"
                ? "Join thousands of students learning math, science, and languages with expert Egyptian teachers."
                : "انضم لآلاف الطلاب الذين يتعلمون الرياضيات والعلوم واللغات مع نخبة من المعلمين المصريين."}
            </p>
            <Link to="/courses">
              <button className={`bg-[#076dcd] hover:bg-black text-white px-8 py-4 rounded-full font-bold text-sm transition-all duration-300 shadow-xl flex items-center gap-2 ${language === 'ar' ? '' : 'ms-auto'}`}>
                {language === "en" ? "See All Courses" : "مشاهدة الكل"}
                <i className={`bi bi-arrow-up-right ${language === "ar" ? "pe-1" : "ps-1"}`}></i>
              </button>
            </Link>
          </div>
        </div>

        {/* Category Filter */}
        <div className={`flex flex-wrap gap-4 mb-12 p-6 rounded-2xl shadow-xl justify-center border ${dm ? 'bg-[#1e293b] border-slate-700' : 'bg-white border-gray-100'}`}>
          {categoriesList.map((category, index) => (
            <button
              key={index}
              onClick={() => setActiveCategoryIndex(index)}
              className={`px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 shadow-md transform hover:-translate-y-1 ${
                activeCategoryIndex === index
                  ? "bg-blue-600 text-white scale-105"
                  : dm
                  ? "bg-slate-700 text-slate-300 hover:bg-blue-900/50"
                  : "bg-[#f3f9ff] text-[#404a60] hover:bg-blue-50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.length > 0 ? (
            courses.map((course) => (
              <Link key={course.id} to={`/course/${course.id}`} className="block">
                <div className={`p-4 rounded-3xl group hover:shadow-2xl transition-all duration-500 relative transform hover:-translate-y-2 border h-full ${cardBg}`}>
                  <div className={`h-[250px] rounded-2xl overflow-hidden relative mb-6 shadow-inner ${dm ? 'bg-slate-700' : 'bg-gray-100'}`}>
                    <img src={course.CourseImage} alt={course[`title_${language}`]} loading="lazy" className="group-hover:scale-110 transition duration-1000 h-full w-full object-cover"/>
                    {/* Grade badge */}
                    <span className="absolute top-3 left-3 z-20 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                      {course[`grade_${language}`]}
                    </span>
                  </div>

                  <div className="p-2 text-start">
                    {/* Subject tag */}
                    <span className={`text-xs font-semibold uppercase tracking-wider ${dm ? 'text-blue-400' : 'text-blue-600'}`}>
                      {course[`subject_${language}`]}
                    </span>

                    {/* Title */}
                    <h4 className={`font-bold text-lg mt-1 mb-2 group-hover:text-[#006dca] transition-colors duration-300 line-clamp-2 min-h-[3rem] ${heading}`}>
                      {course[`title_${language}`]}
                    </h4>

                    {/* Description */}
                    <p className={`text-sm mb-4 line-clamp-2 leading-relaxed ${dm ? 'text-slate-400' : 'text-gray-500'}`}>
                      {course[`desc_${language}`]}
                    </p>

                    <div className={`flex flex-wrap gap-x-4 gap-y-1 text-xs mb-4 ${dm ? 'text-slate-400' : 'text-gray-500'}`}>
                      <span className="flex items-center gap-1 group-hover:text-blue-600 transition-colors">
                        <i className="bi bi-camera-video"></i>
                        {course.lessons} {t("course.lessons")}
                      </span>
                      <span className="flex items-center gap-1">
                        <i className="bi bi-clock"></i>
                        {course[`duration_${language}`]}
                      </span>
                      <span className={`flex items-center gap-1 px-2 py-0.5 rounded-lg ${dm ? 'bg-slate-700' : 'bg-gray-50'}`}>
                        <i className="bi bi-bar-chart"></i>
                        {course[`level_${language}`]}
                      </span>
                    </div>

                    <div className={`flex justify-between items-center mb-6 pt-4 border-t ${dm ? 'border-slate-700' : 'border-gray-50'}`}>
                      <div className="flex items-center gap-1 text-yellow-500 font-bold">
                        <i className="bi bi-star-fill"></i>
                        <span>{course.rating}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-medium ${dm ? 'text-slate-400' : 'text-gray-400'}`}>{course[`instructor_${language}`]}</span>
                        <img src={course.InstructorImage} alt="instructor" className="rounded-full h-8 w-8 object-cover border-2 border-white shadow-sm"/>
                      </div>
                    </div>

                    <div className="w-full block">
                      <div className={`w-full py-3.5 rounded-xl font-bold transition-all duration-300 shadow-sm uppercase tracking-wider text-xs flex items-center justify-center gap-2 border ${dm ? 'bg-slate-800 text-blue-400 border-slate-700 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600' : 'bg-[#f3f9ff] text-[#076dcd] border-blue-50 group-hover:bg-[#076dca] group-hover:text-white group-hover:border-[#076dca]'}`}>
                        {language === 'en' ? 'View Details' : 'عرض التفاصيل'}
                        <i className={`bi bi-arrow-up-right ${language === "ar" ? "pe-1" : "ps-1"}`}></i>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <p className={`col-span-full text-center italic py-20 rounded-3xl shadow-inner border-2 border-dashed ${dm ? 'text-slate-500 bg-slate-800 border-slate-700' : 'text-gray-400 bg-white border-gray-100'}`}>
              {language === "en" ? "No courses available in this category" : "لا توجد دورات متاحة في هذا القسم حالياً"}
            </p>
          )}
        </div>
      </div>

      {/* ===== WHY CHOOSE US ===== */}
      <div className={`why-choose-us flex lg:flex-row flex-col justify-between items-center gap-16 px-[2%] lg:px-[12%] sm:px-[8%] py-[90px] lg:py-[150px] relative transition-colors duration-300 ${sectionBg}`}>
        <div className="why-choose-us-image w-full lg:w-1/2 h-[550px] overflow-hidden group rounded-3xl shadow-2xl relative">
          <div className="absolute inset-0 bg-orange-600/5 z-10 pointer-events-none"></div>
          <img src={whychoose} alt="why choose us" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"/>
        </div>

        <div className="flex flex-col lg:w-1/2 w-full text-start">
          <span className="text-[#076dcb] font-semibold sora-font pb-2 flex items-center gap-2">
            <i className="bi bi-book"></i>
            {t("whyChoose.subtitle")}
          </span>
          <h2 className={`${heading} text-3xl md:text-5xl md:leading-tight sora-font font-bold mb-6`}>
            {t("whyChoose.title")}
          </h2>
          <p className={`${subtext} pb-8 text-lg leading-relaxed`}>
            {t("whyChoose.description")}
          </p>

          <ul className="flex flex-col gap-6 pb-10">
            {[
              { text: t("whyChoose.item1"), bg: dm ? "bg-slate-800 border-slate-700" : "bg-[#f3f9ff] border-blue-50", iconColor: "text-blue-600" },
              { text: t("whyChoose.item2"), bg: dm ? "bg-[#2a1f1a] border-orange-900/30" : "bg-[#fdf6f3] border-orange-50", iconColor: "text-orange-500" },
              { text: t("whyChoose.item3"), bg: dm ? "bg-slate-800 border-slate-700" : "bg-[#f3f9ff] border-blue-50", iconColor: "text-blue-600" },
            ].map((item, i) => (
              <li key={i} className={`flex items-center gap-4 text-base font-semibold p-4 rounded-2xl border ${heading} ${item.bg}`}>
                <BsCheckAll className={`text-3xl ${item.iconColor} ${iconWhiteBg} rounded-full p-1 shadow-sm`} />
                {item.text}
              </li>
            ))}
          </ul>

          <div className="pt-4">
            <Link to="/about">
              <button className="bg-[#076dcd] hover:bg-black text-white px-8 py-4 rounded-full font-bold text-sm transition-all duration-300 shadow-xl flex items-center gap-2">
                {t("about.readMore")}
                <i className={`bi bi-arrow-up-right ${language === "ar" ? "pe-1" : "ps-1"}`}></i>
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* ===== ARTICLES ===== */}
      <div className={`articles px-[2%] lg:px-[12%] sm:px-[8%] py-[90px] lg:py-[150px] relative flex flex-col gap-16 overflow-hidden transition-colors duration-300 ${altSectionBg}`}>
        <div className="articles-content flex flex-col lg:w-2/3 w-full mx-auto text-center relative z-[2]">
          <span className="text-[#076dcb] font-bold tracking-widest uppercase text-sm mb-3 block">
            {t("articles.subtitle")}
          </span>
          <h2 className={`${heading} text-3xl md:text-5xl font-bold leading-tight sora-font mb-6`}>
            {t("articles.title")}
          </h2>
          <p className={`${subtext} text-lg leading-relaxed max-w-2xl mx-auto`}>
            {t("articles.description")}
          </p>
        </div>

        <div className="articles-wrapper grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-[2]">
          {[
            { img: article1, badge: t("articles.studentLife"), badgeColor: "bg-[#f37638]", title: language === 'en' ? "The Importance of Diversity in Higher Education" : "أهمية التنوع في التعليم العالي", author: "Pradip", date: "10 July, 25" },
            { img: article2, badge: t("articles.freedom"), badgeColor: "bg-[#16a34a]", title: language === 'en' ? "Digital Transformation in Modern Classrooms" : "التحول الرقمي في الفصول الدراسية الحديثة", author: "Megha", date: "12 July, 25" },
            { img: article3, badge: t("articles.online"), badgeColor: "bg-[#17bbe4]", title: language === 'en' ? "Effective Study Habits for Lifelong Success" : "عادات الدراسة الفعالة لنجاح مدى الحياة", author: "Mihir", date: "18 July, 25" },
          ].map((article, i) => (
            <div key={i} className={`articles-item p-4 rounded-3xl group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border ${cardBg}`}>
              <div className="h-[250px] rounded-2xl overflow-hidden relative mb-6">
                <img src={article.img} alt="article" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-4 left-4">
                  <span className={`${article.badgeColor} text-white rounded-lg px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-sm`}>
                    {article.badge}
                  </span>
                </div>
              </div>
              <div className="px-2">
                <h4 className={`${heading} font-bold text-xl mb-4 group-hover:text-[#006dca] transition-colors line-clamp-2`}>
                  {article.title}
                </h4>
                <div className={`flex flex-wrap gap-4 text-sm mb-6 ${dm ? 'text-slate-400' : 'text-gray-500'}`}>
                  <span className="flex items-center gap-1"><FontAwesomeIcon icon={faUserCircle} /> {article.author}</span>
                  <span className="flex items-center gap-1"><FontAwesomeIcon icon={faCalendar} /> {article.date}</span>
                </div>
                <div className={`pt-6 border-t flex justify-between items-center ${dm ? 'border-slate-700' : 'border-gray-50'}`}>
                  <Link to="/blog" className="text-[#076dcd] font-bold text-sm flex items-center gap-2 hover:text-black transition-colors">
                    {t("articles.readMore")} <i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <img src={element1} alt="shape" className="absolute left-[-2%] top-[20%] opacity-5 hidden lg:block"/>
        <img src={element3} alt="shape" className="absolute right-[-2%] bottom-[10%] opacity-5 hidden lg:block"/>
      </div>
    </div>
  );
};

export default Index;
