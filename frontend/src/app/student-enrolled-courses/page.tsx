"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Swagger ve backend ekran görüntülerinden alınan güncel Course tipi
interface Course {
  id: number;
  title: string;
  thumbnail: string | null;
  category: string;
  lesson_count: number;
  duration: string;
  instructor_name: string;
  instructor_image: string | null;
  enrolled_students: number;
  rating: string | number;
  progress: number;
}

interface DashboardData {
  user_info: {
    id: number;
    username: string;
    first_name: string;
    last_name: string;
    email: string;
    profile_image: string | null;
    is_student: boolean;
    is_instructor: boolean;
    is_admin: boolean;
  };
  unread_messages: number;
  dashboard_type: string;
  stats: {
    enrolled_courses: number;
    active_courses: number;
    completed_courses: number;
    total_certificates: number;
  };
  recent_courses: Course[]; // Güncel json çıktısında array'in adı recent_courses
}

export default function StudentEnrolledCoursesPage() {
  const router = useRouter();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  // Sekmeler arası geçiş için durum (Tab State): "enrolled" | "active" | "completed"
  const [activeTab, setActiveTab] = useState("enrolled");

  useEffect(() => {
    const fetchDashboardData = async () => {
      const token = localStorage.getItem("token");
      
      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const response = await fetch(`${API_BASE_URL}/api/v1/accounts/dashboard/`, {
          headers: {
            "Authorization": `Token ${token}`,
            "Content-Type": "application/json"
          }
        });

        if (response.ok) {
          const dashboardData = await response.json();
          setData(dashboardData);
        } else if (response.status === 401 || response.status === 403) {
          localStorage.removeItem("token");
          router.push("/login");
        } else {
          setErrorMsg(`API Hatası: Sunucu ${response.status} kodu döndürdü.`);
        }
      } catch (error: any) {
        setErrorMsg(`Bağlantı Hatası: Backend'e ulaşılamadı.`);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [router]);

  const getImageUrl = (url?: string | null, fallbackType: "avatar" | "course" = "avatar") => {
    if (!url) return fallbackType === "avatar" ? "/assets/images/teacher/teacher__2.png" : "/assets/images/grid/grid_1.png"; 
    // Backend tam yol gönderiyorsa direkt kullan
    if (url.startsWith("http")) return url;
    // Eğer relative yol ise domain'i ekle
    return `${API_BASE_URL}${url}`;
  };

  const renderStars = (ratingVal?: number | string) => {
    // Rating 4.5 gibi gelebilir, biz onu tam sayıya yuvarlayarak yıldızları çiziyoruz
    const num = Math.round(Number(ratingVal) || 0);
    return (
      <div className="text-start md:text-end">
        {[1, 2, 3, 4, 5].map(star => (
          <i key={star} className={`text-size-15 ${star <= num ? "icofont-star text-yellow" : "icofont-star text-lightGrey6"}`}></i>
        ))}
        {/* Rating'in numerik halini yanına yazdırıyoruz */}
        <span className="text-xs text-lightGrey6 ml-1">({Number(ratingVal || 0).toFixed(1)})</span>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="w-16 h-16 border-4 border-primaryColor border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div className="flex flex-col h-[60vh] items-center justify-center text-center p-5">
        <i className="icofont-warning text-6xl text-red-500 mb-4"></i>
        <h2 className="text-2xl font-bold mb-2">Sistem Hatası</h2>
        <p className="text-contentColor mb-6">{errorMsg}</p>
        <button onClick={() => window.location.reload()} className="bg-primaryColor text-white px-6 py-2 rounded">Tekrar Dene</button>
      </div>
    );
  }

  if (!data) return null;

  // Kursları aktif sekmeye göre filtreleme
  const allCourses = data.recent_courses || [];
  
  const filteredCourses = allCourses.filter(course => {
    const progress = course.progress || 0;
    if (activeTab === "enrolled") return true; 
    if (activeTab === "active") return progress > 0 && progress < 100;
    if (activeTab === "completed") return progress === 100;
    return true;
  });

  return (
    <main className="bg-transparent">
      {/* Banner Section */}
      <section>
        <div className="container-fluid-2">
          <div className="bg-skycolor p-5 md:p-10 rounded-5 flex justify-center md:justify-between items-center flex-wrap gap-2 mt-5">
            <div className="flex items-center flex-wrap justify-center sm:justify-start">
              <div className="mr-5">
                <img
                  src={getImageUrl(data.user_info.profile_image, "avatar")}
                  alt="Profile"
                  className="w-27 h-27 md:w-22 md:h-22 lg:w-27 lg:h-27 rounded-full p-1 border-2 border-darkdeep7 box-content object-cover bg-white"
                />
              </div>
              <div className="text-whiteColor font-bold text-center sm:text-start">
                <h5 className="text-2xl leading-1.24 mb-5px uppercase">
                  HELLO, {data.user_info.first_name && data.user_info.last_name ? `${data.user_info.first_name} ${data.user_info.last_name}` : data.user_info.username}
                </h5>
                <ul className="flex items-center gap-15px">
                  <li className="text-sm font-normal flex items-center gap-0.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-book-open">
                      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                    </svg>
                    {data.stats.enrolled_courses || 0} Courses Enrolled
                  </li>
                  <li className="text-sm font-normal flex items-center gap-0.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-award">
                      <circle cx="12" cy="8" r="7"></circle>
                      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                    </svg>
                    {data.stats.total_certificates || 0} Certificate
                  </li>
                </ul>
              </div>
            </div>
            <div>
              <Link href="/course-list" className="text-size-15 text-whiteColor bg-secondaryColor px-25px py-10px border border-secondaryColor hover:text-secondaryColor hover:bg-whiteColor rounded group text-nowrap flex gap-1 items-center transition-all duration-300">
                Explore New Courses
                <i className="icofont-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section>
        <div className="container-fluid-2">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-30px pt-30px pb-100px">
            
            {/* Sidebar Navigation */}
            <div className="lg:col-start-1 lg:col-span-3">
              <div className="p-30px pt-5 lg:p-5 2xl:p-30px 2xl:pt-5 rounded-lg2 shadow-accordion dark:shadow-accordion-dark bg-whiteColor dark:bg-whiteColor-dark">
                <h5 className="text-sm leading-1 font-semibold uppercase text-contentColor dark:text-contentColor-dark bg-lightGrey5 dark:bg-whiteColor-dark p-10px pb-7px mt-5 mb-10px rounded">
                  Dashboard Menu
                </h5>
                <ul>
                  {[
                    { name: "Dashboard", icon: "home", link: "/student-dashboard" },
                    { name: "My Profile", icon: "user", link: "/student-profile" },
                    { name: "Message", icon: "envelope", link: "/student-message", count: data.unread_messages },
                    { name: "Enrolled Courses", icon: "book-alt", link: "/student-enrolled-courses", active: true },
                    { name: "Wishlist", icon: "heart", link: "/student-wishlist" },
                    { name: "Reviews", icon: "star", link: "/student-reviews" },
                    { name: "My Quiz Attempts", icon: "question-circle", link: "/student-my-quiz-attempts" },
                    { name: "Assignments", icon: "file-document", link: "/student-assignments" },
                    { name: "Settings", icon: "settings", link: "/student-settings" },
                  ].map((item, idx) => (
                    <li key={idx} className="py-10px border-b border-borderColor dark:border-borderColor-dark flex justify-between items-center">
                      <Link href={item.link} className={`${item.active ? 'text-primaryColor font-medium' : 'text-contentColor dark:text-contentColor-dark'} hover:text-primaryColor leading-1.8 flex gap-3 text-nowrap items-center transition-all`}>
                        <i className={`icofont-${item.icon} text-xl`}></i> {item.name}
                      </Link>
                      {item.count ? <span className="text-size-10 font-medium text-whiteColor px-9px bg-primaryColor leading-14px rounded-2xl">{item.count}</span> : null}
                    </li>
                  ))}
                  <li className="py-10px pt-4">
                    <button onClick={() => { localStorage.clear(); router.push("/login"); }} className="text-contentColor dark:text-contentColor-dark hover:text-red-500 leading-1.8 flex gap-3 text-nowrap items-center w-full transition-all">
                      <i className="icofont-logout text-xl"></i> Logout
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            {/* Courses Area */}
            <div className="lg:col-start-4 lg:col-span-9">
              <div className="p-10px md:px-10 md:py-50px mb-30px bg-whiteColor dark:bg-whiteColor-dark shadow-accordion dark:shadow-accordion-dark rounded-5 min-h-[500px]">
                
                {/* Heading */}
                <div className="mb-6 pb-5 border-b-2 border-borderColor dark:border-borderColor-dark">
                  <h2 className="text-2xl font-bold text-blackColor dark:text-blackColor-dark">
                    Enrolled Courses
                  </h2>
                </div>

                {/* Tabs Controller */}
                <div className="tab">
                  <div className="tab-links flex flex-wrap mb-10px lg:mb-50px rounded gap-10px">
                    <button
                      onClick={() => setActiveTab("enrolled")}
                      className={`relative py-10px px-5 md:py-15px lg:px-10 font-bold uppercase text-sm lg:text-base bg-whiteColor shadow-overview-button dark:bg-whiteColor-dark whitespace-nowrap transition-all duration-300 ${activeTab === "enrolled" ? "text-primaryColor before:w-full" : "text-blackColor dark:text-blackColor-dark hover:text-primaryColor before:w-0 hover:before:w-full"} before:h-0.5 before:absolute before:-bottom-0.5 lg:before:bottom-0 before:left-0 before:bg-primaryColor before:transition-all before:duration-300`}
                    >
                      ENROLLED COURSES
                    </button>
                    <button
                      onClick={() => setActiveTab("active")}
                      className={`relative py-10px px-5 md:py-15px lg:px-10 font-bold uppercase text-sm lg:text-base bg-whiteColor shadow-overview-button dark:bg-whiteColor-dark whitespace-nowrap transition-all duration-300 ${activeTab === "active" ? "text-primaryColor before:w-full" : "text-blackColor dark:text-blackColor-dark hover:text-primaryColor before:w-0 hover:before:w-full"} before:h-0.5 before:absolute before:-bottom-0.5 lg:before:bottom-0 before:left-0 before:bg-primaryColor before:transition-all before:duration-300`}
                    >
                      ACTIVE COURSES
                    </button>
                    <button
                      onClick={() => setActiveTab("completed")}
                      className={`relative py-10px px-5 md:py-15px lg:px-10 font-bold uppercase text-sm lg:text-base bg-whiteColor shadow-overview-button dark:bg-whiteColor-dark whitespace-nowrap transition-all duration-300 ${activeTab === "completed" ? "text-primaryColor before:w-full" : "text-blackColor dark:text-blackColor-dark hover:text-primaryColor before:w-0 hover:before:w-full"} before:h-0.5 before:absolute before:-bottom-0.5 lg:before:bottom-0 before:left-0 before:bg-primaryColor before:transition-all before:duration-300`}
                    >
                      COMPLETED COURSES
                    </button>
                  </div>

                  {/* Tabs Content (Cards Grid) */}
                  <div className="transition-all duration-300">
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-30px">
                      
                      {filteredCourses.length > 0 ? (
                        filteredCourses.map((course, idx) => (
                          <div key={course.id || idx} className="group" data-aos="fade-up">
                            <div className="tab-content-wrapper p-15px bg-whiteColor shadow-brand dark:bg-darkdeep3-dark dark:shadow-brand-dark rounded">
                              
                              {/* Card Image */}
                              <div className="relative mb-4">
                                <Link href={`/course-details/${course.id}`} className="w-full overflow-hidden rounded block">
                                  <img
                                    src={getImageUrl(course.thumbnail, "course")}
                                    alt={course.title}
                                    className="w-full h-[200px] object-cover transition-all duration-300 group-hover:scale-110"
                                  />
                                </Link>
                                <div className="absolute left-0 top-1 flex justify-between w-full items-center px-2">
                                  <div>
                                    <p className="text-xs text-whiteColor px-4 py-[3px] bg-secondaryColor rounded font-semibold">
                                      {course.category}
                                    </p>
                                  </div>
                                  <button className="text-white bg-black bg-opacity-15 rounded hover:bg-primaryColor transition-all">
                                    <i className="icofont-heart-alt text-base py-1 px-2"></i>
                                  </button>
                                </div>
                              </div>

                              {/* Content */}
                              <div>
                                <div className="grid grid-cols-2 mb-15px">
                                  <div className="flex items-center">
                                    <i className="icofont-book-alt pr-5px text-primaryColor text-lg"></i>
                                    <span className="text-sm text-black dark:text-blackColor-dark">{course.lesson_count || 0} Lesson</span>
                                  </div>
                                  <div className="flex items-center">
                                    <i className="icofont-clock-time pr-5px text-primaryColor text-lg"></i>
                                    <span className="text-sm text-black dark:text-blackColor-dark">{course.duration || "0 hr 0 min"}</span>
                                  </div>
                                </div>

                                <Link href={`/course-details/${course.id}`} className="text-lg font-semibold text-blackColor mb-10px font-hind dark:text-blackColor-dark hover:text-primaryColor dark:hover:text-primaryColor line-clamp-2 leading-tight min-h-[50px]">
                                  {course.title}
                                </Link>

                                {/* Enrolled Students Count */}
                                <div className="text-sm text-contentColor dark:text-contentColor-dark mb-4 flex items-center gap-1">
                                  <i className="icofont-users-alt-3"></i>
                                  <span>{course.enrolled_students || 0} Students</span>
                                </div>

                                {/* Author and Rating */}
                                <div className="grid grid-cols-1 md:grid-cols-2 pt-15px border-t border-borderColor dark:border-borderColor-dark">
                                  <div>
                                    <Link href="#" className="text-sm font-bold font-hind flex items-center hover:text-primaryColor dark:text-whiteColor dark:hover:text-primaryColor">
                                      <img
                                        className="w-[30px] h-[30px] rounded-full mr-10px object-cover"
                                        src={getImageUrl(course.instructor_image, "avatar")}
                                        alt={course.instructor_name}
                                      />
                                      <span className="truncate">{course.instructor_name}</span>
                                    </Link>
                                  </div>
                                  {renderStars(course.rating)}
                                </div>

                                {/* Progress Bar */}
                                <div>
                                  <div className="h-25px w-full bg-blue-x-light dark:bg-black rounded-md relative mt-5 mb-15px overflow-hidden border border-borderColor dark:border-borderColor-dark">
                                    <div 
                                      className="text-center bg-primaryColor absolute top-0 left-0 h-full rounded-md leading-25px transition-all duration-500 flex items-center justify-center"
                                      style={{ width: `${course.progress || 0}%` }}
                                    >
                                      {/* Barın içinde sayı görünsün */}
                                      <span className="text-size-10 text-whiteColor px-2 min-w-max whitespace-nowrap drop-shadow-md">
                                        {course.progress || 0}% Complete
                                      </span>
                                    </div>
                                  </div>
                                  
                                  {/* İlerleme 100% ise Sertifika Butonu Çıksın */}
                                  {(course.progress === 100) && (
                                    <div>
                                      <button className="text-size-15 text-whiteColor bg-secondaryColor w-full px-25px py-10px border border-secondaryColor hover:text-secondaryColor hover:bg-whiteColor rounded group text-nowrap text-center transition-all duration-300">
                                        Download Certificate
                                      </button>
                                    </div>
                                  )}
                                </div>

                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="col-span-full py-20 text-center text-contentColor">
                          Bu kategoriye uygun kayıtlı kursunuz bulunmuyor.
                        </div>
                      )}

                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}