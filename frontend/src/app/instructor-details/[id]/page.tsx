"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import CourseCard from "../../../components/CourseCard";

// Backend Swagger şemasına göre veri tipleri
interface Instructor {
  id: number;
  username: string;
  first_name: string;
  last_name: string;
  profile_image: string | null;
  course_count: number;
  biography: string | null;
  facebook_link: string | null;
  twitter_link: string | null;
  linkedin_link: string | null;
  website: string | null;
  expert?: string;
  average_rating?: number;
  review_count?: number;
}

interface Course {
  id: number;
  title: string;
  thumbnail: string | null;
  category: any; // String veya obje gelebilir
  category_name?: string;
  lesson_count: number;
  duration: string;
  price: string | number;
  instructor_id: number;
  instructor_name: string;
  instructor_image: string | null;
  sections?: any[];
}

export default function InstructorDetailsPage() {
  const params = useParams(); 
  const id = params?.id;
  
  const [instructor, setInstructor] = useState<Instructor | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        // 1. Eğitmenleri Çek ve ID ile Eşleşeni Bul
        const insRes = await fetch(`${API_BASE_URL}/api/v1/accounts/instructors/`);
        if (!insRes.ok) throw new Error("Eğitmenler getirilemedi.");
        const insList = await insRes.json();
        
        const targetIns = insList.find((i: Instructor) => i.id === Number(id));

        if (!targetIns) {
          throw new Error("Eğitmen bulunamadı veya silinmiş.");
        }
        
        setInstructor(targetIns);

        // 2. Kursları Çek ve Eğitmene Göre Filtrele
        try {
          const crsRes = await fetch(`${API_BASE_URL}/api/v1/courses/`);
          if (crsRes.ok) {
            const crsData = await crsRes.json();
            const coursesList = crsData.results ? crsData.results : crsData;
            
            const filtered = coursesList.filter((c: any) => 
              c.instructor === Number(id) || 
              c.instructor_id === Number(id) || 
              c.instructor?.id === Number(id) ||
              c.instructor_name?.includes(targetIns.username)
            );
            setCourses(filtered);
          }
        } catch (courseError) {
          console.error("Kurslar çekilirken hata:", courseError);
        }

      } catch (error: any) {
        setErrorMsg(error.message || "Bilgiler yüklenirken bir hata oluştu.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const getImageUrl = (url?: string | null, fallbackType: "avatar" | "course" = "avatar") => {
    if (!url) return fallbackType === "avatar" ? "/assets/images/team/team__4.png" : "/assets/images/grid/grid_1.png";
    if (url.startsWith("http") || url.startsWith("/")) return url;
    return `${API_BASE_URL}${url}`;
  };

  const renderStars = (ratingVal?: number) => {
    const num = Math.round(ratingVal || 5);
    return (
      <>
        {[1, 2, 3, 4, 5].map((star) => (
          <i key={star} className={`icofont-star text-size-15 ${star <= num ? "text-yellow" : "text-lightGrey6"}`} />
        ))}
      </>
    );
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-white dark:bg-bodyBg-dark z-50 fixed top-0 left-0 w-full">
        <div className="w-90px h-90px border-5px border-t-blue border-r-blue border-b-blue-light border-l-blue-light rounded-full animate-spin-infinit"></div>
      </div>
    );
  }

  if (errorMsg || !instructor) {
    return (
      <div className="flex flex-col h-[70vh] items-center justify-center text-center p-5">
        <div className="bg-red-500 rounded-full w-24 h-24 flex items-center justify-center mb-6">
          <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
        </div>
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Eyvah! Bir Sorun Var</h2>
        <p className="text-contentColor dark:text-contentColor-dark mb-6 text-lg">{errorMsg}</p>
        <Link href="/instructor" className="bg-[#5F2DED] text-white px-8 py-3 rounded text-lg font-medium hover:bg-opacity-90 transition-all">
          Geri Dön
        </Link>
      </div>
    );
  }

  const fullName = instructor.first_name && instructor.last_name 
    ? `${instructor.first_name} ${instructor.last_name}` 
    : instructor.username;

  return (
    <main className="bg-transparent">
      {/* banner section */}
      <section>
        <div className="bg-lightGrey10 dark:bg-lightGrey10-dark relative z-0 overflow-y-visible py-50px md:py-20 lg:py-100px 2xl:pb-150px 2xl:pt-40.5">
          {/* animated icons */}
          <div>
            <img className="absolute left-0 bottom-0 md:left-[14px] lg:left-[50px] lg:bottom-[21px] 2xl:left-[165px] 2xl:bottom-[60px] animate-move-var z-10" src="/assets/images/herobanner/herobanner__1.png" alt="" />
            <img className="absolute left-0 top-0 lg:left-[50px] lg:top-[100px] animate-spin-slow" src="/assets/images/herobanner/herobanner__2.png" alt="" />
            <img className="absolute right-[30px] top-0 md:right-10 lg:right-[575px] 2xl:top-20 animate-move-var2 opacity-50 hidden md:block" src="/assets/images/herobanner/herobanner__3.png" alt="" />
            <img className="absolute right-[30px] top-[212px] md:right-10 md:top-[157px] lg:right-[45px] lg:top-[100px] animate-move-hor" src="/assets/images/herobanner/herobanner__5.png" alt="" />
          </div>
          <div className="container">
            <div className="text-center">
              <h1 className="text-3xl md:text-size-40 2xl:text-size-55 font-bold text-blackColor dark:text-blackColor-dark mb-7 md:mb-6 pt-3 capitalize">
                Instructor Details
              </h1>
              <ul className="flex gap-1 justify-center">
                <li>
                  <Link href="/" className="text-lg text-blackColor2 dark:text-blackColor2-dark">
                    Home <i className="icofont-simple-right" />
                  </Link>
                </li>
                <li>
                  <span className="text-lg text-blackColor2 dark:text-blackColor2-dark">Instructor Details</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* instructor details section */}
      <section className="py-100px">
        <div className="container">
          {/* top section (Image & Info) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 pt-30px gap-x-30px">
            
            {/* instructor left (Image) */}
            <div className="lg:col-start-1 lg:col-span-4 relative z-0 mb-30px lg:mb-0 pb-0 md:pb-30px xl:pb-0 overflow-visible" data-aos="fade-up">
              <div className="tilt">
                <img src={getImageUrl(instructor.profile_image, "avatar")} alt={fullName} className="w-full aspect-[4/5] object-cover rounded-lg shadow-lg" />
                <img className="absolute top-0 left-[-30px] animate-move-hor z-[-1]" src="/assets/images/about/about_4.png" alt="" />
              </div>
            </div>

            {/* instructor right (Details & Courses) */}
            <div data-aos="fade-up" className="lg:col-start-5 lg:col-span-8">
              <div className="flex justify-between items-center flex-wrap md:flex-nowrap mb-6 gap-y-4">
                <div>
                  <h3 className="text-size-25 md:text-size-40 lg:text-3xl 2xl:text-size-40 leading-34px md:leading-13.5 lg:leading-11 2xl:leading-13.5 font-bold text-blackColor dark:text-blackColor-dark capitalize">
                    {fullName}
                  </h3>
                  <p className="text-sm md:text-base leading-7 text-contentColor dark:text-contentColor-dark capitalize">
                    {instructor.expert || "Professional Instructor"}
                  </p>
                </div>
                
                <div>
                  <p className="text-blackColor dark:text-blackColor-dark font-medium mb-1">Review:</p>
                  <div className="flex items-center">
                    {renderStars(instructor.average_rating)}
                    <span className="text-xs text-lightGrey6 ml-1">({instructor.review_count || 44})</span>
                  </div>
                </div>

                <div>
                  <p className="text-blackColor dark:text-blackColor-dark font-medium mb-1">Follow Us:</p>
                  <ul className="flex gap-13px text-base text-contentColor dark:text-contentColor-dark mt-1">
                    {instructor.facebook_link && (
                      <li><a className="hover:text-primaryColor transition-colors" href={instructor.facebook_link} target="_blank" rel="noreferrer"><i className="icofont-facebook" /></a></li>
                    )}
                    {instructor.twitter_link && (
                      <li><a className="hover:text-primaryColor transition-colors" href={instructor.twitter_link} target="_blank" rel="noreferrer"><i className="icofont-twitter" /></a></li>
                    )}
                    {instructor.linkedin_link && (
                      <li><a className="hover:text-primaryColor transition-colors" href={instructor.linkedin_link} target="_blank" rel="noreferrer"><i className="icofont-linkedin" /></a></li>
                    )}
                    {instructor.website && (
                      <li><a className="hover:text-primaryColor transition-colors" href={instructor.website} target="_blank" rel="noreferrer"><i className="icofont-globe" /></a></li>
                    )}
                    {!instructor.facebook_link && !instructor.twitter_link && !instructor.linkedin_link && !instructor.website && (
                      <li className="text-xs text-gray-500">Bağlantı Yok</li>
                    )}
                  </ul>
                </div>

                <div className="mt-4 md:mt-0">
                  <button className="text-sm md:text-size-15 text-whiteColor bg-primaryColor border border-primaryColor px-10 py-10px hover:text-primaryColor hover:bg-whiteColor rounded inline-block dark:hover:bg-whiteColor-dark dark:hover:text-whiteColor transition-all">
                    Follow
                  </button>
                </div>
              </div>

              {/* short bio */}
              <div className="pt-7 mt-30px border-t border-borderColor dark:border-borderColor-dark">
                <h4 className="text-xl text-blackColor dark:text-blackColor-dark font-semibold mb-3">Short Bio</h4>
                <p className="leading-7 text-contentColor dark:text-contentColor-dark whitespace-pre-wrap">
                  {instructor.biography || "Eğitmen henüz bir biyografi eklememiş. Detaylı bilgi için eğitmene ulaşabilirsiniz."}
                </p>
              </div>

              {/* other courses by this instructor (MOVED HERE) */}
              <div className="mt-12" data-aos="fade-up">
                <div className="mb-6">
                  <h4 className="text-2xl font-bold text-blackColor dark:text-blackColor-dark leading-1.2 capitalize">
                    Online Course
                  </h4>
                </div>
                
                {/* changed lg:grid-cols-3 to lg:grid-cols-2 for better fit in the right column */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-30px">
                  {courses.length > 0 ? (
                    courses.map((course) => {
                      // Obje gelme ihtimaline karşı category bilgisini güvenli ayıklıyoruz
                      let categoryDisplay = "Course";
                      if (course.category && typeof course.category === "object" && course.category.name) {
                        categoryDisplay = course.category.name;
                      } else if (typeof course.category === "string") {
                        categoryDisplay = course.category;
                      } else if (typeof course.category_name === "string") {
                        categoryDisplay = course.category_name;
                      }

                      return (
                        <CourseCard 
                          key={course.id}
                          image={getImageUrl(course.thumbnail, "course")} 
                          category={categoryDisplay} 
                          title={course.title} 
                          lessonCount={course.lesson_count || course.sections?.length || 0} 
                          duration={course.duration || "N/A"} 
                          price={course.price === "0.00" || !course.price ? "Free" : `$${course.price}`} 
                          oldPrice="" 
                          authorName={fullName} 
                          authorImage={getImageUrl(instructor.profile_image, "avatar")} 
                        />
                      );
                    })
                  ) : (
                    <div className="col-span-full py-8 text-center bg-lightGrey10 dark:bg-lightGrey10-dark rounded-lg">
                      <p className="text-contentColor dark:text-contentColor-dark text-lg font-medium">Bu eğitmenin henüz aktif bir kursu bulunmuyor.</p>
                    </div>
                  )}
                </div>
              </div>
              {/* end of courses section */}

            </div>
          </div>
        </div>
      </section>
    </main>
  );
}