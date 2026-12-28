"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import VideoModal from "../../../components/VideoModal";

// --- Backend Arayüzleri ---
interface CourseCategory {
  id?: number;
  name: string;
  slug?: string;
}

interface CourseSectionItem {
  id: number;
  title: string;
  item_type: string;
  duration: number;
  is_preview: boolean;
  video_url: string;
}

interface CourseSection {
  id: number;
  title: string;
  order: number;
  items: CourseSectionItem[];
}

interface User {
  id?: number;
  username?: string;
  first_name?: string;
  last_name?: string;
  profile_image?: string | null;
}

interface Review {
  id: number;
  user: User;
  rating: number;
  comment: string;
  created_at: string;
}

interface CourseComment {
  id: number;
  name: string;
  email: string;
  website: string | null;
  message: string;
  user_profile_image?: string | null;
  created_at: string;
  parent: number | null;
  replies?: CourseComment[];
}

interface CourseDetail {
  id: number;
  category: CourseCategory | string | any;
  instructor_name: string;
  sections: CourseSection[];
  formatted_duration: string;
  reviews: Review[];
  course_comments: CourseComment[];
  title: string;
  slug: string;
  thumbnail: string | null;
  lesson_count: number;
  duration: number | string;
  price: string;
  old_price: string;
  is_free: boolean;
  rating: string | number;
  review_count: number;
  created_at: string;
  updated_at: string;
  description: string;
  outcomes: string;
  requirements: string;
  tags?: string[];
  level: string;
  language: string;
  last_update: string;
  instructor: User;
  discount_percentage?: string;
  enrolled_students?: number;
  course_level?: string;
}

