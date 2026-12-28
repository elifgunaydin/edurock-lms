"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Course {
  id: number;
  title: string;
  enrolled_students?: number;
  rating?: number | string;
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
    total_courses?: number;
    total_students?: number;
    total_earning?: number;
  };
  recent_courses: Course[];
}

export default function InstructorDashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      const token = localStorage.getItem("token");
      const role = localStorage.getItem("userRole");

      if (!token) {
        router.push("/login");
        return;
      }

      if (role !== "instructor" && role !== "admin") {
        router.push("/student-dashboard");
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
      <div className="text-primaryColor inline-block text-lg">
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

  const coursesList = data.recent_courses || [];

  return (
    <main className="bg-transparent">
      <section>
        <div className="container-fluid-2">
          <div className="bg-naveBlue p-5 md:p-10 rounded-5 flex justify-center md:justify-between items-center flex-wrap gap-2 mt-5">
            <div className="flex items-center flex-wrap justify-center sm:justify-start">
              <div className="mr-5">
                <img
                  src={getImageUrl(data.user_info.profile_image)}
                  alt="Profile"
                  className="w-27 h-27 md:w-22 md:h-22 lg:w-27 lg:h-27 rounded-full p-1 border-2 border-darkdeep7 box-content object-cover bg-white"
                />
              </div>
              <div className="text-whiteColor font-bold text-center sm:text-start">
                <h5 className="text-xl leading-1.2 mb-5px font-medium">Hello</h5>
                <h2 className="text-2xl leading-1.24">
                  {data.user_info.first_name && data.user_info.last_name 
                    ? `${data.user_info.first_name} ${data.user_info.last_name}` 
                    : data.user_info.username}
                </h2>
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-yellow text-xl flex justify-center items-center gap-1">
                <i className="icofont-star"></i>
                <i className="icofont-star"></i>
                <i className="icofont-star"></i>
                <i className="icofont-star"></i>
                <i className="icofont-star"></i>
              </div>
              <p className="text-whiteColor font-medium mt-1">5.0 (2 Reviews)</p>
            </div>

            <div>
              <Link href="/create-course" className="text-size-15 text-whiteColor bg-primaryColor px-25px py-10px border border-primaryColor hover:text-primaryColor hover:bg-whiteColor rounded group text-nowrap flex gap-1 items-center transition-all">
                Create a New Course
                {/* Buradaki ok ikonu da icofont'a çevrilebilir veya SVG olarak kalabilir. SVG olarak bıraktım bozulmaması için */}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-arrow-right ml-1">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container-fluid-2">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-30px pt-30px pb-100px">
            
            <div className="lg:col-start-1 lg:col-span-3">
                <div className="p-30px pt-5 lg:p-5 2xl:p-30px 2xl:pt-5 rounded-lg2 shadow-accordion dark:shadow-accordion-dark bg-whiteColor dark:bg-whiteColor-dark">
                    
                    {/* --- WELCOME KATEGORİSİ --- */}
                    <h5 className="text-sm leading-1 font-semibold uppercase text-contentColor dark:text-contentColor-dark bg-lightGrey5 dark:bg-whiteColor-dark p-10px pb-7px mt-5 mb-10px rounded">
                    WELCOME, {data.user_info.username}
                    </h5>
                    <ul>
                    {[
                        { name: "Dashboard", icon: "home", link: "/instructor-dashboard", active: true },
                        { name: "My Profile", icon: "user", link: "/instructor-profile" },
                        { name: "Message", icon: "book-alt", link: "/instructor-message", count: data.unread_messages }, 
                        { name: "Wishlist", icon: "bookmark", link: "/instructor-wishlist" },
                        { name: "Reviews", icon: "star", link: "/instructor-reviews" },
                        { name: "My Quiz Attempts", icon: "question-circle", link: "/instructor-my-quiz-attempts" },
                        { name: "Order History", icon: "bag", link: "/instructor-order-history" },
                    ].map((item, idx) => (
                        <li key={idx} className="py-10px border-b border-borderColor dark:border-borderColor-dark flex justify-between items-center">
                        <Link href={item.link} className={`${item.active ? 'text-primaryColor font-medium' : 'text-contentColor dark:text-contentColor-dark'} hover:text-primaryColor leading-1.8 flex gap-3 text-nowrap items-center transition-all`}>
                            {/* DİKKAT: Burası icofont olarak düzeltildi */}
                            <i className={`icofont-${item.icon} text-xl`}></i> {item.name}
                        </Link>
                        {item.count ? (
                            <span className="text-xs font-semibold text-whiteColor px-2 py-[2px] bg-primaryColor rounded-full">
                            {item.count}
                            </span>
                        ) : null}
                        </li>
                    ))}
                    </ul>

                    {/* --- INSTRUCTOR KATEGORİSİ --- */}
                    <h5 className="text-sm leading-1 font-semibold uppercase text-contentColor dark:text-contentColor-dark bg-lightGrey5 dark:bg-whiteColor-dark p-10px pb-7px mt-8 mb-10px rounded">
                    INSTRUCTOR
                    </h5>
                    <ul>
                    {[
                        { name: "My Course", icon: "monitor", link: "/instructor-course" },
                        { name: "Announcments", icon: "megaphone", link: "/instructor-announcments" },
                        { name: "Quiz Attempt", icon: "ui-message", link: "/instructor-quiz-attempts" },
                        { name: "Assignments", icon: "file-document", link: "/instructor-assignments" }, 
                    ].map((item, idx) => (
                        <li key={idx} className="py-10px border-b border-borderColor dark:border-borderColor-dark flex justify-between items-center">
                        <Link href={item.link} className="text-contentColor dark:text-contentColor-dark hover:text-primaryColor leading-1.8 flex gap-3 text-nowrap items-center transition-all">
                            {/* DİKKAT: Burası icofont olarak düzeltildi */}
                            <i className={`icofont-${item.icon} text-xl`}></i> {item.name}
                        </Link>
                        </li>
                    ))}
                    </ul>

                    {/* --- USER KATEGORİSİ --- */}
                    <h5 className="text-sm leading-1 font-semibold uppercase text-contentColor dark:text-contentColor-dark bg-lightGrey5 dark:bg-whiteColor-dark p-10px pb-7px mt-8 mb-10px rounded">
                    USER
                    </h5>
                    <ul>
                    <li className="py-10px border-b border-borderColor dark:border-borderColor-dark flex justify-between items-center">
                        <Link href="/instructor-settings" className="text-contentColor dark:text-contentColor-dark hover:text-primaryColor leading-1.8 flex gap-3 text-nowrap items-center transition-all">
                        {/* DİKKAT: Burası icofont olarak düzeltildi */}
                        <i className="icofont-settings text-xl"></i> Settings
                        </Link>
                    </li>
                    <li className="py-10px pt-4">
                        <button onClick={() => { localStorage.clear(); router.push("/login"); }} className="text-contentColor dark:text-contentColor-dark hover:text-red-500 leading-1.8 flex gap-3 text-nowrap items-center w-full transition-all">
                        {/* DİKKAT: Burası icofont olarak düzeltildi */}
                        <i className="icofont-logout text-xl"></i> Logout
                        </button>
                    </li>
                    </ul>

                </div>
                </div>

            <div className="lg:col-start-4 lg:col-span-9">
              
              <div className="p-10px md:px-10 md:py-50px mb-30px bg-whiteColor dark:bg-whiteColor-dark shadow-accordion dark:shadow-accordion-dark rounded-5">
                <div className="mb-6 pb-5 border-b-2 border-borderColor dark:border-borderColor-dark">
                  <h2 className="text-2xl font-bold text-blackColor dark:text-blackColor-dark">Dashboard</h2>
                </div>
                
                <div className="counter grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-x-30px gap-y-5 pb-5">
                  {[
                    { label: "Enrolled Courses", val: data.stats.enrolled_courses, img: "1", suffix: "+" },
                    { label: "Active Courses", val: data.stats.active_courses, img: "2", suffix: "+" },
                    { label: "Complete Courses", val: data.stats.completed_courses, img: "3", suffix: "k" },
                    { label: "Total Courses", val: data.stats.total_courses || 0, img: "4", suffix: "+" },
                    { label: "Total Students", val: data.stats.total_students || 0, img: "3", suffix: "k" },
                    { label: "Total Earning", val: data.stats.total_earning || 0, img: "4", suffix: "+", prefix: "$" },
                  ].map((stat, idx) => (
                    <div key={idx} className="p-5 md:px-10 md:py-50px bg-lightGrey5 dark:bg-whiteColor-dark rounded-lg2 shadow-accordion-dark flex gap-4 items-center">
                      <div><img src={`/assets/images/counter/counter__${stat.img}.png`} alt="icon" /></div>
                      <div>
                        <p className="text-size-34 leading-[1.1] text-blackColor font-bold font-hind dark:text-blackColor-dark">
                          {stat.prefix}{stat.val}{stat.suffix}
                        </p>
                        <p className="text-blackColor font-medium dark:text-blackColor-dark mt-1">{stat.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-10px md:px-10 md:py-50px mb-30px bg-whiteColor dark:bg-whiteColor-dark shadow-accordion dark:shadow-accordion-dark rounded-5 max-h-[550px] overflow-auto">
                <div className="mb-6 pb-5 border-b-2 border-borderColor dark:border-borderColor-dark flex items-center justify-between gap-2 flex-wrap">
                  <h2 className="text-2xl font-bold text-blackColor dark:text-blackColor-dark">Total Feedbacks</h2>
                  <Link href="/instructor-reviews" className="text-contentColor dark:text-contentColor-dark hover:text-primaryColor dark:hover:text-primaryColor leading-1.8">See More...</Link>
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
                          <tr key={course.id || idx} className={`${idx % 2 !== 0 ? 'bg-lightGrey5 dark:bg-whiteColor-dark' : 'bg-whiteColor dark:bg-transparent'} border-b border-borderColor dark:border-borderColor-dark`}>
                            <th className="px-5px py-10px md:px-5 font-medium text-blackColor dark:text-whiteColor truncate max-w-[150px]">
                              {course.title}
                            </th>
                            <td className="px-5px py-10px md:px-5">
                              {course.enrolled_students || 0}
                            </td>
                            <td className="px-5px py-10px md:px-5">
                              {renderStars(course.rating)}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={3} className="text-center py-5">No feedbacks yet.</td>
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