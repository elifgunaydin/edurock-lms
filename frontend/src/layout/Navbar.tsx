"use client";

import { API_BASE_URL } from "@/lib/api";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userRole, setUserRole] = useState<"admin" | "instructor" | "student" | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkAuthAndRole = async () => {
      const token = localStorage.getItem("token");
      const storedRole = localStorage.getItem("userRole") as "admin" | "instructor" | "student" | null;

      if (!token) {
        setIsLoggedIn(false);
        setUserRole(null);
        return;
      }

      setIsLoggedIn(true);

      // 1. Önce hızlı render için localStorage'dan rolü al
      if (storedRole) {
        const cleanRole = storedRole.toLowerCase().trim();
        if (cleanRole === "admin") setUserRole("admin");
        else if (cleanRole === "instructor") setUserRole("instructor");
        else setUserRole("student");
      } else {
        setUserRole("student");
      }

      // 2. Arka planda kesin yetki kontrolü yap (Admin'in Instructor olarak görünmesini engeller)
      try {
        const res = await fetch(`${API_BASE_URL}/api/v1/accounts/profile/`, {
          headers: { Authorization: `Token ${token}` },
        });

        if (res.ok) {
          const data = await res.json();
          let actualRole: "admin" | "instructor" | "student" = "student";

          // ÖNCELİK 1: Eğer kullanıcı süper yönetici veya personel ise KESİNLİKLE Admin'dir.
          if (data.is_superuser === true || data.is_staff === true || data.dashboard_type === "admin") {
            actualRole = "admin";
          } 
          // ÖNCELİK 2: Admin değilse ve eğitmen yetkisi varsa Instructor'dır.
          else if (data.is_instructor === true || data.dashboard_type === "instructor") {
            actualRole = "instructor";
          }

          // UI'ı ve Hafızayı yeni (doğru) role göre güncelle
          if (actualRole !== storedRole) {
            setUserRole(actualRole);
            localStorage.setItem("userRole", actualRole);
          }
        }
      } catch (error) {
        console.error("Rol doğrulaması yapılamadı, mevcut rol korunuyor.");
      }
    };

    checkAuthAndRole();

    // Diğer sekmelerde çıkış/giriş yapılırsa anında Navbar'ı güncelle
    window.addEventListener('storage', checkAuthAndRole);
    return () => window.removeEventListener('storage', checkAuthAndRole);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    setIsLoggedIn(false);
    setUserRole(null);
    setIsMobileMenuOpen(false);
    router.push("/login");
  };

  return (
    <header>
      {/* header top start */}
      <div className="bg-blackColor2 dark:bg-lightGrey10-dark hidden lg:block">
        <div className="container 3xl:container2-lg 4xl:container mx-auto text-whiteColor text-size-12 xl:text-sm py-5px xl:py-9px">
          <div className="flex justify-between items-center">
            <div>
              <p>Call Us: +1 800 123 456 789 - Mail Us: Itcroc@mail.com</p>
            </div>
            <div className="flex gap-37px items-center">
              <div>
                <p className="flex items-center">
                  <i className="icofont-location-pin text-primaryColor text-size-15 mr-5px"></i>
                  <span>684 West College St. Sun City, USA</span>
                </p>
              </div>
              <div>
                {/* header social list */}
                <ul className="flex gap-13px text-size-15">
                  <li><Link className="hover:text-primaryColor transition-colors" href="#"><i className="icofont-facebook"></i></Link></li>
                  <li><Link className="hover:text-primaryColor transition-colors" href="#"><i className="icofont-twitter"></i></Link></li>
                  <li><Link className="hover:text-primaryColor transition-colors" href="#"><i className="icofont-instagram"></i></Link></li>
                  <li><Link className="hover:text-primaryColor transition-colors" href="#"><i className="icofont-youtube-play"></i></Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* header top end */}

      {/* navbar start */}
      <div className="transition-all duration-300 sticky-header z-medium dark:bg-whiteColor-dark">
        <nav>
          <div className="py-15px lg:py-0 px-15px lg:container 3xl:container2-lg 4xl:container mx-auto relative">
            <div className="grid grid-cols-2 lg:grid-cols-12 items-center gap-15px">
              
              {/* navbar left (Logo) */}
              <div className="lg:col-start-1 lg:col-span-2">
                <Link href="/" className="block">
                  <img src="/assets/images/logo/logo_1.png" alt="Logo" className="w-logo-sm lg:w-auto py-2" />
                </Link>
              </div>

              {/* Main menu */}
              <div className="hidden lg:block lg:col-start-3 lg:col-span-7">
                <ul className="nav-list flex justify-center">
                  
                  <li className="nav-item group relative">
                    <Link href="/blog" className="relative flex items-center gap-1 px-5 lg:px-10px 2xl:px-15px 3xl:px-5 py-10 lg:py-5 2xl:py-30px 3xl:py-10 leading-sm 2xl:leading-lg text-base lg:text-sm 2xl:text-base font-semibold block group-hover:text-primaryColor dark:text-whiteColor
                      after:content-[''] after:absolute after:top-0 after:left-0 after:w-full after:h-[2px] after:bg-primaryColor after:scale-x-0 after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                      Blogs
                    </Link>
                  </li>
                  

                  {/* COURSES MEGA MENU */}
                  <li className="nav-item group">
                    <Link href="/course-list" className="relative flex items-center gap-1 px-5 lg:px-10px 2xl:px-15px 3xl:px-5 py-10 lg:py-5 2xl:py-30px 3xl:py-10 leading-sm 2xl:leading-lg text-base lg:text-sm 2xl:text-base font-semibold group-hover:text-primaryColor dark:text-whiteColor
                      after:content-[''] after:absolute after:top-0 after:left-0 after:w-full after:h-[2px] after:bg-primaryColor after:scale-x-0 after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                      Courses <i className="icofont-rounded-down"></i>
                    </Link>
                    <div className="dropdown absolute left-0 top-full z-medium invisible opacity-0 -translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-in-out">
                      <div className="container 3xl:container2-lg 4xl:container w-2000 shadow-dropdown px-30px mx-auto xl:px-30px py-30px rounded-standard bg-white dark:bg-lightGrey10-dark">
                        <div className="grid grid-cols-3 gap-x-30px">
                          <div>
                            <h3 className="text-lg text-blackColor font-semibold border-b border-borderColor dark:text-whiteColor dark:border-borderColor-dark p-10px mb-10px">
                              Get Started 1
                            </h3>
                            <ul>
                              <li><Link href="/course-grid" className="text-sm font-semibold text-contentColor transition duration-300 hover:bg-whitegrey1 hover:text-primaryColor p-10px block dark:text-whiteColor dark:hover:bg-whitegrey1-dark">Grid <span className="text-size-12 font-semibold text-primaryColor bg-whitegrey3 px-15px py-5px ml-5px rounded">All Courses</span></Link></li>
                              <li><Link href="/course-grid" className="text-sm font-semibold text-contentColor transition duration-300 hover:bg-whitegrey1 hover:text-primaryColor p-10px block dark:text-whiteColor dark:hover:bg-whitegrey1-dark">Course Grid</Link></li>
                              <li><Link href="/course-list" className="text-sm font-semibold text-contentColor transition duration-300 hover:bg-whitegrey1 hover:text-primaryColor p-10px block dark:text-whiteColor dark:hover:bg-whitegrey1-dark">Course List</Link></li>
                            </ul>
                          </div>
                          <div>
                            <h3 className="text-lg text-blackColor font-semibold border-b border-borderColor dark:text-whiteColor dark:border-borderColor-dark p-10px mb-10px">
                              Get Started 2
                            </h3>
                            <ul>
                              <li><Link href="/instructor-dashboard" className="text-sm 2xl:text-base font-semibold text-contentColor border-l-2 border-transparent transition duration-300 hover:border-primaryColor p-10px block hover:bg-whitegrey1 hover:text-primaryColor leading-sm lg:leading-lg 2xl:leading-lg dark:text-whiteColor dark:hover:bg-whitegrey1-dark dark:hover:text-primaryColor">Become An Instructor</Link></li>
                              <li>
                                <Link href="/create-course" className="text-sm 2xl:text-base font-semibold text-contentColor border-l-2 border-transparent transition duration-300 hover:border-primaryColor p-10px block hover:bg-whitegrey1 hover:text-primaryColor leading-sm lg:leading-lg 2xl:leading-lg dark:text-whiteColor dark:hover:bg-whitegrey1-dark dark:hover:text-primaryColor">
                                  Create Course <span className="text-size-12 font-semibold text-primaryColor bg-whitegrey3 px-15px py-5px rounded ml-5px">Career</span>
                                </Link>
                              </li>
                              <li><Link href="/instructor" className="text-sm 2xl:text-base font-semibold text-contentColor border-l-2 border-transparent transition duration-300 hover:border-primaryColor p-10px block hover:bg-whitegrey1 hover:text-primaryColor leading-sm lg:leading-lg 2xl:leading-lg dark:text-whiteColor dark:hover:bg-whitegrey1-dark dark:hover:text-primaryColor">Instructor</Link></li>
                              <li>
                                <Link href="/lesson" className="text-sm 2xl:text-base font-semibold text-contentColor border-l-2 border-transparent transition duration-300 hover:border-primaryColor p-10px block hover:bg-whitegrey1 hover:text-primaryColor leading-sm lg:leading-lg 2xl:leading-lg dark:text-whiteColor dark:hover:bg-whitegrey1-dark dark:hover:text-primaryColor">
                                  Course Lesson <span className="text-size-12 font-semibold text-secondaryColor bg-whitegrey3 px-15px py-5px ml-5px rounded">New</span>
                                </Link>
                              </li>
                            </ul>
                          </div>
                          <div>
                            <Link href="/course-list" className="block pt-3">
                              <img className="w-full h-auto object-cover rounded-standard shadow-standard" src="/assets/images/mega/mega_menu_1.png" alt="Courses Mega Menu" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>

                  {/* DİNAMİK DASHBOARD MENÜSÜ - SADECE GİRİŞ YAPANLAR GÖRÜR */}
                  {isLoggedIn && userRole && (
                    <li className="nav-item group relative">
                      <Link href={`/${userRole}-dashboard`} className="relative flex items-center gap-1 px-5 lg:px-10px 2xl:px-15px 3xl:px-5 py-10 lg:py-5 2xl:py-30px 3xl:py-10 leading-sm 2xl:leading-lg text-base lg:text-sm 2xl:text-base font-semibold group-hover:text-primaryColor dark:text-whiteColor
                        after:content-[''] after:absolute after:top-0 after:left-0 after:w-full after:h-[2px] after:bg-primaryColor after:scale-x-0 after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                        Dashboard <i className="icofont-rounded-down"></i>
                      </Link>
                      <div className="dropdown absolute left-0 top-full z-medium invisible opacity-0 -translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-in-out">
                        <div className="shadow-dropdown w-[220px] py-14px rounded-standard bg-white dark:bg-lightGrey10-dark">
                          <ul>
                            {/* --- ADMIN MENÜSÜ --- */}
                            {userRole === "admin" && (
                              <>
                                <li><Link href="/admin-dashboard" className="text-sm font-semibold text-contentColor transition duration-300 px-25px py-10px block hover:bg-whitegrey1 hover:text-primaryColor dark:text-whiteColor dark:hover:bg-whitegrey1-dark">Admin Dashboard</Link></li>
                                <li><Link href="/admin-profile" className="text-sm font-semibold text-contentColor transition duration-300 px-25px py-10px block hover:bg-whitegrey1 hover:text-primaryColor dark:text-whiteColor dark:hover:bg-whitegrey1-dark">Admin Profile</Link></li>
                                <li><Link href="/admin-course" className="text-sm font-semibold text-contentColor transition duration-300 px-25px py-10px block hover:bg-whitegrey1 hover:text-primaryColor dark:text-whiteColor dark:hover:bg-whitegrey1-dark">Manage Courses</Link></li>
                                <li><Link href="/admin-settings" className="text-sm font-semibold text-contentColor transition duration-300 px-25px py-10px block hover:bg-whitegrey1 hover:text-primaryColor dark:text-whiteColor dark:hover:bg-whitegrey1-dark">Settings</Link></li>
                              </>
                            )}

                            {/* --- INSTRUCTOR MENÜSÜ --- */}
                            {userRole === "instructor" && (
                              <>
                                <li><Link href="/instructor-dashboard" className="text-sm font-semibold text-contentColor transition duration-300 px-25px py-10px block hover:bg-whitegrey1 hover:text-primaryColor dark:text-whiteColor dark:hover:bg-whitegrey1-dark">Inst. Dashboard</Link></li>
                                <li><Link href="/instructor-profile" className="text-sm font-semibold text-contentColor transition duration-300 px-25px py-10px block hover:bg-whitegrey1 hover:text-primaryColor dark:text-whiteColor dark:hover:bg-whitegrey1-dark">My Profile</Link></li>
                                <li><Link href="/create-course" className="text-sm font-semibold text-contentColor transition duration-300 px-25px py-10px block hover:bg-whitegrey1 hover:text-primaryColor dark:text-whiteColor dark:hover:bg-whitegrey1-dark">Create New Course</Link></li>
                                <li><Link href="/instructor-course" className="text-sm font-semibold text-contentColor transition duration-300 px-25px py-10px block hover:bg-whitegrey1 hover:text-primaryColor dark:text-whiteColor dark:hover:bg-whitegrey1-dark">My Courses</Link></li>
                              </>
                            )}

                            {/* --- STUDENT MENÜSÜ --- */}
                            {userRole === "student" && (
                              <>
                                <li><Link href="/student-dashboard" className="text-sm font-semibold text-contentColor transition duration-300 px-25px py-10px block hover:bg-whitegrey1 hover:text-primaryColor dark:text-whiteColor dark:hover:bg-whitegrey1-dark">Student Dashboard</Link></li>
                                <li><Link href="/student-profile" className="text-sm font-semibold text-contentColor transition duration-300 px-25px py-10px block hover:bg-whitegrey1 hover:text-primaryColor dark:text-whiteColor dark:hover:bg-whitegrey1-dark">My Profile</Link></li>
                                <li><Link href="/student-enrolled-courses" className="text-sm font-semibold text-contentColor transition duration-300 px-25px py-10px block hover:bg-whitegrey1 hover:text-primaryColor dark:text-whiteColor dark:hover:bg-whitegrey1-dark">My Learning</Link></li>
                                <li><Link href="/student-wishlist" className="text-sm font-semibold text-contentColor transition duration-300 px-25px py-10px block hover:bg-whitegrey1 hover:text-primaryColor dark:text-whiteColor dark:hover:bg-whitegrey1-dark">Wishlist</Link></li>
                              </>
                            )}

                            {/* LOGOUT BUTONU */}
                            <li className="border-t border-borderColor dark:border-borderColor-dark mt-2">
                              <button onClick={handleLogout} className="text-sm font-semibold text-red-500 w-full text-left transition duration-300 px-25px py-10px hover:bg-red-50 dark:hover:bg-red-900/20">
                                <i className="icofont-logout mr-2"></i> Log Out
                              </button>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </li>
                  )}
                  {/* ========================================================= */}

                  {/* ECOMMERCE */}
                  <li className="nav-item group relative">
                    <Link href="/shop" className="relative flex items-center gap-1 px-5 lg:px-10px 2xl:px-15px 3xl:px-5 py-10 lg:py-5 2xl:py-30px 3xl:py-10 leading-sm 2xl:leading-lg text-base lg:text-sm 2xl:text-base font-semibold group-hover:text-primaryColor dark:text-whiteColor
                      after:content-[''] after:absolute after:top-0 after:left-0 after:w-full after:h-[2px] after:bg-primaryColor after:scale-x-0 after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                      eCommerce <i className="icofont-rounded-down"></i>
                    </Link>
                    <div className="dropdown absolute left-0 top-full z-medium invisible opacity-0 -translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-in-out">
                      <div className="shadow-dropdown w-[240px] py-14px rounded-standard bg-white dark:bg-lightGrey10-dark">
                        <ul>
                          <li><Link href="/shop" className="text-sm font-semibold text-contentColor transition duration-300 hover:bg-whitegrey1 hover:text-primaryColor px-25px py-10px block dark:text-whiteColor dark:hover:bg-whitegrey1-dark">Shop <span className="text-size-12 font-semibold text-primaryColor bg-whitegrey3 px-15px py-5px rounded ml-2">Store</span></Link></li>
                          <li><Link href="/product-details" className="text-sm font-semibold text-contentColor transition duration-300 hover:bg-whitegrey1 hover:text-primaryColor px-25px py-10px block dark:text-whiteColor dark:hover:bg-whitegrey1-dark">Product Details</Link></li>
                          <li><Link href="/cart" className="text-sm font-semibold text-contentColor transition duration-300 hover:bg-whitegrey1 hover:text-primaryColor px-25px py-10px block dark:text-whiteColor dark:hover:bg-whitegrey1-dark">Cart</Link></li>
                          <li><Link href="/checkout" className="text-sm font-semibold text-contentColor transition duration-300 hover:bg-whitegrey1 hover:text-primaryColor px-25px py-10px block dark:text-whiteColor dark:hover:bg-whitegrey1-dark">Checkout</Link></li>
                        </ul>
                      </div>
                    </div>
                  </li>

                  <li className="nav-item group relative">
                    <Link href="/contact" className="relative flex items-center gap-1 px-5 lg:px-10px 2xl:px-15px 3xl:px-5 py-10 lg:py-5 2xl:py-30px 3xl:py-10 leading-sm 2xl:leading-lg text-base lg:text-sm 2xl:text-base font-semibold block group-hover:text-primaryColor dark:text-whiteColor
                      after:content-[''] after:absolute after:top-0 after:left-0 after:w-full after:h-[2px] after:bg-primaryColor after:scale-x-0 after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                      Contact Us
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Navbar Right Actions */}
              <div className="lg:col-start-10 lg:col-span-3">
                <ul className="relative nav-list flex justify-end items-center">
                  
                  {/* Cart Icon */}
                  <li className="px-5 lg:px-10px 2xl:px-5 lg:py-4 2xl:py-26px 3xl:py-9 group relative">
                    <Link href="/cart" className="relative block">
                      <i className="icofont-cart-alt text-2xl text-blackColor group-hover:text-secondaryColor transition-all duration-300 dark:text-blackColor-dark"></i>
                      <span className="absolute -top-1 2xl:-top-[5px] -right-[10px] lg:right-3/4 2xl:-right-[10px] text-[10px] font-medium text-white dark:text-whiteColor-dark bg-secondaryColor px-1 py-[2px] leading-1 rounded-full z-50 block">3</span>
                    </Link>
                    <div className="dropdown absolute top-full right-0 lg:right-8 z-medium invisible opacity-0 -translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-in-out">
                      <div className="shadow-dropdown-secodary max-w-dropdown3 w-80 rounded-standard p-5 bg-white dark:bg-lightGrey10-dark">
                        <ul className="flex flex-col gap-y-5 pb-5 mb-30px border-b border-borderColor dark:border-borderColor-dark">
                          <li className="relative flex gap-x-15px items-center">
                            <Link href="/course-details/web-dictionary"><img src="/assets/images/grid/cart1.jpg" alt="photo" className="w-16 py-[3px] rounded" /></Link>
                            <div>
                              <Link href="/course-details/web-dictionary" className="text-sm text-darkblack hover:text-secondaryColor leading-5 block pb-1 capitalize dark:text-whiteColor">Web Dictionary</Link>
                              <p className="text-sm text-darkblack leading-5 block dark:text-whiteColor">1 x <span className="text-secondaryColor">$80.00</span></p>
                            </div>
                            <button className="absolute top-0 right-0 text-contentColor hover:text-secondaryColor dark:text-whiteColor"><i className="icofont-close-line"></i></button>
                          </li>
                        </ul>
                        <p className="text-size-17 text-contentColor dark:text-whiteColor pb-5 flex justify-between">Total Price: <span className="font-bold text-secondaryColor">$ 80.00</span></p>
                        <div className="flex flex-col gap-y-3">
                          <Link href="/cart" className="text-sm font-bold text-contentColor dark:text-whiteColor hover:text-whiteColor hover:bg-secondaryColor text-center py-2 border border-secondaryColor rounded">View Cart</Link>
                          <Link href="/checkout" className="text-sm font-bold bg-darkblack dark:bg-whiteColor-dark text-whiteColor hover:bg-secondaryColor text-center py-2 rounded">Checkout</Link>
                        </div>
                      </div>
                    </div>
                  </li>

                  {/* Profile / Login Icon */}
                  <li className="hidden lg:block">
                    <Link 
                      href={isLoggedIn && userRole ? `/${userRole}-profile` : "/login"} 
                      className={`text-size-12 2xl:text-size-15 px-15px py-2 block border rounded-standard font-semibold mr-[7px] 2xl:mr-15px transition-all duration-300
                        ${isLoggedIn ? 'bg-primaryColor text-white border-primaryColor hover:bg-whiteColor hover:text-primaryColor dark:hover:bg-whiteColor-dark' : 'text-blackColor bg-whiteColor border-borderColor1 hover:bg-primaryColor hover:text-whiteColor dark:text-blackColor-dark dark:bg-whiteColor-dark dark:hover:bg-primaryColor'}`}
                      title={isLoggedIn ? "My Profile" : "Log In"}
                    >
                      <i className="icofont-user-alt-5"></i>
                    </Link>
                  </li>

                  {/* Get Started Button */}
                  <li className="hidden lg:block">
                    <Link href="/course-list" className="text-size-12 2xl:text-size-15 text-whiteColor bg-primaryColor block border-primaryColor border hover:text-primaryColor hover:bg-white px-15px py-2 rounded-standard dark:hover:bg-whiteColor-dark dark:hover:text-whiteColor transition-all duration-300">
                      Get Started
                    </Link>
                  </li>

                  {/* Mobile Menu Trigger */}
                  <li className="block lg:hidden">
                    <button onClick={() => setIsMobileMenuOpen(true)} className="open-mobile-menu text-3xl text-darkdeep1 hover:text-secondaryColor dark:text-whiteColor">
                      <i className="icofont-navigation-menu"></i>
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </nav>
      </div>

      {/* ===================== MOBILE MENU ===================== */}
      <div className={`mobile-menu w-mobile-menu-sm md:w-mobile-menu-lg fixed top-0 transition-all duration-500 h-full shadow-dropdown-secodary bg-whiteColor dark:bg-lightGrey10-dark z-high block lg:hidden ${isMobileMenuOpen ? 'right-0' : '-right-[330px]'}`}>
        <button onClick={() => setIsMobileMenuOpen(false)} className="close-mobile-menu text-lg bg-darkdeep1 hover:bg-secondaryColor text-white px-[11px] py-[6px] absolute top-0 right-full">
          <i className="icofont icofont-close-line"></i>
        </button>
        <div className="px-5 md:px-30px pt-5 md:pt-10 pb-50px h-full overflow-y-auto">
          <div className="pb-10 border-b border-borderColor dark:border-borderColor-dark">
            <form className="flex justify-between items-center w-full bg-whitegrey2 dark:bg-whitegrey2-dark px-15px py-[11px] rounded">
              <input type="text" placeholder="Search store..." className="bg-transparent w-4/5 focus:outline-none text-sm text-darkdeep1 dark:text-whiteColor" />
              <button type="button" className="text-lg text-darkdeep1 hover:text-secondaryColor dark:text-whiteColor"><i className="icofont-search-2"></i></button>
            </form>
          </div>
          <div className="pt-8 pb-6 border-b border-borderColor dark:border-borderColor-dark">
            <ul className="flex flex-col gap-4">
              <li><Link onClick={() => setIsMobileMenuOpen(false)} href="/" className="text-darkdeep1 font-medium hover:text-secondaryColor dark:text-whiteColor">Home</Link></li>
              <li><Link onClick={() => setIsMobileMenuOpen(false)} href="/course-list" className="text-darkdeep1 font-medium hover:text-secondaryColor dark:text-whiteColor">Courses</Link></li>
              
              {/* Mobil menüde de dinamik dashboard */}
              {isLoggedIn && userRole && (
                <li>
                  <div className="flex flex-col">
                    <span className="text-darkdeep1 font-bold dark:text-whiteColor mb-2 border-b border-borderColor dark:border-borderColor-dark pb-1">Dashboard Menu</span>
                    <div className="pl-4 flex flex-col gap-2">
                      {userRole === 'admin' && (
                        <>
                          <Link onClick={() => setIsMobileMenuOpen(false)} href="/admin-dashboard" className="text-sm text-darkdeep1 hover:text-secondaryColor dark:text-gray-300">Admin Dashboard</Link>
                          <Link onClick={() => setIsMobileMenuOpen(false)} href="/admin-profile" className="text-sm text-darkdeep1 hover:text-secondaryColor dark:text-gray-300">Admin Profile</Link>
                          <Link onClick={() => setIsMobileMenuOpen(false)} href="/admin-course" className="text-sm text-darkdeep1 hover:text-secondaryColor dark:text-gray-300">Manage Courses</Link>
                        </>
                      )}
                      {userRole === 'instructor' && (
                        <>
                          <Link onClick={() => setIsMobileMenuOpen(false)} href="/instructor-dashboard" className="text-sm text-darkdeep1 hover:text-secondaryColor dark:text-gray-300">Instructor Dashboard</Link>
                          <Link onClick={() => setIsMobileMenuOpen(false)} href="/create-course" className="text-sm text-darkdeep1 hover:text-secondaryColor dark:text-gray-300">Create Course</Link>
                        </>
                      )}
                      {userRole === 'student' && (
                        <>
                          <Link onClick={() => setIsMobileMenuOpen(false)} href="/student-dashboard" className="text-sm text-darkdeep1 hover:text-secondaryColor dark:text-gray-300">Student Dashboard</Link>
                          <Link onClick={() => setIsMobileMenuOpen(false)} href="/student-enrolled-courses" className="text-sm text-darkdeep1 hover:text-secondaryColor dark:text-gray-300">My Learning</Link>
                        </>
                      )}
                    </div>
                  </div>
                </li>
              )}
              
              <li><Link onClick={() => setIsMobileMenuOpen(false)} href="/shop" className="text-darkdeep1 font-medium hover:text-secondaryColor dark:text-whiteColor">eCommerce</Link></li>
              <li><Link onClick={() => setIsMobileMenuOpen(false)} href="/contact" className="text-darkdeep1 font-medium hover:text-secondaryColor dark:text-whiteColor">Contact</Link></li>
            </ul>
          </div>
          <div>
            <ul className="mt-9 mb-30px pb-9 border-b border-borderColor dark:border-borderColor-dark">
              {!isLoggedIn ? (
                <li><Link onClick={() => setIsMobileMenuOpen(false)} href="/login" className="text-darkdeep1 font-medium hover:text-secondaryColor dark:text-whiteColor">My Account / Login</Link></li>
              ) : (
                <li><button onClick={handleLogout} className="text-red-500 font-medium hover:text-red-700 w-full text-left">Log Out</button></li>
              )}
            </ul>
          </div>
          <ul className="flex gap-6 items-center">
            <li><Link href="#"><i className="icofont-facebook text-fb-color dark:text-whiteColor"></i></Link></li>
            <li><Link href="#"><i className="icofont-twitter text-twiter-color dark:text-whiteColor"></i></Link></li>
            <li><Link href="#"><i className="icofont-instagram dark:text-whiteColor"></i></Link></li>
          </ul>
        </div>
      </div>
      
      {isMobileMenuOpen && (
        <div onClick={() => setIsMobileMenuOpen(false)} className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" />
      )}
    </header>
  );
}