export default function CourseDetailsPage() {
  const params = useParams();
  const slug = params?.slug;

  const [course, setCourse] = useState<CourseDetail | null>(null);
  const [popularCourses, setPopularCourses] = useState<any[]>([]);
  const [authorCourses, setAuthorCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Etkileşim State'leri
  const [activeTab, setActiveTab] = useState<"curriculum" | "description" | "reviews" | "instructor">("curriculum");
  const [openSectionId, setOpenSectionId] = useState<number | null>(0);

  // Yorum (Comment) Formu State'leri
  const [commentData, setCommentData] = useState({ name: "", email: "", website: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState({ text: "", type: "" });

  // İnceleme (Review) Formu State'leri
  const [reviewData, setReviewData] = useState({ rating: 5, comment: "" });
  const [isReviewSubmitting, setIsReviewSubmitting] = useState(false);
  const [reviewMsg, setReviewMsg] = useState({ text: "", type: "" });

  useEffect(() => {
    if (!slug) return;

    const fetchAllData = async () => {
      try {

        // 1. Kurs Detayını Çek
        const resCourse = await fetch(`${API_BASE_URL}/api/v1/courses/${slug}/`);
        if (!resCourse.ok) throw new Error("Course not found");
        const courseData = await resCourse.json();
        setCourse(courseData);


        // 2. Popüler Kursları ve Eğitmenin Diğer Kurslarını Çek
        const resCourses = await fetch(`${API_BASE_URL}/api/v1/courses/`);
        if (resCourses.ok) {
          const allCoursesData = await resCourses.json();
          const list = allCoursesData.results ? allCoursesData.results : allCoursesData;
          
          setPopularCourses(list.slice(0, 3)); 
          
          // Eğitmenin diğer kursları (Mevcut kursu hariç tutarak)
          const otherCourses = list.filter((c: any) => 
            c.id !== courseData.id && 
            ((c.instructor_name && c.instructor_name === courseData.instructor_name) || 
             (c.instructor?.id && c.instructor?.id === courseData.instructor?.id))
          );
          setAuthorCourses(otherCourses.slice(0, 4)); // Slider için max 4 kurs al
        }
      } catch (error: any) {
        setErrorMsg(error.message || "Bir hata oluştu");
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, [slug]);

  // Yıldızsız Düz Yorum Ekleme (Comment)
  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage({ text: "", type: "" });

    try {
      const token = localStorage.getItem("token");
      const headers: HeadersInit = { "Content-Type": "application/json" };
      if (token) headers["Authorization"] = `Token ${token}`;

      const payload: any = {
        name: commentData.name,
        email: commentData.email,
        message: commentData.message,
      };

      if (commentData.website && commentData.website.trim() !== "") {
        let finalWebsite = commentData.website.trim();
        if (!/^https?:\/\//i.test(finalWebsite)) {
          finalWebsite = `https://${finalWebsite}`;
        }
        payload.website = finalWebsite;
      }

      if (course?.id) {
        payload.course = course.id; 
        payload.course_id = course.id; 
      }

      const res = await fetch(`${API_BASE_URL}/api/v1/add-comment/`, {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });

      if (res.ok || res.status === 201) {
        const newComment = await res.json();
        setSubmitMessage({ text: "Yorumunuz başarıyla eklendi!", type: "success" });
        setCommentData({ name: "", email: "", website: "", message: "" });
        if (course) {
          setCourse({ ...course, course_comments: [newComment, ...(course.course_comments || [])] });
        }
      } else {
        setSubmitMessage({ text: "Yorum eklenirken bir hata oluştu.", type: "error" });
      }
    } catch (error) {
      setSubmitMessage({ text: "Bağlantı hatası yaşandı.", type: "error" });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Yıldızlı İnceleme Ekleme (Review)
  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsReviewSubmitting(true);
    setReviewMsg({ text: "", type: "" });

    try {
      const token = localStorage.getItem("token");
      const headers: HeadersInit = { "Content-Type": "application/json" };
      if (token) headers["Authorization"] = `Token ${token}`;

      const payload = {
        course: course?.id,
        course_id: course?.id,
        rating: reviewData.rating,
        comment: reviewData.comment
      };

      const res = await fetch(`${API_BASE_URL}/api/v1/add-review/`, {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });

      if (res.ok || res.status === 201) {
        const newReview = await res.json();
        setReviewMsg({ text: "İncelemeniz başarıyla eklendi!", type: "success" });
        setReviewData({ rating: 5, comment: "" });
        if (course) {
          setCourse({ ...course, reviews: [newReview, ...(course.reviews || [])] });
        }
      } else {
        setReviewMsg({ text: "Giriş yapmanız gerekiyor olabilir veya bir hata oluştu.", type: "error" });
      }
    } catch (error) {
      setReviewMsg({ text: "Bağlantı hatası yaşandı.", type: "error" });
    } finally {
      setIsReviewSubmitting(false);
    }
  };

  // --- TS HATASI BURADA ÇÖZÜLDÜ: 'type' parametresi eklendi ---
  const getImageUrl = (url?: string | null, type: "main" | "sidebar" | "avatar" | "course" = "main") => {
    if (!url || typeof url !== "string" || url.trim() === "" || url === "string") {
      if (type === "sidebar") return "/assets/images/blog-details/blog-details__6.png";
      if (type === "avatar") return "/assets/images/teacher/teacher__1.png";
      if (type === "course") return "/assets/images/grid/grid_1.png";
      return "/assets/images/blog/blog_8.png";
    }
    if (url.startsWith("http")) return url;
    return `${API_BASE_URL}${url}`;
  };

  const formatDate = (dateString?: string) => {
    if (!dateString || dateString === "string") return "N/A";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", { year: 'numeric', month: 'short', day: 'numeric' });
    } catch {
      return dateString;
    }
  };

  // --- TS HATASI ÇÖZÜLDÜ: getCategoryName eklendi ---
  const getCategoryName = (cat: any) => {
    if (cat && typeof cat === "object" && cat.name) return cat.name;
    if (typeof cat === "string") return cat;
    return "Education";
  };

  // PEMBE YILDIZLAR İÇİN: secondaryColor
  const renderStars = (ratingVal: string | number) => {
    const num = Math.round(Number(ratingVal) || 0);
    return (
      <div className="text-secondaryColor leading-1.8 inline-flex items-center gap-1">
        {[1, 2, 3, 4, 5].map(star => (
          <i key={star} className={`icofont-star text-size-15 ${star <= num ? "" : "text-lightGrey6"}`}></i>
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-white dark:bg-bodyBg-dark z-50 fixed top-0 left-0 w-full">
        <div className="w-90px h-90px border-5px border-t-blue border-r-blue border-b-blue-light border-l-blue-light rounded-full animate-spin-infinit"></div>
      </div>
    );
  }

  if (errorMsg || !course) {
    return (
      <main className="bg-transparent py-20 text-center flex flex-col items-center justify-center h-[60vh]">
        <i className="icofont-warning text-6xl text-red-500 mb-4"></i>
        <h1 className="text-3xl font-bold text-blackColor dark:text-whiteColor mb-4">Kurs Bulunamadı veya Hata Oluştu</h1>
        <p className="text-gray-500 mb-6">{errorMsg}</p>
        <Link href="/course-list" className="bg-primaryColor text-white px-6 py-2 rounded-md hover:bg-opacity-90 transition-all">Kurslara Dön</Link>
      </main>
    );
  }

  const courseImage = getImageUrl(course.thumbnail);
  const formattedDate = formatDate(course.last_update || course.updated_at);
  const firstVideoUrl = course.sections?.[0]?.items?.find(item => item.item_type === "video")?.video_url || "https://www.youtube.com/watch?v=vHdclsdkp28";

  let discountText = course.discount_percentage || "";
  if (!discountText && course.old_price && course.old_price !== "0" && course.price && course.price !== "0.00") {
    const oldP = parseFloat(course.old_price);
    const newP = parseFloat(course.price);
    if (oldP > newP) discountText = `${Math.round(((oldP - newP) / oldP) * 100)}% OFF`;
  }

  const tabButtonClass = (tabName: string) => {
    const isActive = activeTab === tabName;
    return `relative p-10px md:px-25px md:py-15px lg:py-3 2xl:py-15px 2xl:px-45px shadow-overview-button flex items-center transition-all duration-300 font-semibold rounded ${
      isActive 
        ? "bg-primaryColor text-whiteColor is-checked" 
        : "bg-whiteColor text-blackColor hover:bg-primaryColor hover:text-whiteColor dark:bg-whiteColor-dark dark:text-blackColor-dark dark:hover:bg-primaryColor dark:hover:text-whiteColor"
    }`;
  };

  return (
    <main className="bg-transparent">
      {/* Banner Section */}
      <section>
        <div className="bg-lightGrey10 dark:bg-lightGrey10-dark relative z-0 overflow-y-visible py-50px md:py-20 lg:py-100px 2xl:pb-150px 2xl:pt-40.5">
          <div>
            <img className="absolute left-0 bottom-0 md:left-3.5 lg:left-12.5 lg:bottom-5 2xl:left-[165px] 2xl:bottom-[60px] animate-move-var z-10" src="/assets/images/herobanner/herobanner__1.png" alt="" />
            <img className="absolute left-0 top-0 lg:left-12.5 lg:top-[100px] animate-spin-slow" src="/assets/images/herobanner/herobanner__2.png" alt="" />
            <img className="absolute right-[30px] top-0 md:right-10 lg:right-[575px] 2xl:top-20 animate-move-var2 opacity-50 hidden md:block" src="/assets/images/herobanner/herobanner__3.png" alt="" />
            <img className="absolute right-[30px] top-[212px] md:right-10 md:top-[157px] lg:right-[45px] lg:top-[100px] animate-move-hor" src="/assets/images/herobanner/herobanner__5.png" alt="" />
          </div>
          <div className="container">
            <div className="text-center">
              <h1 className="text-3xl md:text-size-40 2xl:text-size-55 font-bold text-blackColor dark:text-blackColor-dark mb-7 md:mb-6 pt-3 capitalize">
                Course Details
              </h1>
              <ul className="flex gap-1 justify-center">
                <li>
                  <Link href="/" className="text-lg text-blackColor2 dark:text-blackColor2-dark hover:text-primaryColor transition-all">
                    Home <i className="icofont-simple-right" />
                  </Link>
                </li>
                <li>
                  <span className="text-lg text-blackColor2 dark:text-blackColor2-dark">Course Details</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Main Course Details */}
      <section>
        <div className="container py-10 md:py-50px lg:py-60px 2xl:py-100px">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-30px">
            
            {/* Left Content */}
            <div className="lg:col-start-1 lg:col-span-8 space-y-[35px]">
              <div data-aos="fade-up">
                
                <div className="overflow-hidden relative mb-5 rounded">
                  <img src={courseImage} alt={course.title} className="w-full object-cover max-h-[500px]" />
                </div>
                
                <div>
                  <div className="flex items-center justify-between flex-wrap gap-6 mb-30px" data-aos="fade-up">
                    <div className="flex items-center gap-6">
                      <button className="text-sm text-whiteColor bg-primaryColor border border-primaryColor px-26px py-0.5 leading-23px font-semibold hover:text-primaryColor hover:bg-whiteColor rounded inline-block dark:hover:bg-whiteColor-dark dark:hover:text-whiteColor transition-all">
                        Featured
                      </button>
                      <button className="text-sm text-whiteColor bg-secondaryColor border border-secondaryColor px-22px py-0.5 leading-23px font-semibold hover:text-secondaryColor hover:bg-whiteColor rounded inline-block dark:hover:bg-whiteColor-dark dark:hover:text-secondaryColor transition-all">
                        {getCategoryName(course.category)}
                      </button>
                    </div>
                    <div>
                      <p className="text-sm text-contentColor dark:text-contentColor-dark font-medium">
                        Last Update: <span className="text-blackColor dark:text-blackColor-dark">{formattedDate}</span>
                      </p>
                    </div>
                  </div>

                  <h4 className="text-size-32 md:text-4xl font-bold text-blackColor dark:text-blackColor-dark mb-15px leading-43px md:leading-14.5" data-aos="fade-up">
                    {course.title}
                  </h4>

                  <div className="flex gap-5 flex-wrap items-center mb-30px" data-aos="fade-up">
                    <div className="text-size-21 font-medium text-primaryColor font-inter leading-25px">
                      {course.is_free ? "Free" : `$${course.price}`}
                      {course.old_price && course.old_price !== "0.00" && <del className="text-sm text-lightGrey4 font-semibold ml-2">/ ${course.old_price}</del>}
                    </div>
                    <div className="flex items-center">
                      <div><i className="icofont-book-alt pr-5px text-primaryColor text-lg"></i></div>
                      <div><span className="text-sm text-black dark:text-blackColor-dark">{course.lesson_count || 0} Lesson</span></div>
                    </div>
                    <div className="text-start md:text-end flex items-center">
                      {renderStars(course.rating)}
                      <span className="text-xs text-lightGrey6 ml-1">({course.review_count || 0})</span>
                    </div>
                  </div>

                  {/* TAB BUTONLARI */}
                  <div className="tab course-details-tab">
                    <div className="tab-links flex flex-wrap md:flex-nowrap mb-30px rounded gap-2 md:gap-0.5">
                      <button onClick={() => setActiveTab('curriculum')} className={tabButtonClass('curriculum')}>
                        <i className="icofont-book-alt mr-2"></i> Curriculum
                      </button>
                      <button onClick={() => setActiveTab('description')} className={tabButtonClass('description')}>
                        <i className="icofont-paper mr-2"></i> Description
                      </button>
                      <button onClick={() => setActiveTab('reviews')} className={tabButtonClass('reviews')}>
                        <i className="icofont-star mr-2"></i> Reviews
                      </button>
                      <button onClick={() => setActiveTab('instructor')} className={tabButtonClass('instructor')}>
                        <i className="icofont-teacher mr-2"></i> Instructor
                      </button>
                    </div>

                    {/* TAB İÇERİKLERİ */}
                    <div className="tab-contents min-h-[300px]">
                      
                      {/* 1. CURRICULUM */}
                      {activeTab === 'curriculum' && (
                        <div className="block animate-fade-in-up">
                          <ul className="accordion-container curriculum">
                            {course.sections && course.sections.length > 0 ? (
                              course.sections.map((section, idx) => {
                                const isOpen = openSectionId === idx;
                                return (
                                  <li key={section.id || idx} className={`accordion mb-25px overflow-hidden ${isOpen ? 'active' : ''}`}>
                                    <div className={`bg-whiteColor border border-borderColor dark:bg-whiteColor-dark dark:border-borderColor-dark ${idx === 0 ? 'rounded-t-md' : (idx === course.sections.length - 1 ? 'rounded-b-md' : '')}`}>
                                      <div onClick={() => setOpenSectionId(isOpen ? null : idx)} className="cursor-pointer accordion-controller flex justify-between items-center text-xl text-headingColor font-bold w-full px-5 py-18px dark:text-headingColor-dark font-hind leading-[20px] select-none hover:bg-lightGrey10 dark:hover:bg-lightGrey10-dark transition-colors">
                                        <div className="flex items-center">
                                          <span>{section.title}</span>
                                        </div>
                                        <svg className={`transition-all duration-500 ${isOpen ? 'rotate-180' : 'rotate-0'}`} width="20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor">
                                          <path fillRule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"></path>
                                        </svg>
                                      </div>
                                      <div className={`accordion-content transition-all duration-500 ${isOpen ? 'h-auto opacity-100' : 'h-0 opacity-0 overflow-hidden'}`}>
                                        <div className="content-wrapper p-10px md:px-30px border-t border-borderColor dark:border-borderColor-dark">
                                          <ul>
                                            {section.items && section.items.map((item, iIdx) => (
                                              <li key={item.id || iIdx} className={`py-4 flex items-center justify-between flex-wrap border-borderColor dark:border-borderColor-dark ${iIdx !== 0 ? 'border-t' : ''}`}>
                                                <div>
                                                  <h4 className="text-blackColor dark:text-blackColor-dark leading-1 font-light flex items-center gap-2">
                                                    <i className={item.item_type === "video" ? "icofont-video-alt text-primaryColor" : "icofont-file-text text-secondaryColor"}></i>
                                                    <span className="font-medium">{item.item_type === "video" ? "Video :" : item.item_type === "quiz" ? "Quiz :" : "Document :"}</span> 
                                                    {item.title}
                                                  </h4>
                                                </div>
                                                <div className="text-contentColor dark:text-contentColor-dark text-sm flex items-center gap-3">
                                                  {item.item_type === "video" && (
                                                    <p><i className="icofont-clock-time text-blackColor dark:text-whiteColor"></i> {item.duration} mins</p>
                                                  )}
                                                  {!item.is_preview ? (
                                                    <p><i className="icofont-lock"></i></p>
                                                  ) : (
                                                    <span className="bg-primaryColor text-whiteColor text-xs px-3 py-1 rounded">Preview</span>
                                                  )}
                                                </div>
                                              </li>
                                            ))}
                                          </ul>
                                        </div>
                                      </div>
                                    </div>
                                  </li>
                                );
                              })
                            ) : (
                              <li className="p-5 border border-borderColor dark:border-borderColor-dark text-contentColor rounded">
                                Bu kurs için henüz müfredat eklenmemiştir.
                              </li>
                            )}
                          </ul>
                        </div>
                      )}

                      {/* 2. DESCRIPTION */}
                      {activeTab === 'description' && (
                        <div className="block animate-fade-in-up">
                          <h4 className="text-size-26 font-bold text-blackColor dark:text-blackColor-dark mb-15px !leading-14">
                            About This Course
                          </h4>
                          <div 
                            className="text-lg text-darkdeep4 mb-5 !leading-30px prose dark:prose-invert max-w-none" 
                            dangerouslySetInnerHTML={{ __html: course.description || "Açıklama bulunmuyor." }}
                          />
                          
                          {course.outcomes && (
                            <div className="mt-10">
                              <h4 className="text-2xl font-bold text-blackColor dark:text-blackColor-dark mb-15px !leading-38px">What you'll learn</h4>
                              <div className="text-contentColor dark:text-contentColor-dark text-sm md:text-base leading-loose prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: course.outcomes }}></div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* 3. REVIEWS & ADD A REVIEW */}
                      {activeTab === 'reviews' && (
                        <div className="block animate-fade-in-up">
                          
                          {/* İnceleme Ortalaması Alanı */}
                          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-x-30px gap-y-5">
                            <div className="lg:col-start-1 lg:col-span-4 px-10px py-30px bg-whiteColor dark:bg-whiteColor-dark shadow-review text-center rounded">
                              <p className="text-7xl font-extrabold text-blackColor dark:text-blackColor-dark leading-90px">
                                {Number(course.rating || 0).toFixed(1)}
                              </p>
                              {renderStars(course.rating)}
                              <p className="text-blackColor dark:text-blackColor-dark leading-26px font-medium mt-2">
                                ({course.review_count || 0} Reviews)
                              </p>
                            </div>
                            
                            <div className="lg:col-start-5 lg:col-span-8 px-15px">
                              <ul className="flex flex-col gap-y-3">
                                {[5, 4, 3, 2, 1].map((star) => (
                                  <li key={star} className="flex items-center text-blackColor dark:text-blackColor-dark">
                                    <div className="flex gap-1 w-6 items-center">
                                      <span>{star}</span>
                                      <i className="icofont-star text-secondaryColor"></i>
                                    </div>
                                    <div className="flex-grow relative mx-10px md:mr-10 lg:mr-10px">
                                      <span className="h-10px w-full bg-borderColor dark:bg-borderColor-dark rounded-full block"></span>
                                      <span className="absolute left-0 top-0 h-10px bg-secondaryColor rounded-full transition-all duration-500" style={{ width: star === 5 ? '80%' : star === 4 ? '50%' : '0%' }}></span>
                                    </div>
                                    <div><span>{star === 5 ? course.review_count : 0}</span></div>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {/* Müşteri İncelemeleri */}
                          <div className="mt-60px mb-10">
                            <h4 className="text-lg text-blackColor dark:text-blackColor-dark font-bold pl-2 before:w-0.5 relative before:h-[21px] before:bg-secondaryColor before:absolute before:bottom-[5px] before:left-0 leading-1.2 mb-25px">
                              Customer Reviews
                            </h4>
                            <ul>
                              {course.reviews && course.reviews.length > 0 ? (
                                course.reviews.map((rev) => (
                                  <li key={rev.id} className="flex gap-30px pt-35px border-t border-borderColor2 dark:border-borderColor2-dark">
                                    <div className="flex-shrink-0">
                                      <div><img src={getImageUrl(rev.user?.profile_image, "avatar")} alt="" className="w-20 h-20 md:w-25 md:h-25 rounded-full object-cover" /></div>
                                    </div>
                                    <div className="flex-grow">
                                      <div className="flex justify-between flex-wrap gap-2">
                                        <div>
                                          <h4><span className="text-lg font-semibold text-blackColor hover:text-secondaryColor dark:text-blackColor-dark leading-1.2">
                                            {rev.user?.first_name ? `${rev.user.first_name} ${rev.user.last_name}` : rev.user?.username || "Anonymous"}
                                          </span></h4>
                                          {renderStars(rev.rating)}
                                        </div>
                                        <div className="author__icon">
                                          <p className="text-xs md:text-sm font-bold text-blackColor dark:text-blackColor-dark leading-9 px-15px md:px-25px mb-5px border-2 border-borderColor2 dark:border-borderColor2-dark hover:border-secondaryColor dark:hover:border-secondaryColor rounded-full transition-all duration-300">
                                            {formatDate(rev.created_at)}
                                          </p>
                                        </div>
                                      </div>
                                      <p className="text-sm text-contentColor dark:text-contentColor-dark leading-23px mb-15px mt-2">
                                        {rev.comment}
                                      </p>
                                    </div>
                                  </li>
                                ))
                              ) : (
                                <li className="text-contentColor dark:text-contentColor-dark py-5 border-t border-borderColor2 dark:border-borderColor2-dark">
                                  Bu kurs için henüz bir değerlendirme yapılmamış.
                                </li>
                              )}
                            </ul>
                          </div>

                          {/* İnceleme Ekleme (Add a Review) Formu */}
                          <div className="p-5 md:p-50px mb-50px bg-lightGrey12 dark:bg-transparent dark:shadow-brand-dark rounded">
                            <h4 className="text-2xl font-bold text-blackColor dark:text-blackColor-dark mb-15px !leading-1.2" data-aos="fade-up">Add a Review</h4>
                            
                            <div className="flex gap-15px items-center mb-30px" data-aos="fade-up">
                              <h6 className="font-bold text-blackColor dark:text-blackColor-dark !leading-[19.2px]">Your Ratings:</h6>
                              <div className="text-secondaryColor leading-1.8 cursor-pointer flex gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <i 
                                    key={star} 
                                    onClick={() => setReviewData({ ...reviewData, rating: star })}
                                    className={`icofont-star transition-colors text-size-15 ${star <= reviewData.rating ? "text-secondaryColor" : "text-lightGrey6 hover:text-secondaryColor/50"}`}
                                  ></i>
                                ))}
                              </div>
                            </div>

                            {reviewMsg.text && (
                              <div className={`p-3 mb-4 rounded text-white font-medium ${reviewMsg.type === "error" ? "bg-red-500" : "bg-green-500"}`}>
                                {reviewMsg.text}
                              </div>
                            )}

                            <form className="pt-5" onSubmit={handleReviewSubmit} data-aos="fade-up">
                              <textarea 
                                required
                                value={reviewData.comment}
                                onChange={(e) => setReviewData({ ...reviewData, comment: e.target.value })}
                                placeholder="Type your comments...." 
                                className="w-full p-5 mb-8 bg-transparent text-sm text-blackColor dark:text-contentColor-dark bg-whiteColor dark:bg-whiteColor-dark border border-transparent dark:border-borderColor2-dark placeholder:text-placeholder rounded focus:outline-none focus:border-primaryColor transition-colors" 
                                cols={30} 
                                rows={6}
                              ></textarea>
                              <div className="mt-30px">
                                <button type="submit" disabled={isReviewSubmitting} className="text-size-15 text-whiteColor bg-primaryColor px-25px py-10px border border-primaryColor hover:text-primaryColor hover:bg-whiteColor inline-block rounded group dark:hover:text-whiteColor dark:hover:bg-whiteColor-dark">
                                  {isReviewSubmitting ? 'Submitting...' : 'Submit'}
                                </button>
                              </div>
                            </form>
                          </div>

                        </div>
                      )}

                      {/* 4. INSTRUCTOR */}
                      {activeTab === 'instructor' && (
                        <div className="block animate-fade-in-up">
                          <div className="p-5 md:p-30px lg:p-5 2xl:p-30px mb-30px flex flex-col md:flex-row shadow-autor rounded bg-white dark:bg-whiteColor-dark">
                            <div className="flex mb-30px mr-5 flex-shrink-0">
                              <img src={getImageUrl(course.instructor?.profile_image, "avatar")} alt={course.instructor_name} className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover shadow-sm" />
                            </div>
                            <div>
                              <div className="mb-3">
                                <h3 className="mb-7px"><span className="text-2xl font-bold text-blackColor2 dark:text-blackColor2-dark">{course.instructor_name || "Edurock Instructor"}</span></h3>
                                <p className="text-sm text-primaryColor font-semibold">Senior Instructor</p>
                              </div>
                              <p className="text-sm text-contentColor dark:text-contentColor-dark mb-15px leading-26px">
                                Hi, I am {course.instructor_name || "the instructor"}. I am passionate about teaching and helping students achieve their goals through high-quality education. Join my courses to learn new skills!
                              </p>
                              <div>
                                <ul className="flex gap-10px items-center">
                                  <li><Link href="#" className="w-35px h-35px flex items-center justify-center border border-borderColor2 text-contentColor hover:text-whiteColor hover:bg-primaryColor dark:text-contentColor-dark dark:hover:text-whiteColor dark:hover:bg-primaryColor dark:border-borderColor2-dark rounded transition-all duration-300"><i className="icofont-facebook"></i></Link></li>
                                  <li><Link href="#" className="w-35px h-35px flex items-center justify-center border border-borderColor2 text-contentColor hover:text-whiteColor hover:bg-primaryColor dark:text-contentColor-dark dark:hover:text-whiteColor dark:hover:bg-primaryColor dark:border-borderColor2-dark rounded transition-all duration-300"><i className="icofont-youtube-play"></i></Link></li>
                                  <li><Link href="#" className="w-35px h-35px flex items-center justify-center border border-borderColor2 text-contentColor hover:text-whiteColor hover:bg-primaryColor dark:text-contentColor-dark dark:hover:text-whiteColor dark:hover:bg-primaryColor dark:border-borderColor2-dark rounded transition-all duration-300"><i className="icofont-instagram"></i></Link></li>
                                  <li><Link href="#" className="w-35px h-35px flex items-center justify-center border border-borderColor2 text-contentColor hover:text-whiteColor hover:bg-primaryColor dark:text-contentColor-dark dark:hover:text-whiteColor dark:hover:bg-primaryColor dark:border-borderColor2-dark rounded transition-all duration-300"><i className="icofont-twitter"></i></Link></li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                    </div>
                  </div>

                  {/* === TAGS VE PAYLAŞ BÖLÜMÜ === */}
                  <div className="flex justify-between items-center flex-wrap py-10 mb-10 border-y border-borderColor2 dark:border-borderColor2-dark gap-y-10px" data-aos="fade-up">
                    <div>
                      <ul className="flex flex-wrap gap-10px items-center">
                        <li><p className="text-lg md:text-size-22 leading-7 md:leading-30px text-blackColor dark:text-blackColor-dark font-bold">Category:</p></li>
                        <li><span className="px-2 py-5px md:px-3 md:py-9px text-contentColor text-size-11 md:text-xs font-medium uppercase border border-borderColor2 hover:text-whiteColor hover:bg-primaryColor hover:border-primaryColor dark:text-contentColor-dark dark:border-borderColor2-dark rounded transition-colors cursor-pointer">{getCategoryName(course.category)}</span></li>
                      </ul>
                    </div>
                    <div>
                      <ul className="flex gap-10px justify-center items-center">
                        <li><p className="text-lg md:text-size-22 leading-7 md:leading-30px text-blackColor dark:text-blackColor-dark font-bold">Share:</p></li>
                        <li><Link href="#" className="h-35px w-35px leading-35px md:w-38px md:h-38px md:leading-38px text-size-11 md:text-xs text-center border border-borderColor2 text-contentColor hover:text-whiteColor hover:bg-primaryColor dark:text-contentColor-dark rounded transition-colors"><i className="icofont-twitter" /></Link></li>
                        <li><Link href="#" className="h-35px w-35px leading-35px md:w-38px md:h-38px md:leading-38px text-size-11 md:text-xs text-center border border-borderColor2 text-contentColor hover:text-whiteColor hover:bg-primaryColor dark:text-contentColor-dark rounded transition-colors"><i className="icofont-facebook" /></Link></li>
                      </ul>
                    </div>
                  </div>

                  {/* === Orijinal CSS Yapısıyla "Author More Courses" === */}
                  <div className="mt-50px mb-30px" data-aos="fade-up">
                    <div className="flex items-center justify-between mb-10px">
                      <h4 className="text-3xl font-bold text-blackColor dark:text-blackColor-dark leading-1.2">Author More Courses</h4>
                      <Link href="/course-list" className="text-contentColor dark:text-contentColor-dark hover:text-primaryColor transition-colors">More Courses...</Link>
                    </div>
                    
                    {/* TS Hatasını (Cannot find name 'popCourse') Grid döngüsü kurarak çözdük */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-30px">
                      {authorCourses.length > 0 ? (
                        authorCourses.map((popCourse, idx) => (
                          <div key={popCourse.id || idx} className="w-full group grid-item filter1 filter3">
                            <div className="tab-content-wrapper sm:px-15px mb-30px">
                              <div className="p-15px bg-whiteColor shadow-brand dark:bg-darkdeep3-dark dark:shadow-brand-dark">
                                <div className="relative mb-4 overflow-hidden rounded">
                                  <Link href={`/course-details/${popCourse.slug}`} className="w-full">
                                    <img src={getImageUrl(popCourse.thumbnail)} alt={popCourse.title} className="w-full h-[240px] object-cover transition-all duration-300 group-hover:scale-110" />
                                  </Link>
                                  <div className="absolute left-0 top-1 flex justify-between w-full items-center px-2">
                                    <div>
                                      <p className="text-xs text-whiteColor px-4 py-[3px] bg-secondaryColor rounded font-semibold">{getCategoryName(popCourse.category)}</p>
                                    </div>
                                    <a className="text-white bg-black bg-opacity-15 rounded hover:bg-primaryColor" href="#"><i className="icofont-heart-alt text-base py-1 px-2"></i></a>
                                  </div>
                                </div>
                                <div>
                                  <div className="grid grid-cols-2 mb-15px">
                                    <div className="flex items-center">
                                      <div><i className="icofont-book-alt pr-5px text-primaryColor text-lg"></i></div>
                                      <div><span className="text-sm text-black dark:text-blackColor-dark">{popCourse.lesson_count || 0} Lesson</span></div>
                                    </div>
                                    <div className="flex items-center">
                                      <div><i className="icofont-clock-time pr-5px text-primaryColor text-lg"></i></div>
                                      <div><span className="text-sm text-black dark:text-blackColor-dark">{popCourse.duration || "0 hr"}</span></div>
                                    </div>
                                  </div>
                                  <Link href={`/course-details/${popCourse.slug}`} className="text-xl font-semibold text-blackColor mb-10px font-hind dark:text-blackColor-dark hover:text-primaryColor dark:hover:text-primaryColor line-clamp-2 min-h-[56px]">
                                    {popCourse.title}
                                  </Link>
                                  <div className="text-lg font-semibold text-primaryColor font-inter mb-4">
                                    {popCourse.is_free ? "Free" : `$${popCourse.price}`}
                                    {popCourse.old_price && popCourse.old_price !== "0.00" && <del className="text-sm text-lightGrey4 font-semibold ml-2">/ ${popCourse.old_price}</del>}
                                  </div>
                                  <div className="grid grid-cols-1 md:grid-cols-2 pt-15px border-t border-borderColor">
                                    <div>
                                      <a href="#" className="text-base font-bold font-hind flex items-center hover:text-primaryColor dark:text-blackColor-dark dark:hover:text-primaryColor">
                                        <img className="w-[30px] h-[30px] rounded-full mr-15px object-cover" src={getImageUrl(popCourse.instructor_image)} alt="" />
                                        <span className="flex truncate">{popCourse.instructor_name || "Instructor"}</span>
                                      </a>
                                    </div>
                                    <div className="text-start md:text-end">
                                      {renderStars(popCourse.rating)}
                                      <span className="text-xs text-lightGrey6 ml-1">({popCourse.review_count || 0})</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <>
                          {/* Eğitmenin kursu yoksa orijinal html tasarımdaki Statik Fallback */}
                          <div className="w-full group grid-item filter1 filter3">
                            <div className="tab-content-wrapper sm:px-15px mb-30px">
                              <div className="p-15px bg-whiteColor shadow-brand dark:bg-darkdeep3-dark dark:shadow-brand-dark">
                                <div className="relative mb-4 overflow-hidden rounded">
                                  <a href="#" className="w-full"><img src="/assets/images/grid/grid_1.png" alt="" className="w-full h-[240px] object-cover transition-all duration-300 group-hover:scale-110" /></a>
                                  <div className="absolute left-0 top-1 flex justify-between w-full items-center px-2">
                                    <div><p className="text-xs text-whiteColor px-4 py-[3px] bg-secondaryColor rounded font-semibold">Data & Tech</p></div>
                                    <a className="text-white bg-black bg-opacity-15 rounded hover:bg-primaryColor" href="#"><i className="icofont-heart-alt text-base py-1 px-2"></i></a>
                                  </div>
                                </div>
                                <div>
                                  <div className="grid grid-cols-2 mb-15px">
                                    <div className="flex items-center">
                                      <div><i className="icofont-book-alt pr-5px text-primaryColor text-lg"></i></div>
                                      <div><span className="text-sm text-black dark:text-blackColor-dark">23 Lesson</span></div>
                                    </div>
                                    <div className="flex items-center">
                                      <div><i className="icofont-clock-time pr-5px text-primaryColor text-lg"></i></div>
                                      <div><span className="text-sm text-black dark:text-blackColor-dark">1 hr 30 min</span></div>
                                    </div>
                                  </div>
                                  <a href="#" className="text-xl font-semibold text-blackColor mb-10px font-hind dark:text-blackColor-dark hover:text-primaryColor dark:hover:text-primaryColor">Foundation course to under stand about softwere</a>
                                  <div className="text-lg font-semibold text-primaryColor font-inter mb-4">$32.00 <del className="text-sm text-lightGrey4 font-semibold">/ $67.00</del><span className="ml-6"><del className="text-base font-semibold text-secondaryColor3">Free</del></span></div>
                                  <div className="grid grid-cols-1 md:grid-cols-2 pt-15px border-t border-borderColor">
                                    <div><a href="#" className="text-base font-bold font-hind flex items-center hover:text-primaryColor dark:text-blackColor-dark dark:hover:text-primaryColor"><img className="w-[30px] h-[30px] rounded-full mr-15px" src="/assets/images/grid/grid_small_1.jpg" alt="" /><span className="flex">Micle john</span></a></div>
                                    <div className="text-start md:text-end"><i className="icofont-star text-size-15 text-yellow"></i><i className="icofont-star text-size-15 text-yellow"></i><i className="icofont-star text-size-15 text-yellow"></i><i className="icofont-star text-size-15 text-yellow"></i><i className="icofont-star text-size-15 text-yellow"></i><span className="text-xs text-lightGrey6">(44)</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="w-full group grid-item filter1 filter3">
                            <div className="tab-content-wrapper sm:px-15px mb-30px">
                              <div className="p-15px bg-whiteColor shadow-brand dark:bg-darkdeep3-dark dark:shadow-brand-dark">
                                <div className="relative mb-4 overflow-hidden rounded">
                                  <a href="#" className="w-full"><img src="/assets/images/grid/grid_2.png" alt="" className="w-full h-[240px] object-cover transition-all duration-300 group-hover:scale-110" /></a>
                                  <div className="absolute left-0 top-1 flex justify-between w-full items-center px-2">
                                    <div><p className="text-xs text-whiteColor px-4 py-[3px] bg-yellow rounded font-semibold">Data & Tech</p></div>
                                    <a className="text-white bg-black bg-opacity-15 rounded hover:bg-primaryColor" href="#"><i className="icofont-heart-alt text-base py-1 px-2"></i></a>
                                  </div>
                                </div>
                                <div>
                                  <div className="grid grid-cols-2 mb-15px">
                                    <div className="flex items-center">
                                      <div><i className="icofont-book-alt pr-5px text-primaryColor text-lg"></i></div>
                                      <div><span className="text-sm text-black dark:text-blackColor-dark">23 Lesson</span></div>
                                    </div>
                                    <div className="flex items-center">
                                      <div><i className="icofont-clock-time pr-5px text-primaryColor text-lg"></i></div>
                                      <div><span className="text-sm text-black dark:text-blackColor-dark">1 hr 30 min</span></div>
                                    </div>
                                  </div>
                                  <a href="#" className="text-xl font-semibold text-blackColor mb-10px font-hind dark:text-blackColor-dark hover:text-primaryColor dark:hover:text-primaryColor">Foundation course to under stand about softwere</a>
                                  <div className="text-lg font-semibold text-primaryColor font-inter mb-4">$32.00 <del className="text-sm text-lightGrey4 font-semibold">/ $67.00</del><span className="ml-6"><del className="text-base font-semibold text-secondaryColor3">Free</del></span></div>
                                  <div className="grid grid-cols-1 md:grid-cols-2 pt-15px border-t border-borderColor">
                                    <div><a href="#" className="text-base font-bold font-hind flex items-center hover:text-primaryColor dark:text-blackColor-dark dark:hover:text-primaryColor"><img className="w-[30px] h-[30px] rounded-full mr-15px" src="/assets/images/grid/grid_small_1.jpg" alt="" /><span className="flex">Micle john</span></a></div>
                                    <div className="text-start md:text-end"><i className="icofont-star text-size-15 text-yellow"></i><i className="icofont-star text-size-15 text-yellow"></i><i className="icofont-star text-size-15 text-yellow"></i><i className="icofont-star text-size-15 text-yellow"></i><i className="icofont-star text-size-15 text-yellow"></i><span className="text-xs text-lightGrey6">(44)</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                  
                  <div className="pt-50px pb-15px border-t border-borderColor2 dark:border-borderColor2-dark" data-aos="fade-up">
                    <h4 className="text-size-26 font-bold text-blackColor dark:text-blackColor-dark mb-30px !leading-30px">
                      ({course.course_comments ? course.course_comments.length : 0}) Comment
                    </h4>
                    <ul>
                      {course.course_comments && course.course_comments.length > 0 ? (
                        course.course_comments.map((comment) => (
                          <li key={comment.id} className="flex gap-15px md:gap-30px mb-10 pb-5 border-b border-borderColor2 dark:border-borderColor2-dark last:border-0">
                            <div className="flex-shrink-0">
                              <div>
                                <img src={getImageUrl(comment.user_profile_image, "avatar")} alt="" className="w-14 h-14 md:w-20 md:h-20 rounded-full object-cover" />
                              </div>
                            </div>
                            <div className="flex-grow">
                              <div className="flex justify-between items-start flex-wrap gap-2">
                                <div>
                                  <h4 className="text-lg font-semibold text-blackColor dark:text-blackColor-dark leading-25px">{comment.name}</h4>
                                  <p className="text-xs font-medium text-contentColor dark:text-contentColor-dark leading-29px uppercase mb-5px">
                                    {formatDate(comment.created_at)}
                                  </p>
                                </div>
                                <div className="author__icon">
                                  {/* Orijinal Ok SVG İkonu */}
                                  <button type="button" className="group">
                                    <svg width="26" height="19" viewBox="0 0 26 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                      <path className="group-hover:fill-primaryColor dark:fill-whiteColor dark:group-hover:fill-primaryColor block transition-all duration-300" d="M5.91943 10.2031L12.1694 16.4531C13.3413 17.625 15.3726 16.8047 15.3726 15.125V12.3516C19.9819 12.5469 20.0991 13.5625 19.4351 15.8672C18.9272 17.5469 20.8413 18.9141 22.2866 17.9375C24.2788 16.5703 25.3726 14.8516 25.3726 12.3516C25.3726 6.76562 20.3726 5.67188 15.3726 5.47656V2.66406C15.3726 0.984375 13.3413 0.164062 12.1694 1.33594L5.91943 7.58594C5.17725 8.28906 5.17725 9.5 5.91943 10.2031ZM7.24756 8.875L13.4976 2.625V7.3125C18.1851 7.3125 23.4976 7.58594 23.4976 12.3516C23.4976 14.5391 22.3647 15.6328 21.2319 16.375C22.8335 11.0625 18.8491 10.4375 13.4976 10.4375V15.125L7.24756 8.875ZM0.919434 7.58594C0.177246 8.28906 0.177246 9.5 0.919434 10.2031L7.16943 16.4531C7.95068 17.2734 9.12256 17.1562 9.82568 16.4531L2.24756 8.875L9.82568 1.33594C9.12256 0.632812 7.95068 0.515625 7.16943 1.33594L0.919434 7.58594Z" fill="#121416"></path>
                                    </svg>
                                  </button>
                                </div>
                              </div>
                              <p className="text-sm text-contentColor dark:text-contentColor-dark leading-23px mt-2">
                                {comment.message}
                              </p>
                            </div>
                          </li>
                        ))
                      ) : (
                        <li className="text-contentColor dark:text-contentColor-dark py-5">İlk yorum yapan siz olun!</li>
                      )}
                    </ul>
                  </div>
                  
                  <div className="pt-50px" data-aos="fade-up">
                    <h4 className="text-size-26 font-bold text-blackColor dark:text-blackColor-dark mb-30px !leading-30px">Write your comment</h4>
                    
                    {submitMessage.text && (
                      <div className={`p-4 mb-6 rounded text-white font-medium ${submitMessage.type === "error" ? "bg-red-500" : "bg-green-500"}`}>
                        {submitMessage.text}
                      </div>
                    )}

                    <form className="pt-5" onSubmit={handleCommentSubmit}>
                      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-30px mb-10 gap-10">
                        <input 
                          type="text" 
                          placeholder="Enter your name*" 
                          required
                          value={commentData.name}
                          onChange={(e) => setCommentData({...commentData, name: e.target.value})}
                          className="w-full pl-5 bg-transparent text-sm focus:outline-none text-contentColor dark:text-contentColor-dark border border-borderColor2 dark:border-borderColor2-dark placeholder:text-placeholder placeholder:opacity-80 h-15 leading-15 font-medium rounded" 
                        />
                        <input 
                          type="email" 
                          placeholder="Enter your email*" 
                          required
                          value={commentData.email}
                          onChange={(e) => setCommentData({...commentData, email: e.target.value})}
                          className="w-full pl-5 bg-transparent text-sm focus:outline-none text-contentColor dark:text-contentColor-dark border border-borderColor2 dark:border-borderColor2-dark placeholder:text-placeholder placeholder:opacity-80 h-15 leading-15 font-medium rounded" 
                        />
                      </div>
                      <div className="mb-10">
                        <input 
                          type="text" 
                          placeholder="Website (Optional)" 
                          value={commentData.website}
                          onChange={(e) => setCommentData({...commentData, website: e.target.value})}
                          className="w-full pl-5 bg-transparent text-sm focus:outline-none text-contentColor dark:text-contentColor-dark border border-borderColor2 dark:border-borderColor2-dark placeholder:text-placeholder placeholder:opacity-80 h-15 leading-15 font-medium rounded" 
                        />
                      </div>
                      <textarea 
                        placeholder="Enter your Message*" 
                        required
                        value={commentData.message}
                        onChange={(e) => setCommentData({...commentData, message: e.target.value})}
                        className="w-full p-5 mb-2 bg-transparent text-sm text-contentColor dark:text-contentColor-dark border border-borderColor2 dark:border-borderColor2-dark rounded placeholder:text-placeholder focus:outline-none" 
                        cols={30} 
                        rows={8}
                      ></textarea>
                      <div className="mt-4 flex items-center gap-2">
                        <input type="checkbox" id="save-info" defaultChecked className="w-4 h-4 cursor-pointer accent-primaryColor" />
                        <label htmlFor="save-info" className="text-sm text-contentColor dark:text-contentColor-dark cursor-pointer select-none">
                          Save my name, email, and website in this browser for the next time I comment.
                        </label>
                      </div>
                      <div className="mt-30px">
                        <button 
                          type="submit" 
                          disabled={isSubmitting}
                          className={`text-size-15 text-whiteColor px-70px py-13px border inline-block rounded transition-all duration-300 ${isSubmitting ? 'bg-gray-400 border-gray-400 cursor-not-allowed' : 'bg-primaryColor border-primaryColor hover:text-primaryColor hover:bg-whiteColor dark:hover:bg-whiteColor-dark dark:hover:text-whiteColor'}`}
                        >
                          {isSubmitting ? 'Posting...' : 'Post a Comment'}
                        </button>
                      </div>
                    </form>
                  </div>

                </div>
              </div>
            </div>

            {/* Sidebar Right Content */}
            <div className="lg:col-start-9 lg:col-span-4 mt-10 lg:mt-0">
              <div className="flex flex-col">
                <div className="py-33px px-25px shadow-event mb-30px bg-whiteColor dark:bg-whiteColor-dark rounded-md border border-borderColor dark:border-borderColor-dark" data-aos="fade-up">
                  <div className="overflow-hidden relative mb-5 rounded">
                    <img src={courseImage} alt="" className="w-full object-cover max-h-[250px]" />
                    <div className="absolute top-0 right-0 left-0 bottom-0 flex items-center justify-center z-10">
                      <div>
                        <VideoModal videoUrl={firstVideoUrl} />
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between mb-5 items-center">
                    <div className="text-size-21 font-bold text-primaryColor font-inter leading-25px">
                      {course.is_free ? "Free" : `$${course.price}`}
                      {course.old_price && course.old_price !== "0.00" && <del className="text-sm text-lightGrey4 font-semibold ml-2">/ ${course.old_price}</del>}
                    </div>
                    {discountText && (
                      <div>
                        <span className="uppercase text-sm font-semibold text-secondaryColor2 leading-27px px-2 bg-whitegrey1 dark:bg-whitegrey1-dark rounded">{discountText}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="mb-5" data-aos="fade-up">
                    <button type="button" className="w-full text-size-15 text-whiteColor bg-primaryColor px-25px py-10px border mb-10px leading-1.8 border-primaryColor hover:text-primaryColor hover:bg-whiteColor inline-block rounded font-medium dark:hover:text-whiteColor dark:hover:bg-whiteColor-dark transition-all duration-300 shadow-md">Add To Cart</button>
                    <button type="button" className="w-full text-size-15 text-whiteColor bg-secondaryColor px-25px py-10px mb-10px leading-1.8 border border-secondaryColor hover:text-secondaryColor hover:bg-whiteColor inline-block rounded font-medium dark:hover:text-secondaryColor dark:hover:bg-whiteColor-dark transition-all duration-300 shadow-md">Buy Now</button>
                    <span className="text-size-13 text-contentColor dark:text-contentColor-dark leading-1.8 flex items-center justify-center mt-2"><i className="icofont-ui-rotation mr-1 text-primaryColor"></i> 45-Days Money-Back Guarantee</span>
                  </div>
                  
                  <ul>
                    <li className="flex items-center justify-between py-10px border-b border-borderColor dark:border-borderColor-dark">
                      <p className="text-sm font-medium text-contentColor dark:text-contentColor-dark flex items-center gap-2">Instructor:</p>
                      <p className="text-xs text-contentColor dark:text-contentColor-dark px-10px py-6px bg-borderColor dark:bg-borderColor-dark rounded-full leading-13px">{course.instructor_name || "Edurock"}</p>
                    </li>
                    <li className="flex items-center justify-between py-10px border-b border-borderColor dark:border-borderColor-dark">
                      <p className="text-sm font-medium text-contentColor dark:text-contentColor-dark flex items-center gap-2">Start Date:</p>
                      <p className="text-xs text-contentColor dark:text-contentColor-dark px-10px py-6px bg-borderColor dark:bg-borderColor-dark rounded-full leading-13px">{formattedDate}</p>
                    </li>
                    <li className="flex items-center justify-between py-10px border-b border-borderColor dark:border-borderColor-dark">
                      <p className="text-sm font-medium text-contentColor dark:text-contentColor-dark flex items-center gap-2">Duration:</p>
                      <p className="text-xs text-contentColor dark:text-contentColor-dark px-10px py-6px bg-borderColor dark:bg-borderColor-dark rounded-full leading-13px">{course.formatted_duration || `${course.duration}h`}</p>
                    </li>
                    <li className="flex items-center justify-between py-10px border-b border-borderColor dark:border-borderColor-dark">
                      <p className="text-sm font-medium text-contentColor dark:text-contentColor-dark flex items-center gap-2">Lectures:</p>
                      <p className="text-xs text-contentColor dark:text-contentColor-dark px-10px py-6px bg-borderColor dark:bg-borderColor-dark rounded-full leading-13px">{course.lesson_count || 0}</p>
                    </li>
                    <li className="flex items-center justify-between py-10px border-b border-borderColor dark:border-borderColor-dark">
                      <p className="text-sm font-medium text-contentColor dark:text-contentColor-dark flex items-center gap-2">Level:</p>
                      <p className="text-xs text-contentColor dark:text-contentColor-dark px-10px py-6px bg-borderColor dark:bg-borderColor-dark rounded-full leading-13px capitalize">{course.level || "Beginner"}</p>
                    </li>
                    <li className="flex items-center justify-between py-10px border-b border-borderColor dark:border-borderColor-dark">
                      <p className="text-sm font-medium text-contentColor dark:text-contentColor-dark flex items-center gap-2">Language:</p>
                      <p className="text-xs text-contentColor dark:text-contentColor-dark px-10px py-6px bg-borderColor dark:bg-borderColor-dark rounded-full leading-13px">{course.language || "English"}</p>
                    </li>
                    <li className="flex items-center justify-between py-10px border-b border-borderColor dark:border-borderColor-dark">
                      <p className="text-sm font-medium text-contentColor dark:text-contentColor-dark flex items-center gap-2">Certificate:</p>
                      <p className="text-xs text-contentColor dark:text-contentColor-dark px-10px py-6px bg-borderColor dark:bg-borderColor-dark rounded-full leading-13px">Yes</p>
                    </li>
                  </ul>
                  
                  <div className="mt-5 text-center" data-aos="fade-up">
                    <p className="text-sm text-contentColor dark:text-contentColor-dark leading-1.8 text-center mb-5px">More inquiry about course</p>
                    <a href="tel:+4733378901" className="w-full text-xl text-primaryColor bg-whiteColor px-25px py-10px mb-10px font-bold leading-1.8 border border-primaryColor hover:text-whiteColor hover:bg-primaryColor inline-block rounded group dark:bg-whiteColor-dark dark:hover:bg-primaryColor transition-all text-center">
                      <i className="icofont-phone"></i> +47 333 78 901
                    </a>
                  </div>
                </div>
                
                <div className="p-5 md:p-30px lg:p-5 2xl:p-30px mb-30px border border-borderColor dark:border-borderColor-dark rounded shadow-sm bg-white dark:bg-whiteColor-dark" data-aos="fade-up">
                  <h4 className="text-size-22 text-blackColor dark:text-blackColor-dark font-bold pl-2 before:w-0.5 relative before:h-[21px] before:bg-primaryColor before:absolute before:bottom-[5px] before:left-0 leading-30px mb-25px">
                    Popular Courses
                  </h4>
                  <ul className="flex flex-col gap-y-25px">
                    {popularCourses.length > 0 ? (
                      popularCourses.slice(0, 3).map((pop, idx) => (
                        <li key={idx} className="flex items-center">
                          <div className="w-[91px] h-auto mr-5 flex-shrink-0">
                            <Link href={`/course-details/${pop.slug}`} className="w-full">
                              <img src={getImageUrl(pop.thumbnail, "course")} alt="" className="w-full h-[65px] object-cover rounded" />
                            </Link>
                          </div>
                          <div className="flex-grow">
                            <h3 className="text-sm text-primaryColor font-medium leading-[17px]">{pop.is_free ? "Free" : `$${pop.price}`}</h3>
                            <Link href={`/course-details/${pop.slug}`} className="text-blackColor dark:text-blackColor-dark hover:text-primaryColor dark:hover:text-primaryColor font-semibold leading-22px line-clamp-2">{pop.title}</Link>
                          </div>
                        </li>
                      ))
                    ) : (
                      <p className="text-sm text-contentColor dark:text-contentColor-dark">No popular courses found.</p>
                    )}
                  </ul>
                </div>
                <div className="p-5 md:p-30px lg:p-5 2xl:p-30px mb-30px border border-borderColor2 dark:border-borderColor2-dark rounded" data-aos="fade-up">
                  <h4 className="text-size-22 text-blackColor dark:text-blackColor-dark font-bold pl-2 before:w-0.5 relative before:h-[21px] before:bg-primaryColor before:absolute before:bottom-[5px] before:left-0 leading-30px mb-25px">Get in Touch</h4>
                  <form className="space-y-5">
                    <input type="text" placeholder="Enter Name*" className="w-full text-contentColor leading-7 pb-10px bg-transparent focus:outline-none placeholder:text-placeholder placeholder:opacity-80 border-b border-borderColor2 dark:text-contentColor-dark dark:border-borderColor2-dark" />
                    <input type="email" placeholder="Enter your mail*" className="w-full text-contentColor leading-7 pb-10px bg-transparent focus:outline-none placeholder:text-placeholder placeholder:opacity-80 border-b border-borderColor2 dark:text-contentColor-dark dark:border-borderColor2-dark" />
                    <input type="text" placeholder="Message*" className="w-full text-contentColor leading-7 pb-10px bg-transparent focus:outline-none placeholder:text-placeholder placeholder:opacity-80 border-b border-borderColor2 dark:text-contentColor-dark dark:border-borderColor2-dark" />
                    <button type="button" className="text-size-15 text-whiteColor uppercase bg-primaryColor border border-primaryColor px-55px py-13px hover:text-primaryColor hover:bg-whiteColor rounded inline-block dark:hover:bg-whiteColor-dark dark:hover:text-whiteColor transition-all duration-300">Send Message</button>
                  </form>
                </div>

                <div className="p-5 md:p-30px lg:p-5 2xl:p-30px mb-30px border border-borderColor2 dark:border-borderColor2-dark rounded" data-aos="fade-up">
                  <h4 className="text-size-22 text-blackColor dark:text-blackColor-dark font-bold pl-2 before:w-0.5 relative before:h-[21px] before:bg-primaryColor before:absolute before:bottom-[5px] before:left-0 leading-30px mb-25px">Popular tag</h4>
                  <ul className="flex flex-wrap gap-x-5px gap-y-2">
                    {course?.tags && course.tags.length > 0 ? (
                      course.tags.map((tag, idx) => (
                        <li key={idx}><Link href="#" className="px-19px py-3px text-contentColor text-xs font-medium uppercase border border-borderColor2 hover:text-whiteColor hover:bg-primaryColor hover:border-primaryColor leading-30px dark:text-contentColor-dark dark:border-borderColor2-dark dark:hover:text-whiteColor dark:hover:bg-primaryColor dark:hover:border-primaryColor rounded transition-all duration-300 inline-block">{tag}</Link></li>
                      ))
                    ) : (
                      <>
                        <li><Link href="#" className="px-19px py-3px text-contentColor text-xs font-medium uppercase border border-borderColor2 hover:text-whiteColor hover:bg-primaryColor hover:border-primaryColor leading-30px dark:text-contentColor-dark dark:border-borderColor2-dark dark:hover:text-whiteColor dark:hover:bg-primaryColor dark:hover:border-primaryColor rounded transition-all duration-300 inline-block">Business</Link></li>
                        <li><Link href="#" className="px-19px py-3px text-contentColor text-xs font-medium uppercase border border-borderColor2 hover:text-whiteColor hover:bg-primaryColor hover:border-primaryColor leading-30px dark:text-contentColor-dark dark:border-borderColor2-dark dark:hover:text-whiteColor dark:hover:bg-primaryColor dark:hover:border-primaryColor rounded transition-all duration-300 inline-block">DESIGN</Link></li>
                        <li><Link href="#" className="px-19px py-3px text-contentColor text-xs font-medium uppercase border border-borderColor2 hover:text-whiteColor hover:bg-primaryColor hover:border-primaryColor leading-30px dark:text-contentColor-dark dark:border-borderColor2-dark dark:hover:text-whiteColor dark:hover:bg-primaryColor dark:hover:border-primaryColor rounded transition-all duration-300 inline-block">APPS</Link></li>
                        <li><Link href="#" className="px-19px py-3px text-contentColor text-xs font-medium uppercase border border-borderColor2 hover:text-whiteColor hover:bg-primaryColor hover:border-primaryColor leading-30px dark:text-contentColor-dark dark:border-borderColor2-dark dark:hover:text-whiteColor dark:hover:bg-primaryColor dark:hover:border-primaryColor rounded transition-all duration-300 inline-block">LANDING PAGE</Link></li>
                        <li><Link href="#" className="px-19px py-3px text-contentColor text-xs font-medium uppercase border border-borderColor2 hover:text-whiteColor hover:bg-primaryColor hover:border-primaryColor leading-30px dark:text-contentColor-dark dark:border-borderColor2-dark dark:hover:text-whiteColor dark:hover:bg-primaryColor dark:hover:border-primaryColor rounded transition-all duration-300 inline-block">DATA</Link></li>
                        <li><Link href="#" className="px-19px py-3px text-contentColor text-xs font-medium uppercase border border-borderColor2 hover:text-whiteColor hover:bg-primaryColor hover:border-primaryColor leading-30px dark:text-contentColor-dark dark:border-borderColor2-dark dark:hover:text-whiteColor dark:hover:bg-primaryColor dark:hover:border-primaryColor rounded transition-all duration-300 inline-block">BOOK</Link></li>
                      </>
                    )}
                  </ul>
                </div>

                
                {/* --- EKSİK OLAN KISIMLAR BİTİŞİ --- */}

              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}