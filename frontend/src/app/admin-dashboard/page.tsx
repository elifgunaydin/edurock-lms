"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Chart from "chart.js/auto";
import CountUp from "react-countup";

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
    total_students?: number;
    total_earning?: number;
  };
  recent_courses: Course[];
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const lineChartRef = useRef<HTMLCanvasElement | null>(null);
  const pieChartRef = useRef<HTMLCanvasElement | null>(null);
  const lineChartInstance = useRef<Chart | null>(null);
  const pieChartInstance = useRef<Chart | null>(null);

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
      } catch (error: unknown) {
        setErrorMsg(`Bağlantı Hatası: Backend'e ulaşılamadı.`);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [router]);

  useEffect(() => {
    if (!loading && data) {
      if (lineChartRef.current) {
        if (lineChartInstance.current) lineChartInstance.current.destroy();
        lineChartInstance.current = new Chart(lineChartRef.current, {
          type: "line",
          data: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
            datasets: [{
              label: "Traffic",
              data: [65, 59, 80, 81, 56, 55, 40],
              fill: false,
              borderColor: "#5F2DED",
              tension: 0.4
            }]
          },
          options: { responsive: true, maintainAspectRatio: false }
        });
      }

      if (pieChartRef.current) {
        if (pieChartInstance.current) pieChartInstance.current.destroy();
        pieChartInstance.current = new Chart(pieChartRef.current, {
          type: "doughnut",
          data: {
            labels: ["Direct", "Referral", "Organic"],
            datasets: [{
              data: [300, 50, 100],
              backgroundColor: ["#5F2DED", "#392C7D", "#E2E8F0"],
              hoverOffset: 4
            }]
          },
          options: { responsive: true, maintainAspectRatio: false }
        });
      }
    }
  }, [loading, data]);

  const getImageUrl = (url?: string | null, fallbackType: "avatar" | "course" = "avatar") => {
    if (!url) return fallbackType === "avatar" ? "/assets/images/teacher/teacher__2.png" : "/assets/images/grid/grid_1.png";
    if (url.startsWith("http") || url.startsWith("/")) return url;
    return `${API_BASE_URL}${url}`;
  };

  const renderStars = (ratingVal?: number | string) => {
    const num = Math.round(Number(ratingVal) || 0);
    return (
      <div className="text-primaryColor inline-block">
        {[1, 2, 3, 4, 5].map((star) => (
          <i key={star} className={`icofont-star ${star <= num ? "" : "text-lightGrey6"}`}></i>
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-white dark:bg-whiteColor-dark">
        <div className="w-90px h-90px border-5px border-t-blue border-r-blue border-b-blue-light border-l-blue-light rounded-full animate-spin"></div>
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div className="flex flex-col h-[60vh] items-center justify-center text-center p-5">
        <i className="icofont-warning text-6xl text-red-500 mb-4"></i>
        <h2 className="text-2xl font-bold mb-2">Eyvah! Bir Sorun Var</h2>
        <p className="text-contentColor mb-6">{errorMsg}</p>
        <button onClick={() => window.location.reload()} className="bg-primaryColor text-white px-6 py-2 rounded">Sayfayı Yenile</button>
      </div>
    );
  }

  if (!data) return null;

  const coursesList = data.recent_courses || [];

  return (
    <main className="bg-transparent">
      <section>
        <div className="container-fluid-2">
          <div className="bg-primaryColor p-5 md:p-10 rounded-5 flex justify-center md:justify-between items-center flex-wrap gap-2 mt-5">
            <div className="flex items-center flex-wrap justify-center sm:justify-start">
              <div className="mr-5">
                <img
                  src={getImageUrl(data.user_info?.profile_image, "avatar")}
                  alt="Profile"
                  className="w-27 h-27 md:w-22 md:h-22 lg:w-27 lg:h-27 rounded-full p-1 border-2 border-darkdeep7 box-content object-cover bg-white"
                />
              </div>
              <div className="text-whiteColor font-bold text-center sm:text-start">
                <h5 className="text-xl leading-1.2 mb-5px font-medium">Hello</h5>
                <h2 className="text-2xl leading-1.24">
                  {data.user_info?.first_name && data.user_info?.last_name 
                    ? `${data.user_info.first_name} ${data.user_info.last_name}` 
                    : data.user_info?.username}
                </h2>
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-yellow text-xl flex justify-center items-center gap-1">
                <i className="icofont-star"></i>
                <i className="icofont-star"></i>
                <i className="icofont-star"></i>
                <i className="icofont-star"></i>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-star inline-block">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </div>
              <p className="text-whiteColor font-medium mt-1">5.0 (120 Reviews)</p>
            </div>

            <div>
              <Link href="/create-course" className="text-size-15 text-whiteColor bg-primaryColor px-25px py-10px border border-whiteColor hover:text-primaryColor hover:bg-whiteColor rounded group text-nowrap flex gap-1 items-center transition-all">
                Create a New Course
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
                <h5 className="text-sm leading-1 font-semibold uppercase text-contentColor dark:text-contentColor-dark bg-lightGrey5 dark:bg-whiteColor-dark p-10px pb-7px mt-5 mb-10px rounded">
                  WELCOME, {data.user_info?.username}
                </h5>
                <ul>
                  {[
                    {
                      name: "Dashboard",
                      link: "/admin-dashboard",
                      active: true,
                      icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-home"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                    },
                    {
                      name: "My Profile",
                      link: "/admin-profile",
                      icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-user"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                    },
                    {
                      name: "Message",
                      link: "/admin-message",
                      count: data.unread_messages,
                      icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-book-open"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
                    },
                    {
                      name: "Courses",
                      link: "/admin-course",
                      icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-bookmark"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
                    },
                    {
                      name: "Review",
                      link: "/admin-reviews",
                      icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-star"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    },
                    {
                      name: "Admin Quiz",
                      link: "/admin-quiz-attempts",
                      icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-help-circle"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                    },
                  ].map((item, idx) => (
                    <li key={idx} className="py-10px border-b border-borderColor dark:border-borderColor-dark flex justify-between items-center">
                      <Link href={item.link} className={`${item.active ? 'text-primaryColor font-medium' : 'text-contentColor dark:text-contentColor-dark'} hover:text-primaryColor leading-1.8 flex gap-3 text-nowrap items-center transition-all`}>
                        {item.icon} {item.name}
                      </Link>
                      {item.count ? <span className="text-size-10 font-medium text-whiteColor px-9px bg-primaryColor leading-14px rounded-2xl">{item.count}</span> : null}
                    </li>
                  ))}
                </ul>
                <h5 className="text-sm leading-1 font-semibold uppercase text-contentColor dark:text-contentColor-dark bg-lightGrey5 dark:bg-whiteColor-dark p-10px pb-7px mt-5 mb-10px rounded">
                  USER
                </h5>
                <ul>
                  <li className="py-10px border-b border-borderColor dark:border-borderColor-dark">
                    <Link href="/admin-settings" className="text-contentColor dark:text-contentColor-dark hover:text-primaryColor dark:hover:text-primaryColor leading-1.8 flex gap-3 text-nowrap items-center transition-all">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-settings"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg> Settings
                    </Link>
                  </li>
                  <li className="py-10px pt-4">
                    <button onClick={() => { localStorage.clear(); router.push("/login"); }} className="text-contentColor dark:text-contentColor-dark hover:text-red-500 leading-1.8 flex gap-3 text-nowrap items-center w-full transition-all">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-volume-1"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg> Logout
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
                    { label: "Enrolled Courses", val: data.stats?.enrolled_courses || 0, img: "1", suffix: "+" },
                    { label: "Active Courses", val: data.stats?.active_courses || 0, img: "2", suffix: "+" },
                    { label: "Complete Courses", val: data.stats?.completed_courses || 0, img: "3", suffix: "k" },
                    { label: "Total Courses", val: coursesList.length || 0, img: "4", suffix: "+" },
                    { label: "Total Students", val: data.stats?.total_students || 0, img: "3", suffix: "k" },
                    { label: "Total Earning", val: data.stats?.total_earning || 0, img: "4", prefix: "$", suffix: "k" },
                  ].map((stat, idx) => (
                    <div key={idx} className="p-5 md:px-10 md:py-50px bg-lightGrey5 dark:bg-whiteColor-dark rounded-lg2 shadow-accordion-dark flex gap-4 items-center">
                      <div><img src={`/assets/images/counter/counter__${stat.img}.png`} alt="icon" /></div>
                      <div>
                        <p className="text-size-34 leading-[1.1] text-blackColor font-bold font-hind dark:text-blackColor-dark flex items-center">
                          {stat.prefix}
                          <CountUp end={Number(stat.val) || 0} duration={2.5} separator="," />
                          {stat.suffix}
                        </p>
                        <p className="text-blackColor font-medium leading-[18px] dark:text-blackColor-dark mt-1">{stat.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="py-10 px-5 mb-30px bg-whiteColor dark:bg-whiteColor-dark shadow-accordion dark:shadow-accordion-dark rounded-5">
                <div className="flex flex-wrap">
                  <div className="w-full md:w-[65%]">
                    <div className="md:px-5 py-10px md:py-0">
                      <div className="mb-6 pb-5 border-b-2 border-borderColor dark:border-borderColor-dark flex justify-between items-center gap-2">
                        <h2 className="text-2xl font-bold text-blackColor dark:text-blackColor-dark">Dashboard Traffic</h2>
                        <div className="bg-whiteColor rounded-md relative border border-borderColor6">
                          <select defaultValue="Last 7 Days" className="bg-transparent text-darkBlue w-[140px] px-3 py-1 focus:outline-none block appearance-none relative z-20 focus:shadow-select rounded-md cursor-pointer">
                            <option value="Last 7 Days">Last 7 Days</option>
                            <option value="This Month">This Month</option>
                            <option value="This Year">This Year</option>
                          </select>
                          <i className="icofont-simple-down absolute top-1/2 right-3 -translate-y-1/2 block text-lg z-10 pointer-events-none"></i>
                        </div>
                      </div>
                      <div className="relative h-64 w-full">
                        <canvas id="lineChart" ref={lineChartRef}></canvas>
                      </div>
                    </div>
                  </div>

                  <div className="w-full md:w-[35%] mt-8 md:mt-0">
                    <div className="md:px-5 py-10px md:py-0">
                      <div className="mb-6 pb-5 border-b-2 border-borderColor dark:border-borderColor-dark flex justify-between items-center gap-2">
                        <h2 className="text-2xl font-bold text-blackColor dark:text-blackColor-dark">Sources</h2>
                        <div className="bg-whiteColor rounded-md relative border border-borderColor6">
                          <select defaultValue="Today" className="bg-transparent text-darkBlue w-[100px] px-3 py-1 focus:outline-none block appearance-none relative z-20 focus:shadow-select rounded-md cursor-pointer">
                            <option value="Today">Today</option>
                            <option value="Weekly">Weekly</option>
                            <option value="Monthly">Monthly</option>
                            <option value="Yearly">Yearly</option>
                          </select>
                          <i className="icofont-simple-down absolute top-1/2 right-3 -translate-y-1/2 block text-lg z-10 pointer-events-none"></i>
                        </div>
                      </div>
                      <div className="relative h-64 w-full">
                        <canvas id="pieChart" ref={pieChartRef}></canvas>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-30px">
                <div className="p-10px md:px-10 md:py-50px mb-30px bg-whiteColor dark:bg-whiteColor-dark shadow-accordion dark:shadow-accordion-dark rounded-5 max-h-137.5 overflow-auto">
                  <div className="mb-6 pb-5 border-b-2 border-borderColor dark:border-borderColor-dark flex items-center justify-between gap-2 flex-wrap">
                    <h2 className="text-2xl font-bold text-blackColor dark:text-blackColor-dark">Popular Instructor</h2>
                    <Link href="/course" className="text-contentColor dark:text-contentColor-dark hover:text-primaryColor dark:hover:text-primaryColor leading-1.8">See More...</Link>
                  </div>
                  <ul>
                    {[
                      { name: "Sanki Jho", reviews: "25,895", students: "692", courses: "15+", img: "1" },
                      { name: "Nidmjae Mollin", reviews: "21,895", students: "95", courses: "10+", img: "2" },
                      { name: "Nidmjae Mollin", reviews: "17,895", students: "325", courses: "20+", img: "3" },
                      { name: "Sndi Jac", reviews: "17,895", students: "325", courses: "45+", img: "4" },
                      { name: "Sndi Jac", reviews: "17,895", students: "325", courses: "45+", img: "5" }
                    ].map((ins, idx, arr) => (
                      <li key={idx} className={`flex items-center flex-wrap ${idx !== arr.length - 1 ? 'py-15px border-b border-borderColor dark:border-borderColor-dark' : 'pt-15px'}`}>
                        <div className="max-w-full md:max-w-1/5 pr-10px">
                          <img src={`/assets/images/teacher/teacher__${ins.img}.png`} alt="" className="w-full rounded-full" />
                        </div>
                        <div className="max-w-full md:max-w-4/5 pr-10px">
                          <div>
                            <h5 className="text-lg leading-1 font-bold text-contentColor dark:text-contentColor-dark mb-5px">
                              <Link className="hover:text-primaryColor" href="/instructor-details">{ins.name}</Link>
                            </h5>
                            <div className="flex flex-wrap items-center text-sm text-darkblack dark:text-darkblack-dark gap-x-15px gap-y-10px leading-1.8">
                              <p><i className="icofont-chat"></i> {ins.reviews} Reviews</p>
                              <p><i className="icofont-student-alt"></i> {ins.students} Students</p>
                              <p><i className="icofont-video-alt"></i> {ins.courses} Courses</p>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-10px md:px-10 md:py-50px mb-30px bg-whiteColor dark:bg-whiteColor-dark shadow-accordion dark:shadow-accordion-dark rounded-5 max-h-137.5 overflow-auto">
                  <div className="mb-6 pb-5 border-b-2 border-borderColor dark:border-borderColor-dark flex items-center justify-between gap-2 flex-wrap">
                    <h2 className="text-2xl font-bold text-blackColor dark:text-blackColor-dark">Recent Course</h2>
                    <Link href="/course" className="text-contentColor dark:text-contentColor-dark hover:text-primaryColor dark:hover:text-primaryColor leading-1.8">See More...</Link>
                  </div>
                  <ul>
                    {coursesList.length > 0 ? (
                      coursesList.map((course, idx) => (
                        <li key={course.id || idx} className={`flex items-center flex-wrap ${idx !== coursesList.length - 1 ? 'py-5 border-b border-borderColor dark:border-borderColor-dark' : 'pt-5'}`}>
                          <div className="w-full md:w-30% md:pr-5">
                            <Link className="w-full" href={`/course-details/${course.id}`}>
                              <img src={getImageUrl(course.thumbnail, "course")} alt="" className="w-full rounded" />
                            </Link>
                          </div>
                          <div className="w-full md:w-70% md:pr-5">
                            <div>
                              <h5 className="text-lg leading-1.5 font-medium text-contentColor dark:text-contentColor-dark mb-5px">
                                <Link className="hover:text-primaryColor" href={`/course-details/${course.id}`}>{course.title}</Link>
                              </h5>
                              <div className="flex flex-wrap items-center justify-between text-sm text-darkblack dark:text-darkblack-dark gap-x-15px gap-y-10px leading-1.8">
                                <p><i className="icofont-teacher"></i> {course.instructor_name || "Jon Ron"}</p>
                                <p><i className="icofont-book-alt"></i> {course.lesson_count || 9} Lesson</p>
                                <p><i className="icofont-clock-time"></i> {course.duration || "3 hr 30 min"}</p>
                              </div>
                            </div>
                          </div>
                        </li>
                      ))
                    ) : (
                      [
                        { title: "Complete Python Zero to Hero in Python.", img: "1" },
                        { title: "Lorem ipsum dolor sit amet consectetur.", img: "2" },
                        { title: "Voluptatum eius quo consectetur atque.", img: "3" },
                        { title: "Voluptatum eius quo consectetur atque.", img: "4" }
                      ].map((item, idx, arr) => (
                        <li key={idx} className={`flex items-center flex-wrap ${idx !== arr.length - 1 ? 'py-5 border-b border-borderColor dark:border-borderColor-dark' : 'pt-5'}`}>
                          <div className="w-full md:w-30% md:pr-5">
                            <Link className="w-full" href="/course-details">
                              <img src={`/assets/images/grid/grid_${item.img}.png`} alt="" className="w-full rounded" />
                            </Link>
                          </div>
                          <div className="w-full md:w-70% md:pr-5">
                            <div>
                              <h5 className="text-lg leading-1.5 font-medium text-contentColor dark:text-contentColor-dark mb-5px">
                                <Link className="hover:text-primaryColor" href="/course-details">{item.title}</Link>
                              </h5>
                              <div className="flex flex-wrap items-center justify-between text-sm text-darkblack dark:text-darkblack-dark gap-x-15px gap-y-10px leading-1.8">
                                <p><i className="icofont-teacher"></i> Jon Ron</p>
                                <p><i className="icofont-book-alt"></i> 9 Lesson</p>
                                <p><i className="icofont-clock-time"></i> 3 hr 30 min</p>
                              </div>
                            </div>
                          </div>
                        </li>
                      ))
                    )}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-30px">
                <div className="p-10px md:px-10 md:py-50px mb-30px bg-whiteColor dark:bg-whiteColor-dark shadow-accordion dark:shadow-accordion-dark rounded-5 max-h-137.5 overflow-auto">
                  <div className="mb-6 pb-5 border-b-2 border-borderColor dark:border-borderColor-dark flex items-center justify-between gap-2 flex-wrap">
                    <h2 className="text-2xl font-bold text-blackColor dark:text-blackColor-dark">Notice Board</h2>
                    <Link href="/course" className="text-contentColor dark:text-contentColor-dark hover:text-primaryColor dark:hover:text-primaryColor leading-1.8">See More...</Link>
                  </div>
                  <ul>
                    {[
                      { title: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero velit quos dolore voluptatem...", img: "6" },
                      { title: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero velit quos dolore aedgeds...", img: "7" },
                      { title: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero velit quos dolore wdedged....", img: "8" },
                      { title: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero velit quos dolore midnied...", img: "9" }
                    ].map((blog, idx, arr) => (
                      <li key={idx} className={`flex items-center flex-wrap ${idx !== arr.length - 1 ? 'py-5 border-b border-borderColor dark:border-borderColor-dark' : 'pt-5'}`}>
                        <div className="w-full md:w-30% md:pr-5">
                          <Link className="w-full" href="/course-details">
                            <img src={`/assets/images/blog/blog_${blog.img}.png`} alt="" className="w-full rounded" />
                          </Link>
                        </div>
                        <div className="w-full md:w-70% md:pr-5">
                          <div>
                            <h5 className="text-lg leading-1.5 font-medium text-contentColor dark:text-contentColor-dark mb-5px">
                              <Link className="hover:text-primaryColor" href="/course-details">{blog.title}</Link>
                            </h5>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-10px md:px-10 md:py-50px mb-30px bg-whiteColor dark:bg-whiteColor-dark shadow-accordion dark:shadow-accordion-dark rounded-5 max-h-137.5 overflow-auto">
                  <div className="mb-6 pb-5 border-b-2 border-borderColor dark:border-borderColor-dark flex items-center justify-between gap-2 flex-wrap">
                    <h2 className="text-2xl font-bold text-blackColor dark:text-blackColor-dark">Notifications</h2>
                    <Link href="/course" className="text-contentColor dark:text-contentColor-dark hover:text-primaryColor dark:hover:text-primaryColor leading-1.8">See More...</Link>
                  </div>
                  <ul>
                    {[
                      { msg: "latest resume has been updated!", time: "1 Hour Ago", icon: "profile" },
                      { msg: "Password has been changed 3 times", time: "2 Hour Ago", icon: "lock" },
                      { msg: "Account has been created successfully", time: "50 Hour Ago", icon: "verify" },
                      { msg: "Successfully applied for a job Developer", time: "30 Hour Ago", icon: "success" },
                      { msg: "Multi vendor course updated successfully", time: "3 Hour Ago", icon: "video" }
                    ].map((notif, idx, arr) => (
                      <li key={idx} className={`flex items-center flex-wrap ${idx !== arr.length - 1 ? 'py-15px border-b border-borderColor dark:border-borderColor-dark' : 'pt-15px'}`}>
                        <div className="max-w-full md:max-w-1/5 pr-5">
                          <img src={`/assets/images/dashbord/${notif.icon}.png`} alt="" className="max-w-50px w-full" />
                        </div>
                        <div className="max-w-full md:max-w-4/5 pr-10px">
                          <div>
                            <h5 className="text-lg leading-1 font-bold text-contentColor dark:text-contentColor-dark mb-5px">
                              <Link className="hover:text-primaryColor" href="#">{notif.msg}</Link>
                            </h5>
                            <div className="text-darkblack dark:text-darkblack-dark leading-1.8">
                              <p>{notif.time}</p>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-10px md:px-10 md:py-50px mb-30px bg-whiteColor dark:bg-whiteColor-dark shadow-accordion dark:shadow-accordion-dark rounded-5 max-h-137.5 overflow-auto">
                <div className="mb-6 pb-5 border-b-2 border-borderColor dark:border-borderColor-dark flex items-center justify-between gap-2 flex-wrap">
                  <h2 className="text-2xl font-bold text-blackColor dark:text-blackColor-dark">Total Feedbacks</h2>
                  <Link href="/admin-reviews" className="text-contentColor dark:text-contentColor-dark hover:text-primaryColor dark:hover:text-primaryColor leading-1.8">See More...</Link>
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
                        coursesList.map((course: Course, idx: number) => (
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
                        <>
                          <tr className="leading-1.8 md:leading-1.8 border-b border-borderColor dark:border-borderColor-dark">
                            <th className="px-5px py-10px md:px-5 font-normal"><p>Javascript</p></th>
                            <td className="px-5px py-10px md:px-5"><p>1100</p></td>
                            <td className="px-5px py-10px md:px-5">{renderStars(4)}</td>
                          </tr>
                          <tr className="leading-1.8 md:leading-1.8 bg-lightGrey5 dark:bg-whiteColor-dark border-b border-borderColor dark:border-borderColor-dark">
                            <th className="px-5px py-10px md:px-5 font-normal"><p>PHP</p></th>
                            <td className="px-5px py-10px md:px-5"><p>700</p></td>
                            <td className="px-5px py-10px md:px-5">{renderStars(4)}</td>
                          </tr>
                          <tr className="leading-1.8 md:leading-1.8 border-b border-borderColor dark:border-borderColor-dark">
                            <th className="px-5px py-10px md:px-5 font-normal"><p>HTML</p></th>
                            <td className="px-5px py-10px md:px-5"><p>1350</p></td>
                            <td className="px-5px py-10px md:px-5">{renderStars(4)}</td>
                          </tr>
                          <tr className="leading-1.8 md:leading-1.8 bg-lightGrey5 dark:bg-whiteColor-dark">
                            <th className="px-5px py-10px md:px-5 font-normal"><p>Graphic</p></th>
                            <td className="px-5px py-10px md:px-5"><p>1266</p></td>
                            <td className="px-5px py-10px md:px-5">{renderStars(4)}</td>
                          </tr>
                        </>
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