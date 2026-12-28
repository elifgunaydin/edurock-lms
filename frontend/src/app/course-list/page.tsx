"use client";

import { API_BASE_URL } from "@/lib/api";
import { useState, useEffect } from "react";
import Link from "next/link";
import CourseCard from "../../components/CourseCard";
import ListCourseCard from "../../components/ListCourseCard";

interface CourseCategory {
  id: number;
  name: string;
  slug: string;
}

interface Instructor {
  id: number;
  username: string;
  first_name: string;
  last_name: string;
  profile_image: string | null;
}

interface Course {
  id: number;
  title: string;
  slug: string;
  category: CourseCategory;
  instructor: Instructor;
  thumbnail: string | null;
  lesson_count: number;
  duration: string | number;
  price: string;
  old_price: string;
  is_free: boolean;
  rating: string;
}

export default function CoursesListPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  // Course List sayfasında olduğumuz için varsayılan görünümü 'list' yapıyoruz
  const [view, setView] = useState<'grid' | 'list'>('list'); 
  const [currentPage, setCurrentPage] = useState(1);
  const coursesPerPage = 6;

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/v1/courses/`);
        if (res.ok) {
          let data = await res.json();
          
          // ==========================================
          // TEST KODU: API'den sadece 1 kurs geliyorsa,
          // Sayfalamayı görebilmen için onu çoğaltıyoruz.
          // İleride backend'e kurs eklendiğinde bu IF bloğunu silebilirsin!
          // ==========================================
          if (data.length > 0 && data.length < 6) {
            const dummyCourses = [];
            for (let i = 0; i < 12; i++) {
              dummyCourses.push({ ...data[0], id: data[0].id + i, title: `${data[0].title} (Kopya ${i + 1})` });
            }
            data = dummyCourses;
          }

          setCourses(data);
        }
      } catch (error) {
        console.error("Failed to fetch courses:", error);
      }
    };
    fetchCourses();
  }, []);

  const getImageUrl = (url?: string | null, index: number = 0) => {
    if (!url || typeof url !== "string" || url.trim() === "" || url === "string") {
      const fallbackImages = [
        "/assets/images/grid/grid_1.png",
        "/assets/images/grid/grid_2.png",
        "/assets/images/grid/grid_3.png",
        "/assets/images/grid/grid_4.png",
        "/assets/images/grid/grid_5.png",
        "/assets/images/grid/grid_6.png",
      ];
      return fallbackImages[index % fallbackImages.length];
    }
    if (url.startsWith("http")) return url;
    const baseUrl = API_BASE_URL;
    return url.startsWith("/") ? `${baseUrl}${url}` : `${baseUrl}/${url}`;
  };

  const getAuthorName = (instructor?: Instructor) => {
    if (!instructor) return "Edurock Eğitmen";
    const fullName = `${instructor.first_name || ""} ${instructor.last_name || ""}`.trim();
    return fullName || instructor.username || "Edurock Eğitmen";
  };

  // --- SAYFALAMA (PAGINATION) MANTIĞI ---
  const indexOfLastCourse = currentPage * coursesPerPage;
  const indexOfFirstCourse = indexOfLastCourse - coursesPerPage;
  const currentCourses = courses.slice(indexOfFirstCourse, indexOfLastCourse);
  const totalPages = Math.ceil(courses.length / coursesPerPage);

  const paginate = (pageNumber: number) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
      window.scrollTo({ top: 400, behavior: 'smooth' }); // Sayfa değişince yumuşakça yukarı kaydır
    }
  };

  return (
    <main className="bg-transparent">
      <section>
        <div className="bg-lightGrey10 dark:bg-lightGrey10-dark relative z-0 overflow-y-visible py-50px md:py-20 lg:py-100px 2xl:pb-150px 2xl:pt-40.5">
          <div>
            <img className="absolute left-0 bottom-0 md:left-[14px] lg:left-[50px] lg:bottom-[21px] 2xl:left-[165px] 2xl:bottom-[60px] animate-move-var z-10" src="/assets/images/herobanner/herobanner__1.png" alt="" />
            <img className="absolute left-0 top-0 lg:left-[50px] lg:top-[100px] animate-spin-slow" src="/assets/images/herobanner/herobanner__2.png" alt="" />
            <img className="absolute right-[30px] top-0 md:right-10 lg:right-[575px] 2xl:top-20 animate-move-var2 opacity-50 hidden md:block" src="/assets/images/herobanner/herobanner__3.png" alt="" />
            <img className="absolute right-[30px] top-[212px] md:right-10 md:top-[157px] lg:right-[45px] lg:top-[100px] animate-move-hor" src="/assets/images/herobanner/herobanner__5.png" alt="" />
          </div>
          <div className="container">
            <div className="text-center">
              <h1 className="text-3xl md:text-size-40 2xl:text-size-55 font-bold text-blackColor dark:text-blackColor-dark mb-7 md:mb-6 pt-3">Courses List</h1>
              <ul className="flex gap-1 justify-center">
                <li>
                  <Link href="/" className="text-lg text-blackColor2 dark:text-blackColor2-dark">
                    Home <i className="icofont-simple-right" />
                  </Link>
                </li>
                <li><span className="text-lg text-blackColor2 dark:text-blackColor2-dark">Courses List</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div>
        <div className="container tab py-10 md:py-50px lg:py-60px 2xl:py-100px">
          <div className="courses-header flex justify-between items-center flex-wrap px-13px py-10px border border-borderColor dark:border-borderColor-dark mb-30px gap-y-5" data-aos="fade-up">
            <div>
              <p className="text-blackColor dark:text-blackColor-dark">
                Showing {courses.length > 0 ? indexOfFirstCourse + 1 : 0}–{Math.min(indexOfLastCourse, courses.length)} of {courses.length} Results
              </p>
            </div>
            <div className="flex items-center">
              <div className="tab-links transition-all duration-300 text-contentColor dark:text-contentColor-dark flex gap-11px">
                <button 
                  onClick={() => setView('grid')}
                  className={`inline-block hover:text-primaryColor ${view === 'grid' ? 'active text-primaryColor' : ''}`}
                >
                  <i className="icofont-layout" />
                </button>
                <button 
                  onClick={() => setView('list')}
                  className={`inline-block hover:text-primaryColor ${view === 'list' ? 'active text-primaryColor' : ''}`}
                >
                  <i className="icofont-listine-dots" />
                </button>
              </div>
              <div className="pl-50px sm:pl-20 pr-10px">
                <select className="text-blackColor bg-whiteColor py-3px pr-2 pl-3 rounded-md outline-none border-4 border-transparent focus:border-blue-light box-border">
                  <option value="Sort by New">Sort by New</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-30px">
            <div className="md:col-start-1 md:col-span-4 lg:col-span-3">
              <div className="flex flex-col">
                <div className="pt-30px pr-15px pl-10px pb-23px 2xl:pt-10 2xl:pr-25px 2xl:pl-5 2xl:pb-33px mb-30px border border-borderColor dark:border-borderColor-dark" data-aos="fade-up">
                  <h4 className="text-size-22 text-blackColor dark:text-blackColor-dark font-bold leading-30px mb-25px">Search here</h4>
                  <form className="w-full px-4 py-15px text-sm text-contentColor bg-lightGrey10 dark:bg-lightGrey10-dark dark:text-contentColor-dark flex justify-center items-center leading-26px">
                    <input type="text" placeholder="Search Produce" className="placeholder:text-placeholder bg-transparent focus:outline-none placeholder:opacity-80 w-full" />
                    <button type="button"><i className="icofont-search-1 text-base" /></button>
                  </form>
                </div>
                <div className="pt-30px pr-15px pl-10px pb-23px 2xl:pt-10 2xl:pr-25px 2xl:pl-5 2xl:pb-33px mb-30px border border-borderColor dark:border-borderColor-dark" data-aos="fade-up">
                  <h4 className="text-size-22 text-blackColor dark:text-blackColor-dark font-bold leading-30px mb-25px">Categories</h4>
                  <ul className="flex flex-col gap-y-4">
                    <li className="text-contentColor hover:text-contentColor-dark hover:bg-primaryColor text-sm font-medium px-13px py-2 border border-borderColor dark:border-borderColor-dark flex justify-between leading-7 transition-all duration-300">
                      <Link href="#">Education</Link> <Link href="#">{courses.length.toString().padStart(2, '0')}</Link>
                    </li>
                  </ul>
                </div>
                <div className="pt-30px pr-15px pl-10px pb-23px 2xl:pt-10 2xl:pr-25px 2xl:pl-5 2xl:pb-33px mb-30px border border-borderColor dark:border-borderColor-dark" data-aos="fade-up">
                  <h4 className="text-size-22 text-blackColor dark:text-blackColor-dark font-bold leading-30px mb-25px">Tag</h4>
                  <ul className="flex flex-col gap-y-23px">
                    <li className="text-primaryColor text-size-15 font-medium dark:text-contentColor-dark flex justify-between leading-26px group">
                      <Link href="#" className="w-full flex items-center gap-11px">
                        <span className="w-14px h-15px border border-primaryColor bg-primaryColor group-hover:border-primaryColor group-hover:bg-primaryColor" />
                        <span>Online Learning</span>
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="pt-30px pr-15px pl-10px pb-23px 2xl:pt-10 2xl:pr-25px 2xl:pl-5 2xl:pb-33px mb-30px border border-borderColor dark:border-borderColor-dark" data-aos="fade-up">
                  <h4 className="text-size-22 text-blackColor dark:text-blackColor-dark font-bold leading-30px mb-25px">Skill Level</h4>
                  <ul className="flex flex-col gap-y-10px">
                    <li className="text-contentColor text-size-15 font-medium hover:text-primaryColor dark:text-contentColor-dark flex justify-between leading-26px"><Link href="#" className="w-full">All Levels</Link></li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="md:col-start-5 md:col-span-8 lg:col-start-4 lg:col-span-9 space-y-[30px]">
              {courses.length === 0 ? (
                <div className="text-center py-10" data-aos="fade-up">
                  <p className="text-xl text-blackColor dark:text-whiteColor">Henüz eklenmiş bir kurs bulunmuyor.</p>
                </div>
              ) : (
                <div className="tab-contents">
                  
                  {/* GRID VIEW */}
                  {view === 'grid' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-30px transition-all duration-300">
                      {currentCourses.map((course, idx) => (
                        <CourseCard 
                          key={course.id}
                          slug={course.slug}
                          image={getImageUrl(course.thumbnail, idx)}
                          category={course.category?.name || "Education"}
                          title={course.title}
                          lessonCount={course.lesson_count || 0}
                          duration={String(course.duration) || "0h"}
                          price={course.is_free ? "Free" : `$${course.price}`}
                          oldPrice={course.old_price && course.old_price !== "0.00" ? `/ $${course.old_price}` : ""}
                          authorName={getAuthorName(course.instructor)}
                          authorImage={getImageUrl(course.instructor?.profile_image, idx)}
                        />
                      ))}
                    </div>
                  )}

                  {/* LIST VIEW */}
                  {view === 'list' && (
                    <div className="flex flex-col gap-30px transition-all duration-300">
                      {currentCourses.map((course, idx) => (
                        <ListCourseCard 
                          key={course.id}
                          slug={course.slug}
                          image={getImageUrl(course.thumbnail, idx)}
                          category={course.category?.name || "Education"}
                          title={course.title}
                          lessonCount={course.lesson_count || 0}
                          duration={String(course.duration) || "0h"}
                          price={course.is_free ? "Free" : `$${course.price}`}
                          oldPrice={course.old_price && course.old_price !== "0.00" ? `/ $${course.old_price}` : ""}
                          authorName={getAuthorName(course.instructor)}
                          authorImage={getImageUrl(course.instructor?.profile_image, idx)}
                        />
                      ))}
                    </div>
                  )}

                </div>
              )}

              {/* PAGINATION BUTTONS */}
              {totalPages > 1 && (
                <div>
                  <ul className="flex items-center justify-center gap-15px mt-60px mb-30px" data-aos="fade-up">
                    <li>
                      <button 
                        onClick={() => paginate(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="w-10 h-10 leading-10 md:w-50px md:h-50px text-center text-blackColor2 hover:text-whiteColor bg-whitegrey1 hover:bg-primaryColor dark:text-blackColor2-dark dark:hover:text-whiteColor dark:bg-whitegrey1-dark dark:hover:bg-primaryColor disabled:opacity-50 disabled:cursor-not-allowed rounded"
                      >
                        <i className="icofont-double-left"></i>
                      </button>
                    </li>
                    
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
                      <li key={number}>
                        <button 
                          onClick={() => paginate(number)}
                          className={`w-10 h-10 leading-10 md:w-50px md:h-50px text-center rounded transition-all duration-300 ${
                            currentPage === number 
                              ? 'text-whiteColor bg-primaryColor' 
                              : 'text-blackColor2 hover:text-whiteColor bg-whitegrey1 hover:bg-primaryColor dark:text-blackColor2-dark dark:bg-whitegrey1-dark'
                          }`}
                        >
                          {number}
                        </button>
                      </li>
                    ))}

                    <li>
                      <button 
                        onClick={() => paginate(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="w-10 h-10 leading-10 md:w-50px md:h-50px text-center text-blackColor2 hover:text-whiteColor bg-whitegrey1 hover:bg-primaryColor dark:text-blackColor2-dark dark:hover:text-whiteColor dark:bg-whitegrey1-dark dark:hover:bg-primaryColor disabled:opacity-50 disabled:cursor-not-allowed rounded"
                      >
                        <i className="icofont-double-right"></i>
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}