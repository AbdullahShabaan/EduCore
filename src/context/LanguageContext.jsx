import React, { createContext, useState, useContext, useEffect } from "react";

const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      courses: "Courses",
      blog: "Blog",
      contact: "Contact",
      signin: "Sign In",
      signup: "Sign Up"
    },
    hero: {
      subtitle: "Your Future, Achieve Success",
      title1: "Find Your",
      title2: "Ideal",
      title3: "Course, Build",
      title4: "Skills",
      description: "We are dedicated to nurturing young minds, empowering them with knowledge, skills, and confidence to excel.",
      getStarted: "Get Started Today",
      findCourses: "Find Courses"
    },
    about: {
      subtitle: "About EduCore",
      title: "The Place Where You Can Achieve",
      description: "Welcome to EduCore, where learning knows no bounds. Whether you're a student, professional, or lifelong learner, we are here to support your journey.",
      mission: "Our Mission",
      missionDesc: "Driven by a team of dedicated educators, we strive to create a supportive environment.",
      vision: "Our Vision",
      visionDesc: "A professional seeking to upskill, or a lifelong learner, we're here to accompany you.",
      readMore: "Read More",
      ceo: "MD Amdad Islam",
      ceoTitle: "CEO Of Company",
      pageTitle: "About Us",
      buildSkills: "Build Better Growth Skills, Faster, Ignite your Learning Journey.",
      exploreSkills: "Explore New Skills, Deepen existing passions, and get lost in creativity.",
      latestSkills: "Learn the Latest Skills",
      latestSkillsDesc: "Quality education shouldn't break the bank. We offer competitive pricing.",
      careerReady: "Get Ready for a Career",
      careerReadyDesc: "Engage in dynamic and interactive learning experiences designed for you.",
      certificate: "Earn a Certificate",
      certificateDesc: "Join a vibrant and supportive learning community and get certified.",
      stats: {
        courses: "50,000 online courses",
        coursesDesc: "Enjoy a variety of fresh topics",
        experts: "100+ Industry Experts",
        expertsDesc: "Find the right instructor for you",
        access: "Lifetime Access",
        accessDesc: "Learn on your own schedule",
        cert: "Get Certificate",
        certDesc: "When course is completed"
      }
    },
    features: {
      title: "Explore 5,000+ Free Online Courses For Students",
      description: "Welcome to our diverse and dynamic course catalog. We're dedicated to providing you with access to high-quality education.",
      lang: "Language Learning",
      langDesc: "Courses teaching languages such as English, Spanish, Arabic etc.",
      creative: "Creative Arts & Design",
      creativeDesc: "Courses on graphic design, digital art, photography, video, audio etc.",
      health: "Health & Fitness",
      healthDesc: "Courses On nutrition, fitness, training, yoga, meditation etc."
    },
    achievements: {
      trained: "Successfully Trained",
      completed: "Courses Completed",
      satisfaction: "Satisfaction Rate",
      community: "Students Community"
    },
    whyChoose: {
      subtitle: "Why Choose Us",
      title: "Our Commitment to Excellence, Learn, Grow & Success.",
      description: "We are passionate about transforming lives through education. Founded with a vision to make learning accessible to all.",
      item1: "9/10 Average Satisfaction Rate",
      item2: "96% Completion Rate",
      item3: "Friendly Environment & Expert Teachers",
      academic: "Academic Excellence",
      academicDesc: "Through our curated courses and interactive content.",
      innovative: "Innovative Learning",
      innovativeDesc: "Immerse yourself in an innovative learning environment.",
      sustainability: "Sustainability Initiative",
      sustainabilityDesc: "Be part of a university that cares about the planet."
    },
    articles: {
      subtitle: "Articles",
      title: "Recent Articles",
      description: "Stay updated with the latest trends in education and career development from our expert bloggers.",
      studentLife: "Student Life",
      freedom: "Freedom",
      online: "Online",
      readMore: "Read More"
    },
    testimonials: {
      subtitle: "Testimonials from Happy Learners",
      title: "What Our Students Say",
      description: "Our students' success stories speak volumes. Here are just a few testimonials.",
      johnd: {
        text: "I've taken several courses through EduCore, and each one has exceeded my expectations. I've gained valuable skills that have helped me advance in my career.",
        role: "Graphic Designer"
      },
      sarahl: {
        text: "I was initially skeptical about online learning, but EduCore changed my perspective completely. The flexibility is invaluable.",
        role: "UI/UX Designer"
      },
      alena: {
        text: "The courses are well-designed, and the support is amazing. I highly recommend it to anyone looking to upskill.",
        role: "Front End Developer"
      }
    },
    blog: {
      pageTitle: "Our Blog",
      admin: "By Admin",
      views: "Views",
      comments: "Comments",
      readMore: "Read More"
    },
    auth: {
      welcomeBack: "Welcome Back",
      signInDesc: "Sign in to your account and join us",
      emailLabel: "Enter Email ID",
      emailPlaceholder: "Enter your email...",
      passwordLabel: "Enter Your Password",
      passwordPlaceholder: "Enter your password...",
      forgetPassword: "Forget Password?",
      noAccount: "Don't have an account?",
      createAccount: "Create an Account",
      signUpDesc: "Fill in your details to join us",
      fullNameLabel: "Full Name",
      fullNamePlaceholder: "Enter your name...",
      confirmPasswordLabel: "Confirm Password",
      confirmPasswordPlaceholder: "Re-enter your password...",
      alreadyHaveAccount: "Already have an account?"
    },
    footer: {
      getCert: "Get Certificate",
      certSubtitle: "Get Quality Skills Certificate from EduCore",
      getStarted: "Get Started Now",
      brandingDesc: "EduCore exceeded all my expectations! The instructors were not only experts.",
      navigation: "Navigation",
      category: "Categories",
      contactUs: "Contact Us",
      subscribe: "Subscribe Here",
      subscribeDesc: "Enter your email address to register to our newsletter.",
      emailPlaceholder: "Email",
      copyright: "All Rights Reserved",
      developedBy: "Developed By"
    },
    contact: {
      pageTitle: "Contact Us",
      subtitle: "Get In Touch",
      title: "Let us help you",
      description: "Our platform is built on principles of innovation, quality, and inclusivity.",
      office: "Main Office",
      address: "2972 Westheimer Rd. Santa Ana, Cairo, Egypt",
      findLocation: "Find Location",
      email: "Email Address",
      phone: "Phone Number",
      haveQuestions: "Have questions? Don't hesitate to contact us",
      form: {
        title: "Get In Touch",
        name: "Your Name",
        email: "Your Email",
        message: "Your Message",
        send: "Send Message",
        success: "Thank you! Your message has been sent successfully."
      }
    },
    course: {
      lessons: "Lessons",
      level: "Level",
      price: "Price",
      enroll: "Enroll Now",
      results: "Results",
      sortBy: "Sort By",
      newest: "Newest",
      oldest: "Oldest",
      lowToHigh: "Price : Low to High",
      highToLow: "Price : High to Low",
      all: "All",
      takeQuiz: "Take Quiz",
      lessonQuiz: "Lesson Quiz",
      score: "You scored",
      completed: "Quiz Completed!",
      retake: "Retake Quiz",
      submit: "Submit Results",
      aboutLesson: "About this lesson",
      selectLesson: "Select a lesson to begin"
    },
    common: {
      language: "اللغة العربية",
      home: "Home",
      darkMode: "Dark Mode",
      lightMode: "Light Mode"
    }
  },
  ar: {
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      courses: "الدورات",
      blog: "المدونة",
      contact: "اتصل بنا",
      signin: "تسجيل الدخول",
      signup: "إنشاء حساب"
    },
    hero: {
      subtitle: "مستقبلك، حقق النجاح",
      title1: "اعثر على دورتك",
      title2: "المثالية",
      title3: "وابنِ",
      title4: "مهاراتك",
      description: "نحن مكرسون لرعاية العقول الشابة، وتمكينهم بالمعرفة والمهارات والثقة للتميز.",
      getStarted: "ابدأ اليوم",
      findCourses: "ابحث عن دورات"
    },
    about: {
      subtitle: "عن EduCore",
      title: "المكان الذي يمكنك فيه الإنجاز",
      description: "مرحبًا بك في EduCore، حيث لا يعرف التعلم حدودًا. سواء كنت طالبًا أو محترفًا أو متعلمًا مدى الحياة، فنحن هنا لدعم رحلتك.",
      mission: "مهمتنا",
      missionDesc: "بقيادة فريق من المعلمين المخصصين والتقنيين والرؤيويين، نسعى جاهدين لخلق بيئة داعمة.",
      vision: "رؤيتنا",
      visionDesc: "سواء كنت محترفًا يسعى لتطوير مهاراته أو متعلمًا مدى الحياة، فنحن هنا لمرافقتك في كل خطوة.",
      readMore: "اقرأ المزيد",
      ceo: "امداد اسلام",
      ceoTitle: "المدير التنفيذي",
      pageTitle: "من نحن",
      buildSkills: "بناء مهارات نمو أفضل، بشكل أسرع، أشعل رحلتك التعليمية.",
      exploreSkills: "استكشف مهارات جديدة، وعمق شغفك الحالي، وانغمس في الإبداع.",
      latestSkills: "تعلم أحدث المهارات",
      latestSkillsDesc: "التعليم عالي الجودة لا يجب أن يكون مكلفاً. نحن نقدم أسعاراً تنافسية.",
      careerReady: "استعد لمستقبلك المهني",
      careerReadyDesc: "انخرط في تجارب تعليمية ديناميكية وتفاعلية صممت من أجلك.",
      certificate: "احصل على شهادة",
      certificateDesc: "انضم إلى مجتمع تعليمي نابض بالحياة وداعم واحصل على شهادتك.",
      stats: {
        courses: "50,000 دورة عبر الإنترنت",
        coursesDesc: "استمتع بمجموعة متنوعة من المواضيع الجديدة",
        experts: "أكثر من 100 خبير",
        expertsDesc: "اعثر على المعلم المناسب لك",
        access: "وصول مدى الحياة",
        accessDesc: "تعلم حسب جدولك الزمني الخاص",
        cert: "احصل على شهادة",
        certDesc: "عند إتمام الدورة بنجاح"
      }
    },
    features: {
      title: "استكشف أكثر من 5000 دورة مجانية عبر الإنترنت",
      description: "مرحبًا بكم في كتالوج دوراتنا المتنوع والديناميكي. نحن ملتزمون بتزويدك بإمكانية الوصول إلى تعليم عالي الجودة.",
      lang: "تعلم اللغات",
      langDesc: "دورات لتعليم اللغات مثل الإنجليزية والإسبانية والعربية وغيرها.",
      creative: "الفنون الإبداعية والتصميم",
      creativeDesc: "دورات في التصميم الجرافيكي، الفن الرقمي، التصوير الفوتوغرافي، الفيديو، الصوت وغيرها.",
      health: "الصحة واللياقة البدنية",
      healthDesc: "دورات في التغذية، اللياقة البدنية، التدريب، اليوجا، التأمل وغيرها."
    },
    achievements: {
      trained: "متدرب ناجح",
      completed: "دورة مكتملة",
      satisfaction: "نسبة الرضا",
      community: "مجتمع الطلاب"
    },
    whyChoose: {
      subtitle: "لماذا تختارنا",
      title: "التزامنا بالتميز والتعلم والنمو والنجاح.",
      description: "نحن شغوفون بتحويل الحياة من خلال التعليم. تأسست برؤية لجعل التعلم متاحًا للجميع.",
      item1: "9/10 متوسط معدل الرضا",
      item2: "96% نسبة الإكمال",
      item3: "بيئة ودية ومعلمون خبراء",
      academic: "التميز الأكاديمي",
      academicDesc: "من خلال دوراتنا المنسقة ومحتوانا التفاعلي.",
      innovative: "تعلم مبتكر",
      innovativeDesc: "انغمس في بيئة تعليمية مبتكرة وحديثة.",
      sustainability: "مبادرة الاستدامة",
      sustainabilityDesc: "كن جزءاً من جامعة تهتم بكوكب الأرض."
    },
    articles: {
      subtitle: "المقالات",
      title: "أحدث المقالات",
      description: "ابق على اطلاع بأحدث الاتجاهات في التعليم والتطوير المهني من مدونينا الخبراء.",
      studentLife: "حياة الطالب",
      freedom: "حرية",
      online: "عبر الإنترنت",
      readMore: "اقرأ المزيد"
    },
    testimonials: {
      subtitle: "شهادات من متعلمين سعداء",
      title: "ماذا يقول طلابنا",
      description: "قصص نجاح طلابنا تتحدث عن نفسها. إليك بعض الشهادات.",
      johnd: {
        text: "لقد أخذت عدة دورات من خلال EduCore، وقد تجاوزت كل واحدة منها توقعاتي. لقد اكتسبت مهارات قيمة ساعدتني في التقدم في مسيرتي المهنية.",
        role: "مصمم جرافيك"
      },
      sarahl: {
        text: "كنت متشككة في البداية بشأن التعلم عبر الإنترنت، لكن EduCore غيرت نظرتي تماماً. المرونة التي يوفرها لا تقدر بثمن.",
        role: "مصممة واجهة المستخدم"
      },
      alena: {
        text: "الدورات مصممة بشكل جيد، والدعم مذهل. أوصي به بشدة لأي شخص يسعى لتطوير مهاراته.",
        role: "مطورة واجهات أمامية"
      }
    },
    blog: {
      pageTitle: "مدونتنا",
      admin: "بواسطة المسؤول",
      views: "مشاهدة",
      comments: "تعليق",
      readMore: "اقرأ المزيد"
    },
    auth: {
      welcomeBack: "مرحباً بعودتك",
      signInDesc: "سجل الدخول إلى حسابك وانضم إلينا",
      emailLabel: "أدخل البريد الإلكتروني",
      emailPlaceholder: "أدخل بريدك الإلكتروني هنا...",
      passwordLabel: "أدخل كلمة المرور",
      passwordPlaceholder: "أدخل كلمة المرور هنا...",
      forgetPassword: "نسيت كلمة المرور؟",
      noAccount: "ليس لديك حساب؟",
      createAccount: "إنشاء حساب جديد",
      signUpDesc: "أدخل بياناتك للانضمام إلينا",
      fullNameLabel: "الاسم الكامل",
      fullNamePlaceholder: "أدخل اسمك الكامل هنا...",
      confirmPasswordLabel: "تأكيد كلمة المرور",
      confirmPasswordPlaceholder: "أعد إدخال كلمة المرور هنا...",
      alreadyHaveAccount: "لديك حساب بالفعل؟"
    },
    footer: {
      getCert: "احصل على شهادة",
      certSubtitle: "احصل على شهادة مهارات عالية الجودة من EduCore",
      getStarted: "ابدأ الآن",
      brandingDesc: "تجاوزت EduCore كل توقعاتي! كان المحاضرون خبراء حقاً.",
      navigation: "التنقل",
      category: "الأقسام",
      contactUs: "اتصل بنا",
      subscribe: "اشترك هنا",
      subscribeDesc: "أدخل بريدك الإلكتروني للتسجيل في نشرتنا الإخبارية.",
      emailPlaceholder: "البريد الإلكتروني",
      copyright: "جميع الحقوق محفوظة",
      developedBy: "تم التطوير بواسطة"
    },
    contact: {
      pageTitle: "اتصل بنا",
      subtitle: "تواصل معنا",
      title: "دعنا نساعدك",
      description: "منصتنا مبنية على مبادئ الابتكار والجودة والشمولية.",
      office: "المكتب الرئيسي",
      address: "2972 شارع وستهايمر، سانتا آنا، القاهرة، مصر",
      findLocation: "اعثر على الموقع",
      email: "عنوان البريد الإلكتروني",
      phone: "رقم الهاتف",
      haveQuestions: "لديك أسئلة؟ لا تتردد في الاتصال بنا",
      form: {
        title: "تواصل معنا",
        name: "اسمك",
        email: "بريدك الإلكتروني",
        message: "رسالتك",
        send: "إرسال الرسالة",
        success: "شكراً لك! تم إرسال رسالتك بنجاح."
      }
    },
    course: {
      lessons: "دروس",
      level: "المستوى",
      price: "السعر",
      enroll: "سجل الآن",
      results: "نتائج",
      sortBy: "ترتيب حسب",
      newest: "الأحدث",
      oldest: "الأقدم",
      lowToHigh: "السعر : من الأقل للأعلى",
      highToLow: "السعر : من الأعلى للأقل",
      all: "الكل",
      takeQuiz: "ابدأ الاختبار",
      lessonQuiz: "اختبار الدرس",
      score: "درجتك هي",
      completed: "تم إكمال الاختبار!",
      retake: "إعادة الاختبار",
      submit: "إرسال النتائج",
      aboutLesson: "عن هذا الدرس",
      selectLesson: "اختر درساً للبدء"
    },
    common: {
      language: "English",
      home: "الرئيسية",
      darkMode: "الوضع الداكن",
      lightMode: "الوضع الفاتح"
    }
  }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(localStorage.getItem("lang") || "en");
  const [darkMode, setDarkMode] = useState(localStorage.getItem("darkMode") === "true");

  useEffect(() => {
    localStorage.setItem("lang", language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "ar" : "en"));
  };

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const t = (path) => {
    const keys = path.split(".");
    let result = translations[language];
    for (const key of keys) {
      if (!result || result[key] === undefined) return path;
      result = result[key];
    }
    return result;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t, darkMode, toggleDarkMode }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
