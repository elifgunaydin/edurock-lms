"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Backend'den gelen GÜNCEL verilere tam uyumlu arayüz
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
  recent_courses: {
    id: number;
    title: string;
    enrolled_students?: number;
    rating?: number | string;
  }[];
}

export default function StudentDashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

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

  const getImageUrl = (url?: string | null) => {
    if (!url) return "/assets/images/teacher/teacher__2.png"; 
    if (url.startsWith("http")) return url;
    return `${API_BASE_URL}${url}`;
  };

  const renderStars = (ratingVal?: number | string) => {
    const num = Math.round(Number(ratingVal) || 0);
    return (
      <div className="text-primaryColor inline-block">
        {[1, 2, 3, 4, 5].map(star => (
          <i key={star} className={star <= num ? "icofont-star" : "icofont-star text-lightGrey6"}></i>
        ))}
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

  // JSON verisine göre my_courses yerine recent_courses kullanıyoruz
  const coursesList = data.recent_courses || [];

  return (
    <main className="bg-transparent">
      {/* Blue Banner Section */}
      <section>
        <div className="container-fluid-2">
          <div className="bg-skycolor p-5 md:p-10 rounded-5 flex justify-center md:justify-between items-center flex-wrap gap-2 mt-5">
            <div className="flex items-center flex-wrap justify-center sm:justify-start">
              <div className="mr-5">
                <img
                  src={getImageUrl(data.user_info.profile_image)}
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
                Explore Courses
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
            
            {/* Sidebar */}
            <div className="lg:col-start-1 lg:col-span-3">
              <div className="p-30px pt-5 lg:p-5 2xl:p-30px 2xl:pt-5 rounded-lg2 shadow-accordion dark:shadow-accordion-dark bg-whiteColor dark:bg-whiteColor-dark">
                <h5 className="text-sm leading-1 font-semibold uppercase text-contentColor dark:text-contentColor-dark bg-lightGrey5 dark:bg-whiteColor-dark p-10px pb-7px mt-5 mb-10px">
                  WELCOME, {data.user_info.username}
                </h5>
                <ul>
                  {[
                    { name: "Dashboard", icon: "home", link: "/student-dashboard", active: true },
                    { name: "My Profile", icon: "user", link: "/student-profile" },
                    { name: "Message", icon: "envelope", link: "/student-message", count: data.unread_messages },
                    { name: "Enrolled Courses", icon: "book-alt", link: "/student-enrolled-courses" },
                    { name: "Wishlist", icon: "heart", link: "/student-wishlist" },
                    { name: "Reviews", icon: "star", link: "/student-reviews" },
                    { name: "My Quiz Attempts", icon: "question-circle", link: "/student-my-quiz-attempts" },
                    { name: "Assignments", icon: "file-document", link: "/student-assignments" },
                    { name: "Settings", icon: "settings", link: "/student-settings" },
                  ].map((item, idx) => (
                    <li key={idx} className="py-10px border-b border-borderColor dark:border-borderColor-dark flex justify-between items-center">
                      <Link href={item.link} className={`${item.active ? 'text-primaryColor' : 'text-contentColor dark:text-contentColor-dark'} hover:text-primaryColor leading-1.8 flex gap-3 text-nowrap items-center`}>
                        <i className={`icofont-${item.icon} text-xl`}></i> {item.name}
                      </Link>
                      {item.count ? <span className="text-size-10 font-medium text-whiteColor px-9px bg-primaryColor leading-14px rounded-2xl">{item.count}</span> : null}
                    </li>
                  ))}
                  <li className="py-10px">
                    <button onClick={() => { localStorage.clear(); router.push("/login"); }} className="text-contentColor dark:text-contentColor-dark hover:text-red-500 leading-1.8 flex gap-3 text-nowrap items-center w-full">
                      <i className="icofont-logout text-xl"></i> Logout
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            {/* Dashboard Content Area */}
            <div className="lg:col-start-4 lg:col-span-9">
              {/* Summary Cards */}
              <div className="p-10px md:px-10 md:py-50px mb-30px bg-whiteColor dark:bg-whiteColor-dark shadow-accordion dark:shadow-accordion-dark rounded-5">
                <div className="mb-6 pb-5 border-b-2 border-borderColor dark:border-borderColor-dark">
                  <h2 className="text-2xl font-bold text-blackColor dark:text-blackColor-dark">Summary</h2>
                </div>

                <div className="counter grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-x-30px gap-y-5 pb-5">
                  {[
                    { label: "Enrolled Courses", val: data.stats.enrolled_courses, img: "1" },
                    { label: "Active Courses", val: data.stats.active_courses, img: "2" },
                    { label: "Complete Courses", val: data.stats.completed_courses, img: "3" },
                  ].map((stat, idx) => (
                    <div key={idx} className="p-5 md:px-10 md:py-50px bg-lightGrey5 dark:bg-whiteColor-dark rounded-lg2 shadow-accordion-dark flex gap-4 items-center">
                       <img src={`/assets/images/counter/counter__${stat.img}.png`} alt="icon" />
                       <div>
                         <p className="text-size-34 leading-[1.1] text-blackColor font-bold font-hind dark:text-blackColor-dark">{stat.val || 0}+</p>
                         <p className="text-blackColor font-medium leading-[18px] dark:text-blackColor-dark">{stat.label}</p>
                       </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Feedbacks Table */}
              <div className="p-10px md:px-10 md:py-50px mb-30px bg-whiteColor dark:bg-whiteColor-dark shadow-accordion dark:shadow-accordion-dark rounded-5 max-h-[550px] overflow-auto">
                <div className="mb-6 pb-5 border-b-2 border-borderColor dark:border-borderColor-dark flex items-center justify-between gap-2 flex-wrap">
                  <h2 className="text-2xl font-bold text-blackColor dark:text-blackColor-dark">Feedbacks</h2>
                  <Link href="/course-list" className="text-contentColor dark:text-contentColor-dark hover:text-primaryColor dark:hover:text-primaryColor leading-1.8">See More...</Link>
                </div>
                
                <div className="overflow-auto">
                  <table className="w-full text-left text-nowrap">
                    <thead className="text-sm md:text-base text-blackColor dark:text-blackColor-dark bg-lightGrey5 dark:bg-whiteColor-dark leading-1.8 md:leading-1.8">
                      <tr>
                        <th className="px-5px py-10px md:px-5 font-bold">Course Name</th>
                        <th className="px-5px py-10px md:px-5 font-bold">Enrolled</th>
                        <th className="px-5px py-10px md:px-5 font-bold">Rating</th>
                      </tr>
                    </thead>
                    <tbody className="text-size-13 md:text-base text-contentColor dark:text-contentColor-dark font-normal">
                      {coursesList.length > 0 ? (
                        coursesList.map((course, idx) => (
                          <tr key={idx} className={`leading-1.8 md:leading-1.8 ${idx % 2 === 1 ? 'bg-lightGrey5 dark:bg-whiteColor-dark' : 'bg-whiteColor dark:bg-transparent'}`}>
                            <th className="px-5px py-10px md:px-5 font-normal">
                              <p>{course.title}</p>
                            </th>
                            <td className="px-5px py-10px md:px-5">
                              <p>{course.enrolled_students || 0}</p>
                            </td>
                            <td className="px-5px py-10px md:px-5">
                              {renderStars(course.rating)}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={3} className="text-center py-10 text-contentColor">
                            Henüz kayıtlı bir kursunuz bulunmuyor.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </main>
  );
}