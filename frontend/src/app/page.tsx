"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import BrandLogo from "../components/BrandLogo";
import CourseCard from "../components/CourseCard";
import StatCard from "../components/StatCard";
import SubjectCard from "../components/SubjectCard";
import PricingCard from "../components/PricingCard";
import MiniBlogCard from "../components/MiniBlogCard";
import TestimonialBlock from "../components/TestimonialBlock";

// Backend'den gelecek verilerin arayüzleri
interface Course {
  id: number;
  title: string;
  thumbnail: string | null;
  category: any;
  category_name?: string;
  lesson_count: number;
  duration: string;
  price: string | number;
  instructor_name: string;
  instructor_image: string | null;
}

interface Author {
  id: number;
  username: string;
  first_name: string;
  last_name: string;
  profile_image: string | null;
}

interface BlogCategory {
  name: string;
  slug: string;
}

interface Blog {
  id: number;
  title: string;
  slug: string;
  author: Author;
  category: BlogCategory;
  image: string | null;
  excerpt: string;
  content: string;
  comment_count: number;
  comments: string[];
  created_at: string;
}

export default function Home() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Kurs Filtreleme State'i
  const [activeFilter, setActiveFilter] = useState("See All");
  const [dynamicCategories, setDynamicCategories] = useState<string[]>([]);

  // Karanlık mod geçişi
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  // Backend Verilerini Çekme (Courses ve Blogs)
  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1. Kursları Çek
        const coursesRes = await fetch(`${API_BASE_URL}/api/v1/courses/`);
        if (coursesRes.ok) {
          const crsData = await coursesRes.json();
          const coursesList: Course[] = crsData.results ? crsData.results : crsData;
          setCourses(coursesList);
          setFilteredCourses(coursesList);

          // Gelen kurslardan benzersiz kategorileri çıkarıyoruz (Maksimum 4 tane UI bozulmasın diye)
          const uniqueCategories = Array.from(
            new Set(
              coursesList.map((c) => {
                if (c.category && typeof c.category === "object" && c.category.name) return c.category.name;
                return c.category || c.category_name || "General";
              })
            )
          ).filter(Boolean).slice(0, 4);
          
          setDynamicCategories(["See All", ...uniqueCategories]);
        }

        // 2. Blogları Çek (Doğru endpoint'i kullanarak)
        const blogsRes = await fetch(`${API_BASE_URL}/api/v1/blogs/posts/`);
        if (blogsRes.ok) {
          const blgData = await blogsRes.json();
          setBlogs(blgData.results ? blgData.results : blgData);
        }
      } catch (error) {
        console.error("Veriler çekilirken hata oluştu:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Kurs Filtreleme Fonksiyonu
  const handleFilterClick = (filter: string) => {
    setActiveFilter(filter);
    if (filter === "See All") {
      setFilteredCourses(courses);
    } else {
      const filtered = courses.filter((c) => {
        let catName = "General";
        if (c.category && typeof c.category === "object" && c.category.name) {
          catName = c.category.name;
        } else if (typeof c.category === "string") {
          catName = c.category;
        } else if (c.category_name) {
          catName = c.category_name;
        }
        return catName === filter;
      });
      setFilteredCourses(filtered);
    }
  };

  // Resim URL'lerini düzeltme fonksiyonu
  const getImageUrl = (url?: string | null, type: "course" | "avatar" | "blog" = "course") => {
    if (!url) {
      if (type === "avatar") return "/assets/images/grid/grid_small_1.jpg";
      if (type === "blog") return "/assets/images/blog/blog_1.png";
      return "/assets/images/grid/grid_1.png";
    }
    if (url.startsWith("http") || url.startsWith("/")) return url;
    return `${API_BASE_URL}${url}`;
  };

  // Tarih ayırma fonksiyonu (20 Oct formatı için)
  const formatDate = (dateString?: string) => {
    if (!dateString) return { day: "20", month: "Oct" };
    const date = new Date(dateString);
    return {
      day: date.getDate().toString().padStart(2, "0"),
      month: date.toLocaleString("en-US", { month: "short" }),
    };
  };

  return (
    <>
      <div>
        <div className="fixed-shadow left-[-250px]" />
        <div className="fixed-shadow right-[-250px]" />
      </div>

      {/* Theme Controller */}
      <div className="fixed top-[100px] 2xl:top-[300px] transition-all duration-300 right-[-50px] hover:right-0 z-[999]">
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="theme-controller w-[90px] h-10 bg-primaryColor dark:bg-whiteColor-dark rounded-l-lg2 text-whiteColor px-10px flex items-center dark:shadow-theme-controller"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="mr-10px w-5 block dark:hidden" viewBox="0 0 512 512">
            <path
              d="M160 136c0-30.62 4.51-61.61 16-88C99.57 81.27 48 159.32 48 248c0 119.29 96.71 216 216 216 88.68 0 166.73-51.57 200-128-26.39 11.49-57.38 16-88 16-119.29 0-216-96.71-216-216z"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={32}
            />
          </svg>
          <span className="text-base block dark:hidden">Dark</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="hidden mr-10px w-5 dark:block" viewBox="0 0 512 512">
            <path
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeMiterlimit={10}
              strokeWidth={32}
              d="M256 48v48M256 416v48M403.08 108.92l-33.94 33.94M142.86 369.14l-33.94 33.94M464 256h-48M96 256H48M403.08 403.08l-33.94-33.94M142.86 142.86l-33.94-33.94"
            />
            <circle cx={256} cy={256} r={80} fill="none" stroke="currentColor" strokeLinecap="round" strokeMiterlimit={10} strokeWidth={32} />
          </svg>
          <span className="text-base hidden dark:block text-blackColor-dark">Light</span>
        </button>
      </div>

      <main className="bg-transparent">
        {/* Banner Section */}
        <section>
          <div className="container2-xl bg-darkdeep1 pt-50px md:pt-20 pb-205px md:pb-35 rounded-2xl relative overflow-hidden shadow-brand">
            <div className="container grid grid-cols-1 lg:grid-cols-2 items-center">
              <div data-aos="fade-up">
                <h3 className="uppercase text-secondaryColor text-size-15 mb-5px md:mb-15px font-inter tracking-5px">EDUCATION SOLUTION</h3>
                <h1 className="text-3xl text-whiteColor md:text-6xl lg:text-size-50 2xl:text-6xl leading-10 md:leading-18 lg:leading-62px 2xl:leading-18 md:tracking-half lg:tracking-normal 2xl:tracking-half font-bold mb-15px">
                  Cloud-based LMS <br className="hidden md:block" /> Trusted by 1000+
                </h1>
                <p className="text-size-15 md:text-lg text-white font-medium mb-45px">
                  Lorem Ipsum is simply dummy text of the printing typesetting industry. Lorem Ipsum has been
                </p>
                <div>
                  <Link
                    href="/course-list"
                    className="text-sm md:text-size-15 font-semibold text-darkdeep2 bg-whiteColor border border-whiteColor px-5 md:px-30px py-3 md:py-4 hover:text-whiteColor hover:bg-darkblack rounded inline-block mr-6px md:mr-30px shadow-hero-action dark:bg-whiteColor-dark dark:hover:bg-whiteColor dark:text-whiteColor dark:hover:text-whiteColor-dark dark:border-none"
                  >
                    View Courses
                  </Link>
                  <Link href="/about" className="text-sm md:text-size-15 font-semibold text-whiteColor py-3 md:py-4 hover:text-secondaryColor inline-block">
                    Find out more <i className="icofont-long-arrow-right" />
                  </Link>
                </div>
              </div>
              <div data-aos="fade-up">
                <div className="tilt relative">
                  <img className="w-full" src="/assets/images/about/about_8.png" alt="" />
                  <img className="absolute left-0 top-0 lg:top-4 right-0 mx-auto" src="/assets/images/about/about_1.png" alt="" />
                </div>
              </div>
            </div>
            <div>
              <img className="absolute left-1/2 bottom-[15%] animate-spin-slow" src="/assets/images/register/register__2.png" alt="" />
              <img
                className="absolute left-[42%] sm:left-[65%] md:left-[42%] lg:left-[5%] top-[4%] sm:top-[1%] md:top-[4%] lg:top-[10%] animate-move-hor"
                src="/assets/images/herobanner/herobanner__6.png"
                alt=""
              />
              <img className="absolute right-[5%] bottom-[15%]" src="/assets/images/herobanner/herobanner__7.png" alt="" />
              <img className="absolute top-[5%] left-[45%]" src="/assets/images/herobanner/herobanner__7.png" alt="" />
            </div>
          </div>
        </section>

        {/* Brand Section */}
        <div data-aos="fade-up">
          <div className="container2-md flex flex-wrap items-center justify-center bg-white dark:bg-whiteColor-dark rounded-md mx-auto md:-translate-y-1/2 w-full shadow-brand relative z-10">
            <BrandLogo image="/assets/images/brand/brand_1.png" />
            <BrandLogo image="/assets/images/brand/brand_2.png" />
            <BrandLogo image="/assets/images/brand/brand_3.png" />
            <BrandLogo image="/assets/images/brand/brand_4.png" />
            <BrandLogo image="/assets/images/brand/brand_5.png" />
          </div>
        </div>

        {/* About & Counter Section */}
        <section>
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 pt-30px gap-x-30px">
              <div className="relative z-0 mb-30px lg:mb-0 pb-0 md:pb-30px xl:pb-0 overflow-visible" data-aos="fade-up">
                <div className="tilt">
                  <img className="md:ml-[70px]" src="/assets/images/about/about_2.png" alt="" />
                  <img className="absolute right-0 sm:right-[-17px] md:right-36 lg:right-4 bottom-[91px] md:bottom-0" src="/assets/images/about/about_3.png" alt="" />
                  <img className="absolute top-[-18px] left-[30px] animate-move-hor z-[-1]" src="/assets/images/about/about_4.png" alt="" />
                  <img className="absolute top-[30%] left-0 z-[-1]" src="/assets/images/about/about_11.png" alt="" />
                </div>
                <div className="px-10px py-3 md:py-25px border-l-4 border-primaryColor shadow-experience absolute bottom-0 left-0 bg-white dark:bg-whiteColor-dark animate-move-var w-[290px]">
                  <div className="counter flex items-center">
                    <p className="text-[40px] text-primaryColor font-bold uppercase pr-10px leading-1"><span>25</span>+</p>
                    <p className="text-blackColor dark:text-blackColor-dark font-bold leading-26px">YEARS EXPERIENCE JUST ACHIVED</p>
                  </div>
                </div>
              </div>
              <div data-aos="fade-up">
                <span className="text-sm font-semibold text-primaryColor bg-whitegrey3 px-6 py-5px mb-5 rounded-full inline-block">About Us</span>
                <h3 className="text-3xl md:text-size-45 leading-10 md:leading-2xl font-bold text-blackColor dark:text-blackColor-dark pb-25px">
                  Welcome to the <span className="relative after:w-full after:h-[7px] after:bg-secondaryColor after:absolute after:left-0 after:bottom-3 md:after:bottom-5 mx-1">Online</span> Learning Center
                </h3>
                <p className="text-sm md:text-base leading-7 text-contentColor dark:text-contentColor-dark mb-6 pl-3 border-l-2 border-primaryColor">
                  25+Contrary to popular belief, Lorem Ipsum is not simply random text roots in a piece of classical Latin literature from 45 BC
                </p>
                <ul className="space-y-5">
                  <li className="flex items-center group">
                    <i className="icofont-check px-2 py-2 text-primaryColor bg-whitegrey3 bg-opacity-40 group-hover:bg-primaryColor group-hover:text-white group-hover:opacity-100 mr-15px dark:bg-whitegrey1-dark" />
                    <p className="text-sm md:text-base font-medium text-blackColor dark:text-blackColor-dark">Lorem Ipsum is simply dummy</p>
                  </li>
                  <li className="flex items-center group">
                    <i className="icofont-check px-2 py-2 text-primaryColor bg-whitegrey3 bg-opacity-40 group-hover:bg-primaryColor group-hover:text-white group-hover:opacity-100 mr-15px dark:bg-whitegrey1-dark" />
                    <p className="text-sm md:text-base font-medium text-blackColor dark:text-blackColor-dark">Explore a variety of fresh educational teach</p>
                  </li>
                  <li className="flex items-center group">
                    <i className="icofont-check px-2 py-2 text-primaryColor bg-whitegrey3 bg-opacity-40 group-hover:bg-primaryColor group-hover:text-white group-hover:opacity-100 mr-15px dark:bg-whitegrey1-dark" />
                    <p className="text-sm md:text-base font-medium text-blackColor dark:text-blackColor-dark">Lorem Ipsum is simply dummy text of</p>
                  </li>
                </ul>
              </div>
            </div>

            {/* Stat Cards */}
            <div className="counter flex flex-wrap py-[70px] lg:py-20 gap-y-30px lg:gap-y-0">
              <StatCard image="/assets/images/counter/counter__1.png" number="27" suffix="+" text="Total Acheivment" />
              <StatCard image="/assets/images/counter/counter__2.png" number="145" suffix="+" text="TOTAL STUDENTS" />
              <StatCard image="/assets/images/counter/counter__3.png" number="10" suffix="k" text="TOTAL INSTRUCTOR" />
              <StatCard image="/assets/images/counter/counter__4.png" number="214" suffix="+" text="OVER THE WORLD" />
            </div>
          </div>
        </section>

        {/* Popular Subject Section */}
        <section className="bg-lightGrey10 dark:bg-lightGrey10-dark pt-50px pb-110px">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 pt-30px gap-x-30px">
              <div className="mb-30px lg:mb-0 pb-0 md:pb-30px xl:pb-0" data-aos="fade-up">
                <div className="relative">
                  <img className="absolute bottom-9 lg:bottom-[-50px] right-[50px] animate-move-hor" src="/assets/images/service/service__shape__1.png" alt="" />
                  <span className="text-sm font-semibold text-primaryColor bg-whitegrey3 px-6 py-5px mb-5 rounded-full inline-block">Populer Subject</span>
                  <h3 className="text-3xl md:text-size-35 2xl:text-size-38 3xl:text-size-42 leading-10 md:leading-45px 2xl:leading-50px 3xl:leading-2xl font-bold text-blackColor dark:text-blackColor-dark pb-25px">
                    Provide It &amp; Technol Subject For You
                  </h3>
                  <p className="text-sm md:text-base text-contentColor dark:text-contentColor-dark mb-10px 2xl:mb-50px">
                    Construction is a general term meaning the art and science to form systems organizations, and comes from Latin Construction is
                  </p>
                  <p className="text-sm md:text-base leading-7 text-contentColor dark:text-contentColor-dark mb-10 pl-3 border-l-[3px] border-secondaryColor">
                    Construction is a general term meaning the art and science to form systems organizations, and comes from Latin Construction is a organizations, and comes from Latin construction and Old
                  </p>
                  <Link href="#" className="text-size-15 text-whiteColor bg-secondaryColor px-25px py-10px border border-secondaryColor hover:text-secondaryColor hover:bg-whiteColor inline-block rounded dark:hover:bg-whiteColor-dark dark:hover:text-whiteColor">
                    Explore More <i className="icofont-long-arrow-right" />
                  </Link>
                </div>
              </div>
              <div className="relative z-0 overflow-visible">
                <div data-aos="fade-up">
                  <img className="absolute sm:block xl:left-1/4 z-[-1] top-6 animate-move-var" src="/assets/images/service/service__shape__bg__1.png" alt="" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-30px">
                  <SubjectCard title="Business Studies" description="Construction is a general term the art and science to form" link="/course-list" />
                  <div className="md:translate-y-[30px]"><SubjectCard title="Machine Learning" description="Construction is a general term the art and science to form" link="/course-list" /></div>
                  <SubjectCard title="Artist & Design" description="Construction is a general term the art and science to form" link="/course-list" />
                  <div className="md:translate-y-[30px]"><SubjectCard title="Web Development" description="Construction is a general term the art and science to form" link="/course-list" /></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ----------------- DİNAMİK COURSES BÖLÜMÜ ----------------- */}
        <section>
          <div className="pt-50px pb-10 md:pt-70px md:pb-50px lg:pt-20 2xl:pt-100px 2xl:pb-70px bg-whiteColor dark:bg-whiteColor-dark">
            <div className="filter-container container">
              <div className="flex gap-15px lg:gap-30px flex-wrap lg:flex-nowrap items-center">
                <div className="basis-full lg:basis-[500px]" data-aos="fade-up">
                  <span className="text-sm font-semibold text-primaryColor bg-whitegrey3 px-6 py-5px mb-5 rounded-full inline-block">Course List</span>
                  <h3 className="text-3xl md:text-[35px] lg:text-size-42 leading-[45px] 2xl:leading-[45px] md:leading-[50px] font-bold text-blackColor dark:text-blackColor-dark" data-aos="fade-up">
                    Perfect Online Course Your Carrer
                  </h3>
                </div>
                <div className="basis-full lg:basis-[700px]">
                  <ul className="filter-controllers flex flex-wrap sm:flex-nowrap justify-start lg:justify-end button-group filters-button-group" data-aos="fade-up">
                    {dynamicCategories.length > 0 ? (
                      dynamicCategories.map((cat, idx) => (
                        <li key={idx}>
                          <button 
                            onClick={() => handleFilterClick(cat)}
                            className={`pr-5 md:pr-10 lg:pr-17px 2xl:pr-10 font-medium transition-colors ${activeFilter === cat ? "text-primaryColor" : "text-contentColor dark:text-contentColor-dark hover:text-primaryColor dark:hover:text-primaryColor"}`}
                          >
                            {cat}
                          </button>
                        </li>
                      ))
                    ) : (
                      <li><button className="is-checked pr-5 md:pr-10 lg:pr-17px 2xl:pr-10 text-primaryColor font-medium">See All</button></li>
                    )}
                  </ul>
                </div>
              </div>
              <div className="container p-0 filter-contents flex flex-wrap sm:-mx-15px mt-7 lg:mt-10" data-aos="fade-up">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-30px w-full">
                  {loading ? (
                    <div className="col-span-full py-10 text-center">Kurslar yükleniyor...</div>
                  ) : filteredCourses.length > 0 ? (
                    filteredCourses.slice(0, 6).map((course) => {
                      let categoryDisplay = "Course";
                      if (course.category && typeof course.category === "object" && course.category.name) {
                        categoryDisplay = course.category.name;
                      } else if (typeof course.category === "string") {
                        categoryDisplay = course.category;
                      } else if (course.category_name) {
                        categoryDisplay = course.category_name;
                      }

                      return (
                        <CourseCard
                          key={course.id}
                          image={getImageUrl(course.thumbnail, "course")}
                          category={categoryDisplay}
                          title={course.title}
                          lessonCount={course.lesson_count || 0}
                          duration={course.duration || "N/A"}
                          price={course.price === "0.00" || !course.price ? "Free" : `$${course.price}`}
                          oldPrice=""
                          authorName={course.instructor_name || "Eğitmen"}
                          authorImage={getImageUrl(course.instructor_image, "avatar")}
                        />
                      );
                    })
                  ) : (
                    <div className="col-span-full py-10 text-center text-gray-500">Bu kategoride kurs bulunamadı.</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Registration Section */}
        <section className="bg-register bg-cover bg-center bg-no-repeat lg:mb-150px">
          <div className="overlay bg-blueDark bg-opacity-90 py-20 lg:pt-[90px] lg:pb-0 relative z-0">
            <div>
              <img className="absolute top-0 left-0 lg:left-[8%] 2xl:top-10 animate-move-hor block z-[-1]" src="/assets/images/register/register__1.png" alt="" />
              <img className="absolute top-1/2 left-3/4 md:left-2/3 lg:left-1/2 2xl:left-[8%] md:top animate-spin-slow block z-[-1]" src="/assets/images/register/register__2.png" alt="" />
              <img className="absolute top-20 lg:top-3/4 md:top-14 right-20 md:right-20 lg:right-[90%] animate-move-var block z-[-1]" src="/assets/images/register/register__3.png" alt="" />
            </div>
            <div className="container">
              <div className="grid grid-cols-1 lg:grid-cols-12 pt-30px gap-x-30px">
                <div className="mb-30px lg:mb-0 pb-0 md:pb-30px xl:pb-0 lg:col-start-1 lg:col-span-7" data-aos="fade-up">
                  <div className="relative">
                    <span className="text-sm font-semibold text-primaryColor bg-whitegrey3 px-6 py-5px mb-5 rounded-full inline-block">Registration</span>
                    <h3 className="text-3xl md:text-[35px] 2xl:text-size-42 leading-[45px] 2xl:leading-2xl font-bold text-whiteColor pb-25px">
                      Register Your <span className="relative after:w-full after:h-[7px] after:bg-secondaryColor after:absolute after:left-0 after:bottom-2 md:after:bottom-4 z-0 after:z-[-1]">Account</span>
                      Get free access to <span className="text-yellow1">60000 </span> online course
                    </h3>
                    <div className="flex gap-x-5 items-center">
                      <div>
                        <button className="lvideo relative w-15 h-15 md:h-20 md:w-20 lg:w-15 lg:h-15 2xl:h-70px 2xl:w-70px 3xl:h-20 3xl:w-20 bg-secondaryColor rounded-full flex items-center justify-center">
                          <span className="animate-buble absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 block w-[180px] h-[180px] border-secondaryColor rounded-full" />
                          <img src="/assets/images/icon/video.png" alt="" />
                        </button>
                      </div>
                      <div>
                        <p className="text-size-15 md:text-[22px] lg:text-lg 2xl:text-[22px] leading-6 md:leading-9 lg:leading-8 2xl:leading-9 font-semibold text-white">
                          Learn Something new &amp; Build Your Career From Anywhere In The World
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="overflow-visible lg:col-start-8 lg:col-span-5 relative z-1 lg:-mb-150px">
                  <form className="p-35px pt-10 bg-lightGrey10 dark:bg-lightGrey10-dark rounded shadow-experience" data-aos="fade-up">
                    <h3 className="text-xl text-blackColor dark:text-blackColor-dark font-semibold mb-5 font-inter">Fill Your Registration</h3>
                    <input type="text" placeholder="Your Name" className="w-full px-15px py-3 bg-lightGrey8 text-base mb-25px focus:outline-none" />
                    <div className="grid grid-cols-1 xl:grid-cols-2 xl:gap-x-30px">
                      <input type="email" placeholder="Email Address" className="w-full px-15px py-3 bg-lightGrey8 text-base mb-25px focus:outline-none" />
                      <input type="text" placeholder="Phone" className="w-full px-15px py-3 bg-lightGrey8 text-base mb-25px focus:outline-none" />
                    </div>
                    <input type="text" placeholder="Address" className="w-full px-15px py-3 bg-lightGrey8 text-base mb-25px focus:outline-none" />
                    <textarea placeholder="Comment" className="w-full px-15px pb-3 pt-5 bg-lightGrey8 text-base mb-25px h-[155px] placeholder:text-blackColor" cols={30} rows={10} defaultValue={""} />
                    <div>
                      <button type="button" className="text-size-15 text-whiteColor bg-primaryColor px-25px py-10px border border-primaryColor hover:text-primaryColor hover:bg-whiteColor inline-block rounded group dark:hover:text-whiteColor dark:hover:bg-whiteColor-dark">
                        Sign Up <i className="icofont-long-arrow-right group-hover:text-primaryColor" />
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Plan Section */}
        <section>
          <div className="container pt-90px pb-100px">
            <div className="mb-5 md:mb-10">
              <div className="relative" data-aos="fade-up">
                <div className="text-center"><span className="text-sm font-semibold text-primaryColor bg-whitegrey3 px-6 py-5px mb-5 rounded-full inline-block">Pricing Plan</span></div>
                <h3 className="text-3xl md:text-size-35 2xl:text-size-38 3xl:text-size-42 md:leading-45px 2xl:leading-50px 3xl:leading-2xl font-bold text-blackColor dark:text-blackColor-dark text-center">
                  Choose The Best Package <br /> For your Learning
                </h3>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-30px">
              <PricingCard
                title="Free" price="0" icon="/assets/images/icon/price__1.png"
                features={[{ text: "2 user", included: true }, { text: "Learning Scope", included: true }, { text: "Team collaboration", included: false }, { text: "Export HTML code", included: true }, { text: "Upload Your Logo", included: true }]}
              />
              <PricingCard
                title="BASIC" price="29" icon="/assets/images/icon/price__2.png" isSecondary={true}
                features={[{ text: "5 user", included: true }, { text: "Learning Scope", included: true }, { text: "Team collaboration", included: false }, { text: "Export HTML code", included: true }, { text: "Upload Your Logo", included: true }]}
              />
              <PricingCard
                title="PRO" price="59" icon="/assets/images/icon/price__3.png"
                features={[{ text: "2 user", included: true }, { text: "Learning Scope", included: true }, { text: "Team collaboration", included: false }, { text: "Export HTML code", included: true }, { text: "Upload Your Logo", included: true }]}
              />
            </div>
          </div>
        </section>

        {/* Testimonial Section */}
        <section className="bg-lightGrey10 dark:bg-lightGrey10-dark relative">
          <div>
            <img src="/assets/images/about/about_6.png" alt="" className="absolute top-[110px] left-[216px] animate-move-hor z-1" />
            <img src="/assets/images/about/about_7.png" alt="" className="absolute top-[360px] left-[162px] md:left-[262px] lg:left-[318px] 2xl:left-[162px] animate-spin-slow z-1" />
            <img src="/assets/images/about/about_9.png" alt="" className="absolute top-[430px] left-[156px] md:top-[630px] md:left-[476px] lg:top-[433px] lg:left-[196px] 2xl:top-[430px] 2xl:left-[156px] animate-move-var z-1" />
          </div>
          <div className="container pt-20 pb-20 2xl:pt-30 2xl:pb-90px">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-15">
              <div className="lg:col-start-1 lg:col-span-1 md:col-start-1 md:col-span-2" data-aos="fade-up">
                <div className="relative">
                  <span className="text-sm font-semibold text-primaryColor bg-whitegrey3 px-6 py-5px mb-5 rounded-full inline-block">Course List</span>
                  <h3 className="text-3xl md:text-size-35 2xl:text-size-38 3xl:text-size-42 leading-10 md:leading-45px 2xl:leading-50px 3xl:leading-2xl font-bold text-blackColor pb-25px dark:text-blackColor-dark">What They Say About us</h3>
                  <p className="text-sm md:text-base text-contentColor mb-5 2xl:mb-45px dark:text-contentColor-dark">Construction is a general term meaning the art and science to form systems organizations and comes from Latin Construction is</p>
                  <Link href="#" className="text-size-15 text-whiteColor bg-secondaryColor px-25px py-10px border border-secondaryColor hover:text-secondaryColor hover:bg-whiteColor inline-block rounded dark:hover:text-whiteColor dark:hover:bg-secondaryColor">
                    Explore More <i className="icofont-long-arrow-right" />
                  </Link>
                </div>
              </div>
              <TestimonialBlock text="The other hand we denounce righteou indg ation men who are so beguiled and demoraliz by the the mo ment.Dislike men who so development co" image="/assets/images/about/about_5.png" name="Robind Jon" role="Desginer TechBoot" />
              <TestimonialBlock text="The other hand we denounce righteou indg ation men who are so beguiled and demoraliz by the the mo ment.Dislike men who so development co" image="/assets/images/about/about_5.png" name="Robind Jon" role="Desginer TechBoot" />
            </div>
          </div>
        </section>

        {/* ----------------- DİNAMİK NEWS & BLOG BÖLÜMÜ ----------------- */}
        <section>
          <div className="container pt-100px pb-70px">
            <div className="mb-5 md:mb-10" data-aos="fade-up">
              <div className="relative">
                <div className="text-center"><span className="text-sm font-semibold text-primaryColor bg-whitegrey3 px-6 py-5px mb-5 rounded-full inline-block">News &amp; Blogs</span></div>
                <h3 className="text-3xl md:text-size-35 2xl:text-size-38 3xl:text-size-42 md:leading-45px 2xl:leading-50px 3xl:leading-2xl font-bold text-blackColor text-center dark:text-blackColor-dark">Leatest News &amp; Blog</h3>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-30px">
              {loading ? (
                <div className="col-span-full py-10 text-center">Bloglar yükleniyor...</div>
              ) : blogs.length > 0 ? (
                <>
                  {/* Big Blog (Listenin 1. Elemanı) */}
                  <div className="lg:col-start-1 lg:col-span-8 group shadow-blog rounded-md overflow-hidden" data-aos="fade-up">
                    <div className="overflow-hidden relative">
                      <Link href={`/blog-details/${blogs[0].slug || blogs[0].id}`} className="block">
                        <img src={getImageUrl(blogs[0].image, "blog")} alt={blogs[0].title} className="w-full h-[400px] object-cover group-hover:scale-110 transition-all duration-300" />
                      </Link>
                      <div className="text-base md:text-3xl leading-5 md:leading-9 font-semibold text-white px-15px py-5px md:px-6 md:py-2 bg-primaryColor rounded text-center absolute top-5 left-5 pointer-events-none">
                        {formatDate(blogs[0].created_at).day} <br /> {formatDate(blogs[0].created_at).month}
                      </div>
                    </div>
                    <div className="p-5 md:p-35px md:pt-10 bg-white dark:bg-whiteColor-dark">
                      <h3 className="text-2xl md:text-4xl leading-30px md:leading-45px font-bold text-blackColor hover:text-primaryColor pb-25px dark:text-blackColor-dark dark:hover:text-primaryColor line-clamp-2">
                        <Link href={`/blog-details/${blogs[0].slug || blogs[0].id}`}>{blogs[0].title}</Link>
                      </h3>
                      <p className="text-base text-contentColor dark:text-contentColor-dark mb-30px line-clamp-3">
                        {blogs[0].excerpt || blogs[0].content || "Detaylar için blog yazısına göz atın..."}
                      </p>
                      <div className="flex justify-between items-center flex-wrap gap-4">
                        <div className="flex items-center gap-3">
                          <img src={getImageUrl(blogs[0].author?.profile_image, "avatar")} alt="Author" className="w-11 h-11 rounded-full object-cover" />
                          <div className="text-sm md:text-lg text-darkdeep5 dark:text-darkdeep5-dark">
                            By: <span className="text-blackColor dark:text-blackColor-dark">
                              {blogs[0].author?.first_name && blogs[0].author?.last_name 
                                ? `${blogs[0].author.first_name} ${blogs[0].author.last_name}` 
                                : blogs[0].author?.username || "Admin"}
                            </span>
                          </div>
                        </div>
                        <div>
                          <ul className="flex gap-1">
                            <li><Link href="#" className="text-sm md:text-size-15 w-5 h-5 md:w-[39px] md:h-[39px] flex items-center justify-center border border-borderColor text-darkdeep4 hover:text-primaryColor dark:border-borderColor-dark rounded"><i className="icofont-facebook" /></Link></li>
                            <li><Link href="#" className="text-sm md:text-size-15 w-5 h-5 md:w-[39px] md:h-[39px] flex items-center justify-center border border-borderColor text-darkdeep4 hover:text-primaryColor dark:border-borderColor-dark rounded"><i className="icofont-youtube-play" /></Link></li>
                            <li><Link href="#" className="text-sm md:text-size-15 w-5 h-5 md:w-[39px] md:h-[39px] flex items-center justify-center border border-borderColor text-darkdeep4 hover:text-primaryColor dark:border-borderColor-dark rounded"><i className="icofont-instagram" /></Link></li>
                            <li><Link href="#" className="text-sm md:text-size-15 w-5 h-5 md:w-[39px] md:h-[39px] flex items-center justify-center border border-borderColor text-darkdeep4 hover:text-primaryColor dark:border-borderColor-dark rounded"><i className="icofont-twitter" /></Link></li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Mini Blogs (Listenin Geri Kalanı, Maksimum 3 Eleman) */}
                  <div className="lg:col-start-9 lg:col-span-4 flex flex-col gap-y-30px">
                    {blogs.slice(1, 4).map((blog) => (
                      <MiniBlogCard 
                        key={blog.id}
                        image={getImageUrl(blog.image, "blog")} 
                        day={formatDate(blog.created_at).day} 
                        month={formatDate(blog.created_at).month} 
                        title={blog.title} 
                        link={`/blog-details/${blog.slug || blog.id}`} 
                      />
                    ))}
                  </div>
                </>
              ) : (
                <div className="col-span-full py-10 text-center text-gray-500">Henüz yayınlanmış bir blog bulunmuyor.</div>
              )}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}