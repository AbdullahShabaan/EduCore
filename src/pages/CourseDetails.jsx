import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlayCircle } from "@fortawesome/free-solid-svg-icons";
import CoursesData from "../CoursesData.json";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLanguage } from "../context/LanguageContext";

const CourseDetails = () => {
  const { id } = useParams();
  const { language, t, darkMode } = useLanguage();
  const dm = darkMode;

  const [course, setCourse] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null);
  const [quizStarted, setQuizStarted] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [quizScore, setQuizScore] = useState(null);

  useEffect(() => {
    let foundCourse = null;
    Object.values(CoursesData.Courses).forEach((category) => {
      const c = category.find((item) => item.id === id);
      if (c) foundCourse = c;
    });
    if (foundCourse) {
      setCourse(foundCourse);
      if (foundCourse.lessonList && foundCourse.lessonList.length > 0) {
        setActiveLesson(foundCourse.lessonList[0]);
      }
    }
  }, [id]);

  if (!course) {
    return (
      <div className={`flex flex-col min-h-screen ${dm ? "bg-[#0f172a]" : ""}`}>
        <Navbar />
        <div
          className={`flex-grow flex items-center justify-center ${dm ? "bg-[#1e293b]" : "bg-[#f3f9ff]"}`}
        >
          <div className="text-center">
            <h2
              className={`text-3xl font-bold mb-4 ${dm ? "text-white" : "text-[#222e48]"}`}
            >
              {language === "en"
                ? "Course Not Found"
                : "لم يتم العثور على الدورة"}
            </h2>
            <Link to="/courses" className="text-blue-500 hover:underline">
              {language === "en" ? "Return to Courses" : "العودة إلى الدورات"}
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const handleLessonChange = (lesson) => {
    setActiveLesson(lesson);
    setQuizStarted(false);
    setQuizScore(null);
    setSelectedAnswers({});
  };

  const handleQuizSubmit = (e) => {
    e.preventDefault();
    let score = 0;
    activeLesson.quiz.forEach((q, index) => {
      const correct = q[`correctAnswer_${language}`];
      if (selectedAnswers[index] === correct) score++;
    });
    setQuizScore(score);
  };

  const handleOptionChange = (questionIndex, option) => {
    setSelectedAnswers({ ...selectedAnswers, [questionIndex]: option });
  };

  return (
    <div
      className={`flex flex-col min-h-screen font-sans mt-10 transition-colors duration-300 ${dm ? "bg-[#0f172a]" : ""}`}
    >
      <Navbar />

      <div className={`flex-grow ${dm ? "bg-[#0f172a]" : "bg-[#f3f9ff]"}`}>
        {/* Banner */}
        <div
          className={`py-12 px-[2%] lg:px-[12%] mt-[90px] ${dm ? "bg-[#1e293b]" : "bg-[#222e48]"}`}
        >
          <div className="container mx-auto">
            <div
              className={`flex items-center gap-2 mb-4 text-sm ${dm ? "text-slate-400" : "text-gray-400"}`}
            >
              <Link to="/" className="hover:text-white transition">
                {t("nav.home")}
              </Link>
              <span>/</span>
              <Link to="/courses" className="hover:text-white transition">
                {t("nav.courses")}
              </Link>
              <span>/</span>
              <span className="text-[#f37739] font-bold">
                {course[`title_${language}`]}
              </span>
            </div>
            <h1 className="text-white text-3xl lg:text-4xl font-bold mb-4">
              {course[`title_${language}`]}
            </h1>
            <div className="flex flex-wrap gap-6 text-sm text-white/80">
              <span className="flex items-center gap-2">
                <i className="bi bi-person text-[#f37739]"></i>
                {course[`instructor_${language}`]}
              </span>
              <span className="flex items-center gap-2">
                <i className="bi bi-bar-chart text-[#f37739]"></i>
                {course[`level_${language}`]}
              </span>
              <span className="flex items-center gap-2">
                <i className="bi bi-star-fill text-yellow-400"></i>
                {course.rating} ({course.reviews})
              </span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-[2%] lg:px-[12%] py-10 flex flex-col lg:flex-row gap-8">
          {/* Lesson Sidebar */}
          <div
            className={`lg:w-1/3 order-2 lg:order-1 ${language === "ar" ? "lg:order-2" : ""}`}
          >
            <div
              className={`rounded-2xl shadow-xl overflow-hidden sticky top-24 border ${dm ? "bg-[#1e293b] border-slate-700" : "bg-white border-gray-100"}`}
            >
              <div
                className={`p-6 border-b ${dm ? "border-slate-700 bg-[#1a2744]" : "border-gray-100 bg-[#f8fbff]"}`}
              >
                <h3
                  className={`text-xl font-bold ${dm ? "text-white" : "text-[#222e48]"}`}
                >
                  {language === "en" ? "Course Content" : "محتوى الدورة"}
                </h3>
                <p
                  className={`text-sm mt-1 ${dm ? "text-slate-400" : "text-gray-500"}`}
                >
                  {course.lessons} {t("course.lessons")}{" "}
                  {language === "en" ? "Overall" : "إجمالاً"}
                </p>
              </div>
              <div className="max-h-[600px] overflow-y-auto">
                {course.lessonList && course.lessonList.length > 0 ? (
                  course.lessonList.map((lesson, index) => (
                    <button
                      key={index}
                      onClick={() => handleLessonChange(lesson)}
                      className={`w-full text-start p-5 flex items-start gap-4 transition border-b ${
                        activeLesson?.lessonTitle_en === lesson.lessonTitle_en
                          ? dm
                            ? "bg-blue-900/40 border-s-4 border-s-blue-500 border-slate-700"
                            : "bg-blue-50 border-s-4 border-s-blue-600 border-gray-50"
                          : dm
                            ? "hover:bg-slate-700/50 border-slate-700/50"
                            : "hover:bg-gray-50 border-gray-50"
                      }`}
                    >
                      <div
                        className={`mt-1 flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                          activeLesson?.lessonTitle_en === lesson.lessonTitle_en
                            ? "bg-blue-600 text-white"
                            : dm
                              ? "bg-slate-700 text-slate-400"
                              : "bg-gray-100 text-gray-400"
                        }`}
                      >
                        {index + 1}
                      </div>
                      <div className="flex-grow">
                        <h4
                          className={`font-semibold text-sm ${
                            activeLesson?.lessonTitle_en ===
                            lesson.lessonTitle_en
                              ? "text-blue-500"
                              : dm
                                ? "text-slate-200"
                                : "text-[#222e48]"
                          }`}
                        >
                          {lesson[`lessonTitle_${language}`]}
                        </h4>
                        <div
                          className={`flex items-center gap-3 mt-1 text-xs ${dm ? "text-slate-500" : "text-gray-500"}`}
                        >
                          <span className="flex items-center gap-1">
                            <FontAwesomeIcon icon={faPlayCircle} />{" "}
                            {language === "en" ? "Video" : "فيديو"}
                          </span>
                          {lesson.quiz && (
                            <span className="flex items-center gap-1 font-medium text-orange-500">
                              <i className="bi bi-question-circle"></i>{" "}
                              {language === "en" ? "Quiz" : "اختبار"}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  ))
                ) : (
                  <div
                    className={`p-10 text-center italic ${dm ? "text-slate-500" : "text-gray-400"}`}
                  >
                    {language === "en"
                      ? "No individual lessons available"
                      : "لا توجد دروس متاحة حالياً"}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Main Area */}
          <div
            className={`lg:w-2/3 order-1 lg:order-2 ${language === "ar" ? "lg:order-1" : ""}`}
          >
            {activeLesson ? (
              <div className="space-y-6">
                {/* Video */}
                <div className="bg-black rounded-2xl shadow-2xl overflow-hidden aspect-video relative">
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={activeLesson.videoUrl}
                    title={activeLesson[`lessonTitle_${language}`]}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>

                {/* Lesson Info */}
                <div
                  className={`rounded-2xl p-8 shadow-lg border ${dm ? "bg-[#1e293b] border-slate-700" : "bg-white border-gray-100"}`}
                >
                  <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
                    <h2
                      className={`text-2xl font-bold ${dm ? "text-white" : "text-[#222e48]"}`}
                    >
                      {activeLesson[`lessonTitle_${language}`]}
                    </h2>
                    {activeLesson.quiz && !quizStarted && (
                      <button
                        onClick={() => setQuizStarted(true)}
                        className="bg-[#f37739] hover:bg-[#d8662d] text-white px-6 py-2 rounded-full font-semibold transition shadow-lg flex items-center gap-2"
                      >
                        {t("course.takeQuiz")}{" "}
                        <i className="bi bi-play-fill text-xl"></i>
                      </button>
                    )}
                  </div>

                  {/* Quiz */}
                  {quizStarted && activeLesson.quiz && (
                    <div
                      className={`mt-8 p-6 rounded-xl border ${dm ? "bg-slate-800/50 border-blue-900/50" : "bg-[#f3f9ff] border-blue-100"}`}
                    >
                      <div
                        className={`flex justify-between items-center mb-6 border-b pb-4 ${dm ? "border-slate-700" : "border-blue-100"}`}
                      >
                        <h3
                          className={`text-xl font-bold ${dm ? "text-white" : "text-[#222e48]"}`}
                        >
                          {t("course.lessonQuiz")}
                        </h3>
                        <button
                          onClick={() => setQuizStarted(false)}
                          className={`${dm ? "text-slate-400 hover:text-slate-200" : "text-gray-400 hover:text-gray-600"}`}
                        >
                          <i className="bi bi-x-lg"></i>
                        </button>
                      </div>

                      {quizScore === null ? (
                        <form onSubmit={handleQuizSubmit} className="space-y-8">
                          {activeLesson.quiz.map((q, idx) => (
                            <div key={idx} className="space-y-4 text-start">
                              <p
                                className={`font-semibold text-lg ${dm ? "text-slate-200" : "text-[#222e48]"}`}
                              >
                                {idx + 1}. {q[`question_${language}`]}
                              </p>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {q[`options_${language}`].map(
                                  (option, oIdx) => (
                                    <label
                                      key={oIdx}
                                      className={`relative flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                                        selectedAnswers[idx] === option
                                          ? "border-blue-500 bg-blue-500/10 shadow-md"
                                          : dm
                                            ? "border-slate-600 bg-slate-700/50 hover:border-slate-500"
                                            : "border-white bg-white hover:border-gray-200 shadow-sm"
                                      }`}
                                    >
                                      <input
                                        type="radio"
                                        name={`question-${idx}`}
                                        value={option}
                                        onChange={() =>
                                          handleOptionChange(idx, option)
                                        }
                                        className="sr-only"
                                        required
                                      />
                                      <span
                                        className={`w-5 h-5 rounded-full border-2 ${language === "ar" ? "ml-3" : "mr-3"} flex items-center justify-center ${selectedAnswers[idx] === option ? "border-blue-500 bg-blue-500" : dm ? "border-slate-500" : "border-gray-300"}`}
                                      >
                                        {selectedAnswers[idx] === option && (
                                          <div className="w-2 h-2 bg-white rounded-full"></div>
                                        )}
                                      </span>
                                      <span
                                        className={`font-medium ${dm ? "text-slate-300" : "text-[#404a60]"}`}
                                      >
                                        {option}
                                      </span>
                                    </label>
                                  ),
                                )}
                              </div>
                            </div>
                          ))}
                          <button
                            type="submit"
                            className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl font-bold transition-all shadow-xl hover:translate-y-[-2px]"
                          >
                            {t("course.submit")}
                          </button>
                        </form>
                      ) : (
                        <div className="text-center py-10 animate-fadeIn">
                          <div className="inline-block p-6 rounded-full bg-green-100 text-green-600 mb-6">
                            <i className="bi bi-trophy-fill text-6xl"></i>
                          </div>
                          <h4
                            className={`text-3xl font-bold mb-2 ${dm ? "text-white" : "text-[#222e48]"}`}
                          >
                            {t("course.completed")}
                          </h4>
                          <p
                            className={`text-xl mb-8 ${dm ? "text-slate-400" : "text-gray-600"}`}
                          >
                            {t("course.score")}:{" "}
                            <span className="font-bold text-green-500">
                              {quizScore} / {activeLesson.quiz.length}
                            </span>
                          </p>
                          <button
                            onClick={() => {
                              setQuizScore(null);
                              setSelectedAnswers({});
                            }}
                            className="text-blue-500 font-semibold hover:underline"
                          >
                            {t("course.retake")}
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  <div
                    className={`mt-8 max-w-none text-start ${dm ? "text-slate-400" : "text-[#404a60]"}`}
                  >
                    <h3
                      className={`font-bold text-lg mb-3 ${dm ? "text-slate-200" : "text-[#222e48]"}`}
                    >
                      {t("course.aboutLesson")}
                    </h3>
                    <p>
                      {language === "en"
                        ? `In this lesson, we cover the core concepts of ${activeLesson.lessonTitle_en}. Watch the video carefully and take the quiz to test your understanding.`
                        : `في هذا الدرس، نغطي المفاهيم الأساسية لـ ${activeLesson.lessonTitle_ar}. شاهد الفيديو بعناية وقم بإجراء الاختبار لاختبار فهمك.`}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div
                className={`rounded-2xl p-20 text-center shadow-lg border ${dm ? "bg-[#1e293b] border-slate-700" : "bg-white border-gray-100"}`}
              >
                <div className={`mb-6 ${dm ? "opacity-10" : "opacity-20"}`}>
                  <i className="bi bi-journal-bookmark-fill text-9xl"></i>
                </div>
                <h3
                  className={`text-2xl font-bold ${dm ? "text-white" : "text-[#222e48]"}`}
                >
                  {t("course.selectLesson")}
                </h3>
                <p
                  className={`mt-2 ${dm ? "text-slate-400" : "text-gray-500"}`}
                >
                  {language === "en"
                    ? "Pick a lesson from the sidebar to start your learning journey."
                    : "اختر درساً من القائمة الجانبية لبدء رحلة التعلم الخاصة بك."}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CourseDetails;
