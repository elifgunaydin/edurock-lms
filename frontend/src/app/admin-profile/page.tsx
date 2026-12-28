"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Backend'den gelecek verilerin arayüzü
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
    // Orijinal tasarımdaki ekstra profil alanları (backend'den geldiği varsayılarak eklendi)
    registration_date?: string;
    phone_number?: string;
    expert?: string;
    biography?: string;
  };
  unread_messages: number;
  dashboard_type: string;
}

export default function AdminProfilePage() {
  const router = useRouter();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfileData = async () => {
      const token = localStorage.getItem("token");
      const role = localStorage.getItem("userRole");

      if (!token) {
        router.push("/login");
        return;
      }

      // Güvenlik Kontrolü
      if (role !== "admin" && role !== "instructor") {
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

    fetchProfileData();
  }, [router]);

  const getImageUrl = (url?: string | null) => {
    if (!url) return "/assets/images/dashbord/dashbord__2.jpg"; // Tasarımdaki default resim
    if (url.startsWith("http") || url.startsWith("/")) return url;
    return `${API_BASE_URL}${url}`;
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
        <h2 className="text-2xl font-bold mb-2">Sistem Hatası</h2>
        <p className="text-contentColor mb-6">{errorMsg}</p>
        <button onClick={() => window.location.reload()} className="bg-primaryColor text-white px-6 py-2 rounded">Sayfayı Yenile</button>
      </div>
    );
  }

  if (!data) return null;

  return (
    <main className="bg-transparent">
      {/* Banner Section */}
      <section>
        <div className="container-fluid-2">
          <div className="bg-primaryColor p-5 md:p-10 rounded-5 flex justify-center md:justify-between items-center flex-wrap gap-2 mt-5">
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

      {/* Main Content Area */}
      <section>
        <div className="container-fluid-2">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-30px pt-30px pb-100px">
            
            {/* Sidebar Navigation */}
            <div className="lg:col-start-1 lg:col-span-3">
              <div className="p-30px pt-5 lg:p-5 2xl:p-30px 2xl:pt-5 rounded-lg2 shadow-accordion dark:shadow-accordion-dark bg-whiteColor dark:bg-whiteColor-dark">
                <h5 className="text-sm leading-1 font-semibold uppercase text-contentColor dark:text-contentColor-dark bg-lightGrey5 dark:bg-whiteColor-dark p-10px pb-7px mt-5 mb-10px rounded">
                  WELCOME, {data.user_info.username}
                </h5>
                <ul>
                  {[
                    {
                      name: "Dashboard", link: "/admin-dashboard", active: false,
                      icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-home"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                    },
                    {
                      name: "My Profile", link: "/admin-profile", active: true,
                      icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-user"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                    },
                    {
                      name: "Message", link: "/admin-message", count: data.unread_messages, active: false,
                      icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-book-open"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
                    },
                    {
                      name: "Courses", link: "/admin-course", active: false,
                      icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-bookmark"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
                    },
                    {
                      name: "Review", link: "/admin-reviews", active: false,
                      icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-star"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    },
                    {
                      name: "Admin Quiz", link: "/admin-quiz-attempts", active: false,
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
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-settings"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                      Settings
                    </Link>
                  </li>
                  <li className="py-10px pt-4">
                    <button onClick={() => { localStorage.clear(); router.push("/login"); }} className="text-contentColor dark:text-contentColor-dark hover:text-red-500 leading-1.8 flex gap-3 text-nowrap items-center w-full transition-all">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-volume-1"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            {/* Profile Details Area */}
            <div className="lg:col-start-4 lg:col-span-9">
              <div className="p-10px md:px-10 md:py-50px mb-30px bg-whiteColor dark:bg-whiteColor-dark shadow-accordion dark:shadow-accordion-dark rounded-5">
                <div className="mb-6 pb-5 border-b-2 border-borderColor dark:border-borderColor-dark">
                  <h2 className="text-2xl font-bold text-blackColor dark:text-blackColor-dark">
                    My Profile
                  </h2>
                </div>

                <div>
                  <ul>
                    <li className="text-lg text-contentColor dark:text-contentColor-dark leading-1.67 grid grid-cols-1 md:grid-cols-12 gap-x-30px">
                      <div className="md:col-start-1 md:col-span-4">
                        <span className="inline-block font-medium text-blackColor dark:text-whiteColor">Registration Date</span>
                      </div>
                      <div className="md:col-start-5 md:col-span-8">
                        <span className="inline-block">{data.user_info.registration_date || "20, January 2024 9:00 PM"}</span>
                      </div>
                    </li>

                    <li className="text-lg text-contentColor dark:text-contentColor-dark leading-1.67 grid grid-cols-1 md:grid-cols-12 gap-x-30px mt-15px">
                      <div className="md:col-start-1 md:col-span-4">
                        <span className="inline-block font-medium text-blackColor dark:text-whiteColor">First Name</span>
                      </div>
                      <div className="md:col-start-5 md:col-span-8">
                        <span className="inline-block">{data.user_info.first_name || "-"}</span>
                      </div>
                    </li>

                    <li className="text-lg text-contentColor dark:text-contentColor-dark leading-1.67 grid grid-cols-1 md:grid-cols-12 gap-x-30px mt-15px">
                      <div className="md:col-start-1 md:col-span-4">
                        <span className="inline-block font-medium text-blackColor dark:text-whiteColor">Last Name</span>
                      </div>
                      <div className="md:col-start-5 md:col-span-8">
                        <span className="inline-block">{data.user_info.last_name || "-"}</span>
                      </div>
                    </li>

                    <li className="text-lg text-contentColor dark:text-contentColor-dark leading-1.67 grid grid-cols-1 md:grid-cols-12 gap-x-30px mt-15px">
                      <div className="md:col-start-1 md:col-span-4">
                        <span className="inline-block font-medium text-blackColor dark:text-whiteColor">Username</span>
                      </div>
                      <div className="md:col-start-5 md:col-span-8">
                        <span className="inline-block">{data.user_info.username}</span>
                      </div>
                    </li>

                    <li className="text-lg text-contentColor dark:text-contentColor-dark leading-1.67 grid grid-cols-1 md:grid-cols-12 gap-x-30px mt-15px">
                      <div className="md:col-start-1 md:col-span-4">
                        <span className="inline-block font-medium text-blackColor dark:text-whiteColor">Email</span>
                      </div>
                      <div className="md:col-start-5 md:col-span-8">
                        <span className="inline-block">{data.user_info.email || "obema@example.com"}</span>
                      </div>
                    </li>

                    <li className="text-lg text-contentColor dark:text-contentColor-dark leading-1.67 grid grid-cols-1 md:grid-cols-12 gap-x-30px mt-15px">
                      <div className="md:col-start-1 md:col-span-4">
                        <span className="inline-block font-medium text-blackColor dark:text-whiteColor">Phone Number</span>
                      </div>
                      <div className="md:col-start-5 md:col-span-8">
                        <span className="inline-block">{data.user_info.phone_number || "+55 669 4456 25987"}</span>
                      </div>
                    </li>

                    <li className="text-lg text-contentColor dark:text-contentColor-dark leading-1.67 grid grid-cols-1 md:grid-cols-12 gap-x-30px mt-15px">
                      <div className="md:col-start-1 md:col-span-4">
                        <span className="inline-block font-medium text-blackColor dark:text-whiteColor">Expert</span>
                      </div>
                      <div className="md:col-start-5 md:col-span-8">
                        <span className="inline-block">{data.user_info.expert || "Graphics Design"}</span>
                      </div>
                    </li>

                    <li className="text-lg text-contentColor dark:text-contentColor-dark leading-1.67 grid grid-cols-1 md:grid-cols-12 gap-x-30px mt-15px">
                      <div className="md:col-start-1 md:col-span-4">
                        <span className="inline-block font-medium text-blackColor dark:text-whiteColor">Biography</span>
                      </div>
                      <div className="md:col-start-5 md:col-span-8">
                        <span className="inline-block">
                          {data.user_info.biography || "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maiores veniam, delectus accusamus nesciunt laborum repellat laboriosam, deserunt possimus itaque iusto perferendis voluptatum quaerat cupiditate vitae. Esse aut illum perferendis nulla, corporis impedit quasi alias est!"}
                        </span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}