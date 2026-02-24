import React from "react";

import element1 from "../../public/Images/element-01.png";
import element2 from "../../public/Images/element-02.png";
import element3 from "../../public/Images/element-03.png";
import element4 from "../../public/Images/element-04.png";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";
import { faEye, faHome, faMessage, faUserCircle } from "@fortawesome/free-regular-svg-icons";

import blog1 from "../../public/Images/certificate-img2.jpg";
import blog2 from "../../public/Images/academic-course-image-04.jpg";
import blog3 from "../../public/Images/blog-image-07.jpg";
import blog4 from "../../public/Images/articles-03.jpg";
import blog5 from "../../public/Images/certificate-img2.jpg";
import blog6 from "../../public/Images/articles-03.jpg";
import blog7 from "../../public/Images/blog-image-07.jpg";
import blog8 from "../../public/Images/blog-image-07.jpg";
import blog9 from "../../public/Images/articles-03.jpg";
import { useLanguage } from "../context/LanguageContext";

const Blog = () => {
  const { language, t, darkMode } = useLanguage();
  const dm = darkMode;

  const blogs = [
    { img: blog1, title: language === 'en' ? "Navigating the Job Market: Advice for Graduates" : "التنقل في سوق العمل: نصائح للخريجين", views: "1.6K", comments: "26" },
    { img: blog2, title: language === 'en' ? "The Future of AI in Everyday Life" : "مستقبل الذكاء الاصطناعي في الحياة اليومية", views: "2.1K", comments: "35" },
    { img: blog3, title: language === 'en' ? "How to Improve Your Design Skills Quickly" : "كيفية تحسين مهارات التصميم الخاصة بك بسرعة", views: "980", comments: "12" },
    { img: blog4, title: language === 'en' ? "Mastering JavaScript: Tips and Tricks" : "إتقان جافا سكريبت: نصائح وحيل", views: "3.5K", comments: "40" },
    { img: blog5, title: language === 'en' ? "The Rise of Remote Work: Pros and Cons" : "صعود العمل عن بعد: الإيجابيات والسلبيات", views: "1.8K", comments: "28" },
    { img: blog6, title: language === 'en' ? "Building a Career in Data Science" : "بناء مسيرة مهنية في علم البيانات", views: "2.7K", comments: "19" },
    { img: blog7, title: language === 'en' ? "UI/UX Design Trends in 2025" : "اتجاهات تصميم واجهة المستخدم في 2025", views: "1.2K", comments: "14" },
    { img: blog8, title: language === 'en' ? "Why Cybersecurity is More Important Than Ever" : "لماذا يعد الأمن السيبراني أكثر أهمية من أي وقت مضى", views: "2.3K", comments: "22" },
    { img: blog9, title: language === 'en' ? "Top 10 Tools for Web Developers" : "أفضل 10 أدوات لمطوري الويب", views: "4.4K", comments: "50" },
  ];

  return (
    <div className={`mt-[90px] transition-colors duration-300 ${dm ? 'bg-[#0f172a]' : ''}`}>

      {/* Banner */}
      <div className={`section-banner h-[300px] flex flex-col justify-center items-center relative overflow-hidden transition-colors duration-300 ${dm ? 'bg-[#1e293b]' : 'bg-[#f3f9ff]'}`}>
        <h1 className={`chakrapetch-font font-bold text-4xl lg:text-5xl mb-4 relative z-10 ${dm ? 'text-white' : 'text-[#222e48]'}`}>
          {t("blog.pageTitle")}
        </h1>
        <ul className="flex items-center gap-2 relative z-10 font-medium">
          <li className={`hover:text-blue-600 transition-colors ${dm ? 'text-slate-300' : 'text-[#404a60]'}`}>
            <Link to="/" className="flex items-center gap-1">
              <FontAwesomeIcon icon={faHome} />
              <span className="text-sm">{t("nav.home")}</span>
            </Link>
          </li>
          <span className={dm ? 'text-slate-600' : 'text-gray-300'}>/</span>
          <li className="text-[#076dcb] text-sm">{t("nav.blog")}</li>
        </ul>
        <img src={element1} alt="shape" className="absolute left-20 top-10 opacity-20 hidden md:block" />
        <img src={element4} alt="shape" className="absolute right-20 bottom-10 opacity-20 hidden md:block" />
      </div>

      {/* Blog Section */}
      <div className={`px-[2%] lg:px-[12%] sm:px-[8%] py-[90px] relative gap-10 flex flex-col transition-colors duration-300 ${dm ? 'bg-[#0f172a]' : ''}`}>
        <div className="blog-wrapper grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 z-2">
          {blogs.map((blog, index) => (
            <div key={index} className={`blog-item p-5 pb-3 rounded-2xl group shadow-lg hover:shadow-2xl transition-all duration-500 border transform hover:-translate-y-2 ${dm ? 'bg-[#1e293b] border-slate-700' : 'bg-white border-gray-100'}`}>
              <div className="blog-image w-full h-[250px] rounded-xl overflow-hidden relative">
                <img src={blog.img} alt="blog" className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"/>
                <div className="absolute top-4 left-4">
                  <span className="bg-[#076dcb] text-white rounded-lg px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-sm">
                    {t("nav.blog")}
                  </span>
                </div>
              </div>
              <div className="articles-content py-6 text-start">
                <h4 className={`mb-4 sora-font font-bold text-xl group-hover:text-[#006dca] transition-colors duration-500 line-clamp-2 min-h-[3.5rem] ${dm ? 'text-white' : 'text-[#222e48]'}`}>
                  {blog.title}
                </h4>
                <div className={`flex flex-wrap gap-4 text-sm mb-6 ${dm ? 'text-slate-400' : 'text-gray-500'}`}>
                  <div className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faUserCircle} className="text-[#076dcb]" />
                    <span>{t("blog.admin")}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faEye} className="text-[#076dcb]" />
                    <span>{blog.views} {t("blog.views")}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faMessage} className="text-[#076dcb]" />
                    <span>{blog.comments} {t("blog.comments")}</span>
                  </div>
                </div>
                <div className={`border-t pt-6 ${dm ? 'border-slate-700' : 'border-gray-50'}`}>
                  <Link to="/blog" className="w-full inline-block">
                    <button className={`w-full py-4 rounded-xl font-bold hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-sm border uppercase tracking-wider text-xs flex items-center justify-center gap-2 ${dm ? 'bg-slate-700 text-blue-400 border-slate-600' : 'bg-[#f3f9ff] text-[#076dcd] border-blue-100'}`}>
                      {t("blog.readMore")}
                      <i className={`bi bi-arrow-up-right ${language === 'ar' ? 'pe-1' : 'ps-1'}`}></i>
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <img src={element2} alt="shape" className="absolute left-20 top-20 opacity-10 hidden md:block" />
        <img src={element3} alt="shape" className="absolute right-20 bottom-20 opacity-10 hidden md:block" />
      </div>
    </div>
  );
};

export default Blog;
