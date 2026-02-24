import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import element1 from "../../public/Images/element-01.png";
import element2 from "../../public/Images/element-02.png";
import element3 from "../../public/Images/element-03.png";
import element4 from "../../public/Images/element-04.png";
import element5 from "../../public/Images/element-05.png";

import { Link } from "react-router-dom";
import { faHome } from "@fortawesome/free-solid-svg-icons";

import CoursesData from "../CoursesData.json";
import { useLanguage } from "../context/LanguageContext";

const Course = () => {
  const { language, t, darkMode } = useLanguage();
  const dm = darkMode;

  const categoriesList = CoursesData.Categories[language];

  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [sortBy, setSortBy] = useState("AZ");

  const getCourses = () => {
    let selectedCourses = [];
    const activeCategoryEN = CoursesData.Categories.en[activeCategoryIndex];

    if (activeCategoryEN === "All") {
      selectedCourses = Object.values(CoursesData.Courses).flat();
    } else {
      selectedCourses = CoursesData.Courses[activeCategoryEN] || [];
    }

    switch (sortBy) {
      case "ZA":
        return [...selectedCourses].sort((a, b) => b[`title_${language}`].localeCompare(a[`title_${language}`]));
      case "RatingHigh":
        return [...selectedCourses].sort((a, b) => b.rating - a.rating);
      case "LessonsHigh":
        return [...selectedCourses].sort((a, b) => b.lessons - a.lessons);
      default: // AZ
        return [...selectedCourses].sort((a, b) => a[`title_${language}`].localeCompare(b[`title_${language}`]));
    }
  };

  const courses = getCourses();
  const totalCourse = Object.values(CoursesData.Courses).flat().length;

  return (
    <div className={`mt-20 transition-colors duration-300 ${dm ? 'bg-[#0f172a]' : ''}`}>

      {/* Section Banner */}
      <div className={`section-banner h-[400px] py-[50px] lg:py-[90px] flex flex-col justify-center items-center relative transition-colors duration-300 ${dm ? 'bg-[#1e293b]' : 'bg-[#f3f9ff]'}`}>
        <h1 className={`chakrapetch-font font-bold text-5xl lg:text-6xl mb-5 ${dm ? 'text-white' : 'text-[#222e48]'}`}>
          {t("nav.courses")}
        </h1>
        <ul className="flex items-center gap-2">
          <li className="cursor-pointer">
            <Link to="/">
              <FontAwesomeIcon icon={faHome} className={`${dm ? 'text-slate-300' : 'text-[#404a60]'} ${language === 'ar' ? 'pl-1' : 'pr-1'}`} />
              <span className={`text-sm xl:text-md ${dm ? 'text-slate-300' : 'text-[#404a60]'}`}>{t("nav.home")}</span>
            </Link>
          </li>
          <span className={dm ? 'text-slate-500' : 'text-gray-400'}>/</span>
          <li className="cursor-pointer">
            <span className="text-sm xl:text-md text-[#f37739]">{t("nav.courses")}</span>
          </li>
        </ul>

        <img src={element1} alt="shape-image" className="element1 shape1 absolute left-30 top-30 object-contain hidden md:block opacity-30"/>
        <img src={element2} alt="shape-image" className="element2 shape2 absolute left-20 top-60 object-contain hidden md:block opacity-30"/>
        <img src={element3} alt="shape-image" className="element3 shape3 absolute right-96 bottom-10 z-2 object-contain hidden lg:block opacity-30"/>
        <img src={element4} alt="shape-image" className="element4 shape4 absolute right-30 bottom-30 z-2 object-contain hidden lg:block opacity-30"/>
        <img src={element5} alt="shape-image" className="element5 shape5 absolute right-30 top-70 w-[20px] h-[20px] hidden sm:flex opacity-20"/>
      </div>

      {/* Courses Section */}
      <div className={`px-[2%] lg:px-[12%] sm:px-[8%] py-[90px] lg:py-[150px] relative transition-colors duration-300 ${dm ? 'bg-[#0f172a]' : 'bg-[#f3f9ff]'}`}>

        {/* Results & Sort */}
        <div className="flex justify-between items-center flex-wrap gap-3 mb-6">
          <p className={`${dm ? 'text-slate-400' : 'text-gray-600'}`}>
            {language === 'en' ? 'Showing ' : 'عرض '}
            <span className="font-semibold text-[#066dca]">{courses.length}</span>
            {language === 'en' ? ' of ' : ' من '}
            <span className="font-semibold text-[#f37739]">{totalCourse}</span>{" "}
            {t("course.results")}
          </p>
          <div className="flex items-center gap-2">
            <label htmlFor="sort" className={`${dm ? 'text-slate-400' : 'text-gray-600'} ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
              {t("course.sortBy")}
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={`px-4 py-2 appearance-none outline-none rounded-full text-sm cursor-pointer border shadow-lg transition-colors ${dm ? 'bg-[#1e293b] text-slate-200 border-slate-600' : 'bg-white text-[#222e48] border-[#ebecef]'}`}
            >
              <option value="AZ">{language === 'en' ? 'A → Z' : 'أ ← ي'}</option>
              <option value="ZA">{language === 'en' ? 'Z → A' : 'ي ← أ'}</option>
              <option value="RatingHigh">{language === 'en' ? 'Top Rated' : 'الأعلى تقييماً'}</option>
              <option value="LessonsHigh">{language === 'en' ? 'Most Lessons' : 'الأكثر دروساً'}</option>
            </select>
          </div>
        </div>

        {/* Category Filter */}
        <div className={`flex flex-wrap gap-3 my-8 p-5 rounded-xl shadow-xl border ${dm ? 'bg-[#1e293b] border-slate-700' : 'bg-white border-gray-100'}`}>
          {categoriesList.map((category, index) => (
            <button
              key={index}
              onClick={() => setActiveCategoryIndex(index)}
              className={`px-4 py-3 rounded-full text-sm font-medium transition cursor-pointer shadow-md ${
                activeCategoryIndex === index
                  ? "bg-blue-600 text-white"
                  : dm
                  ? "bg-slate-700 text-slate-300 hover:bg-blue-900/40"
                  : "bg-[#f3f9ff] text-[#404a60] hover:bg-blue-50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.length > 0 ? (
            courses.map((course) => (
              <Link key={course.id} to={`/course/${course.id}`} className="block h-full group">
                <div className={`rounded-xl group-hover:shadow-xl transition-all duration-300 relative border overflow-hidden flex flex-col h-full ${dm ? 'bg-[#1e293b] border-slate-700' : 'bg-white border-gray-100'}`}>
                  {/* Thumbnail */}
                  <div className={`h-[200px] overflow-hidden relative flex-shrink-0 ${dm ? 'bg-slate-700' : 'bg-gray-200'}`}>
                    <div className={`absolute inset-0 animate-pulse ${dm ? 'bg-slate-700' : 'bg-gray-200'}`}></div>
                    <img
                      src={course.CourseImage}
                      alt={course[`title_${language}`]}
                      loading="lazy"
                      className="relative z-10 group-hover:scale-110 transition duration-500 h-full w-full object-cover"
                      onLoad={(e) => { e.target.previousSibling.style.display = "none"; }}
                    />
                    {/* Grade badge */}
                    <span className="absolute top-3 left-3 z-20 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                      {course[`grade_${language}`]}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 flex flex-col flex-grow">
                    {/* Subject tag */}
                    <span className={`text-xs font-semibold uppercase tracking-wider ${dm ? 'text-blue-400' : 'text-blue-600'}`}>
                      {course[`subject_${language}`]}
                    </span>

                    {/* Title */}
                    <h4 className={`font-bold text-base mt-1 mb-2 group-hover:text-[#006dca] transition-colors duration-300 line-clamp-2 ${dm ? 'text-white' : 'text-[#222e48]'}`}>
                      {course[`title_${language}`]}
                    </h4>

                    {/* Description */}
                    <p className={`text-sm mb-3 line-clamp-2 leading-relaxed flex-grow ${dm ? 'text-slate-400' : 'text-gray-500'}`}>
                      {course[`desc_${language}`]}
                    </p>

                    {/* Meta row */}
                    <div className={`flex flex-wrap gap-x-4 gap-y-1 text-xs mb-3 ${dm ? 'text-slate-400' : 'text-gray-500'}`}>
                      <span className="flex items-center gap-1">
                        <i className={`bi bi-camera-video ${language === 'ar' ? 'ps-1' : 'pe-1'}`}></i>
                        {course.lessons} {t("course.lessons")}
                      </span>
                      <span className="flex items-center gap-1">
                        <i className={`bi bi-clock ${language === 'ar' ? 'ps-1' : 'pe-1'}`}></i>
                        {course[`duration_${language}`]}
                      </span>
                      <span className="flex items-center gap-1">
                        <i className={`bi bi-bar-chart ${language === 'ar' ? 'ps-1' : 'pe-1'}`}></i>
                        {course[`level_${language}`]}
                      </span>
                    </div>

                    {/* Rating & Instructor */}
                    <div className={`flex justify-between items-center text-xs mb-4 ${dm ? 'text-slate-400' : 'text-gray-500'}`}>
                      <span className="flex items-center gap-1">
                        <i className="bi bi-star-fill text-yellow-400"></i>
                        <span className="font-semibold text-yellow-500">{course.rating}</span>
                        <span>({course.reviews})</span>
                      </span>
                      <div className="flex items-center gap-1">
                        <img
                          src={course.InstructorImage}
                          alt={course[`instructor_${language}`]}
                          className="rounded-full h-6 w-6 object-cover"
                        />
                        <span className="truncate max-w-[120px]">{course[`instructor_${language}`]}</span>
                      </div>
                    </div>

                    {/* View Details Button (Visual Only) */}
                    <div className={`border-t pt-4 ${dm ? 'border-slate-700' : 'border-gray-100'}`}>
                      <div className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300 shadow-sm group-hover:bg-blue-600 group-hover:text-white ${dm ? 'bg-slate-800 text-blue-400 border border-slate-700' : 'bg-[#f3f9ff] text-[#076dcd] border border-blue-50'}`}>
                        {language === 'en' ? 'View Details' : 'عرض التفاصيل'}
                        <i className={`bi bi-arrow-up-right ${language === 'ar' ? 'pe-1' : 'ps-1'}`}></i>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <p className={`col-span-full text-center py-12 ${dm ? 'text-slate-500' : 'text-gray-600'}`}>
              {language === 'en' ? 'No courses available' : 'لا توجد دورات متاحة'}
            </p>
          )}
        </div>

        <img src={element1} alt="shape-image" className="element1 absolute left-30 top-30 object-contain hidden lg:block opacity-10"/>
        <img src={element2} alt="shape-image" className="element2 absolute left-20 top-60 object-contain hidden lg:block opacity-10"/>
        <img src={element3} alt="shape-image" className="element3 absolute right-96 bottom-10 z-2 object-contain hidden lg:block opacity-10"/>
        <img src={element4} alt="shape-image" className="element4 absolute right-40 bottom-50 z-2 object-contain hidden lg:block opacity-10"/>
      </div>
    </div>
  );
};

export default Course;
