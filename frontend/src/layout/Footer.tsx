"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useState, useEffect } from "react";
import Link from "next/link";

interface RecentBlog {
  id: number;
  title: string;
  slug: string;
  image: string | null;
  created_at: string;
}

export default function Footer() {
  const [recentPosts, setRecentPosts] = useState<RecentBlog[]>([]);

  useEffect(() => {
    const fetchRecentPosts = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/v1/blogs/posts/`);
        if (response.ok) {
          const data = await response.json();
          // Eğer pagination varsa results array'ini al, yoksa doğrudan veriyi al ve ilk 3'ünü kes
          const blogs = data.results ? data.results : data;
          setRecentPosts(blogs.slice(0, 3));
        }
      } catch (error) {
        console.error("Footer: Blog yazıları çekilemedi", error);
      }
    };

    fetchRecentPosts();
  }, []);

  // Tarih formatlama (02 Apr 2024 gibi)
  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = date.toLocaleString('en-US', { month: 'short' });
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  };

  // Resim URL'ini düzeltme (Eğer API yarım url dönerse)
  const getImageUrl = (url?: string | null) => {
    if (!url || url === "string" || url.trim() === "") return "/assets/images/footer/footer__1.png"; // Fallback image
    if (url.startsWith("http")) return url;
    return `${API_BASE_URL}${url}`;
  };

  return (
    <footer className="bg-darkblack">
      <div className="container pt-65px pb-5 lg:pb-10">
        
        {/* ===================== FOOTER TOP / SUBSCRIPTION ===================== */}
        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-30px md:gap-y-0 items-center pb-45px border-b border-darkcolor">
            <div data-aos="fade-up">
              <h4 className="text-4xl md:text-size-25 lg:text-size-40 font-bold text-whiteColor leading-50px md:leading-10 lg:leading-16">
                Still You Need Our <span className="text-primaryColor">Support</span> ?
              </h4>
              <p className="text-whiteColor text-opacity-65">
                Don’t wait make a smart &amp; logical quote here. Its pretty easy.
              </p>
            </div>
            <div data-aos="fade-up">
              <form className="max-w-form-xl md:max-w-form-md lg:max-w-form-lg xl:max-w-form-xl 2xl:max-w-form-2xl bg-deepgray ml-auto rounded relative">
                <input
                  type="email"
                  placeholder="Enter your email here"
                  className="text-whiteColor h-62px pl-15px focus:outline-none border border-deepgray focus:border-whitegrey bg-transparent rounded w-full"
                />
                <button
                  type="button"
                  className="px-3 md:px-10px lg:px-5 bg-primaryColor hover:bg-deepgray text-xs lg:text-size-15 text-whiteColor border border-primaryColor block rounded absolute right-0 top-0 h-full transition-all duration-300"
                >
                  Subscribe Now
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* ===================== FOOTER MAIN ===================== */}
        <section>
          <div className="grid grid-cols-12 gap-30px md:gap-y-5 lg:gap-y-0 pt-60px pb-50px md:pt-30px md:pb-30px lg:pt-110px lg:pb-20">
            
            {/* Left */}
            <div className="col-start-1 col-span-12 md:col-span-6 lg:col-span-4 mr-30px" data-aos="fade-up">
              <h4 className="text-size-22 font-bold text-whiteColor mb-3">
                About us
              </h4>
              <p className="text-base lg:text-sm 2xl:text-base text-darkgray mb-30px leading-1.8 2xl:leading-1.8">
                Corporate clients and leisure travelers has been relying on
                Groundlink for dependable safe, and professional chauffeured car
                end service in major cities across World.
              </p>
              <div className="flex items-center">
                <div>
                  <i className="icofont-clock-time text-3xl text-whiteColor h-78px w-78px bg-primaryColor leading-78px mr-22px block text-center" />
                </div>
                <div>
                  <h6 className="text-lg text-whiteColor font-medium leading-29px">
                    OPENING HOURS
                  </h6>
                  <p className="text-sm text-whiteColor text-opacity-60 mb-1">
                    Mon - Sat (8.00 - 6.00)
                  </p>
                  <p className="text-sm text-whiteColor text-opacity-60">
                    Sunday - Closed
                  </p>
                </div>
              </div>
            </div>

            {/* Middle 1: Useful Links */}
            <div className="col-start-1 col-span-12 md:col-start-7 lg:col-start-5 md:col-span-6 lg:col-span-2" data-aos="fade-up">
              <h4 className="text-size-22 font-bold text-whiteColor mb-3">
                Useful Links
              </h4>
              <ul className="flex flex-col gap-y-3">
                <li>
                  <Link href="/about" className="text-darkgray relative hover:text-primaryColor after:transition-all after:duration-300 after:w-0 after:h-2px after:absolute after:bg-primaryColor hover:after:w-full after:bottom-0 after:left-0">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/instructor" className="text-darkgray relative hover:text-primaryColor after:transition-all after:duration-300 after:w-0 after:h-2px after:absolute after:bg-primaryColor hover:after:w-full after:bottom-0 after:left-0">
                    Teachers
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-darkgray relative hover:text-primaryColor after:transition-all after:duration-300 after:w-0 after:h-2px after:absolute after:bg-primaryColor hover:after:w-full after:bottom-0 after:left-0">
                    Partner
                  </Link>
                </li>
                <li>
                  <Link href="/course-details" className="text-darkgray relative hover:text-primaryColor after:transition-all after:duration-300 after:w-0 after:h-2px after:absolute after:bg-primaryColor hover:after:w-full after:bottom-0 after:left-0">
                    Room-Details
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-darkgray relative hover:text-primaryColor after:transition-all after:duration-300 after:w-0 after:h-2px after:absolute after:bg-primaryColor hover:after:w-full after:bottom-0 after:left-0">
                    Gallery
                  </Link>
                </li>
              </ul>
            </div>

            {/* Middle 2: Courses */}
            <div className="col-start-1 col-span-12 md:col-start-1 lg:col-start-7 md:col-span-6 lg:col-span-3 pl-0 2xl:pl-60px" data-aos="fade-up">
              <h4 className="text-size-22 font-bold text-whiteColor mb-3">
                Course
              </h4>
              <ul className="flex flex-col gap-y-3">
                <li>
                  <Link href="/course-list" className="text-darkgray relative hover:text-primaryColor after:transition-all after:duration-300 after:w-0 after:h-2px after:absolute after:bg-primaryColor hover:after:w-full after:bottom-0 after:left-0">
                    Ui Ux Design
                  </Link>
                </li>
                <li>
                  <Link href="/course-list" className="text-darkgray relative hover:text-primaryColor after:transition-all after:duration-300 after:w-0 after:h-2px after:absolute after:bg-primaryColor hover:after:w-full after:bottom-0 after:left-0">
                    Web Development
                  </Link>
                </li>
                <li>
                  <Link href="/course-list" className="text-darkgray relative hover:text-primaryColor after:transition-all after:duration-300 after:w-0 after:h-2px after:absolute after:bg-primaryColor hover:after:w-full after:bottom-0 after:left-0">
                    Business Strategy
                  </Link>
                </li>
                <li>
                  <Link href="/course-list" className="text-darkgray relative hover:text-primaryColor after:transition-all after:duration-300 after:w-0 after:h-2px after:absolute after:bg-primaryColor hover:after:w-full after:bottom-0 after:left-0">
                    Software Development
                  </Link>
                </li>
                <li>
                  <Link href="/course-list" className="text-darkgray relative hover:text-primaryColor after:transition-all after:duration-300 after:w-0 after:h-2px after:absolute after:bg-primaryColor hover:after:w-full after:bottom-0 after:left-0">
                    Business English
                  </Link>
                </li>
              </ul>
            </div>

            {/* Right: DİNAMİK Recent Post */}
            <div className="col-start-1 col-span-12 md:col-start-7 lg:col-start-10 md:col-span-6 lg:col-span-3 pl-0 2xl:pl-50px" data-aos="fade-up">
              <h4 className="text-size-22 font-bold text-whiteColor mb-3">
                Recent Post
              </h4>
              <ul className="flex flex-col gap-y-5">
                {recentPosts.length > 0 ? (
                  recentPosts.map((post) => (
                    <li key={post.id}>
                      <Link href={`/blog-details/${post.slug || post.id}`} className="flex items-center gap-3 group cursor-pointer">
                        <div>
                          <img 
                            src={getImageUrl(post.image)} 
                            alt={post.title} 
                            className="w-[61px] h-[54px] object-cover rounded" 
                          />
                        </div>
                        <div>
                          <p className="text-xs text-darkgray mb-[7px]">{formatDate(post.created_at)}</p>
                          <h6 className="text-[15px] leading-5 text-whiteColor font-bold group-hover:text-primaryColor transition-all duration-300 line-clamp-2">
                            {post.title}
                          </h6>
                        </div>
                      </Link>
                    </li>
                  ))
                ) : (
                  // API çalışmıyorsa veya veri yoksa fallback statik görüntü
                  <>
                    <li>
                      <Link href="/blog-details" className="flex items-center gap-3 group cursor-pointer">
                        <div>
                          <img src="/assets/images/footer/footer__1.png" alt="" className="w-61px h-54px rounded object-cover" />
                        </div>
                        <div>
                          <p className="text-xs text-darkgray mb-7px">02 Apr 2024</p>
                          <h6 className="text-size-15 text-whiteColor font-bold group-hover:text-primaryColor transition-all duration-300">
                            Best Your Business
                          </h6>
                        </div>
                      </Link>
                    </li>
                    <li>
                      <Link href="/blog-details" className="flex items-center gap-3 group cursor-pointer">
                        <div>
                          <img src="/assets/images/footer/footer__2.png" alt="" className="w-61px h-54px rounded object-cover" />
                        </div>
                        <div>
                          <p className="text-xs text-darkgray mb-7px">02 Apr 2024</p>
                          <h6 className="text-size-15 text-whiteColor font-bold group-hover:text-primaryColor transition-all duration-300">
                            Keep Your Business
                          </h6>
                        </div>
                      </Link>
                    </li>
                    <li>
                      <Link href="/blog-details" className="flex items-center gap-3 group cursor-pointer">
                        <div>
                          <img src="/assets/images/footer/footer__3.png" alt="" className="w-61px h-54px rounded object-cover" />
                        </div>
                        <div>
                          <p className="text-xs text-darkgray mb-7px">02 Apr 2024</p>
                          <h6 className="text-size-15 text-whiteColor font-bold group-hover:text-primaryColor transition-all duration-300">
                            Nice Your Business
                          </h6>
                        </div>
                      </Link>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </section>

        {/* ===================== FOOTER COPYRIGHT ===================== */}
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-30px pt-10 items-center border-t border-darkcolor">
            <div className="lg:col-start-1 lg:col-span-3">
              <Link href="/">
                <img src="/assets/images/logo/logo_2.png" alt="Logo" />
              </Link>
            </div>
            <div className="lg:col-start-4 lg:col-span-6">
              <p className="text-whiteColor">
                Copyright © <span className="text-primaryColor">2024 </span> by
                edurock. All Rights Reserved.
              </p>
            </div>
            <div className="lg:col-start-10 lg:col-span-3">
              <ul className="flex gap-3 lg:gap-2 2xl:gap-3 lg:justify-end">
                <li>
                  <Link href="/" className="w-40.19px lg:w-35px 2xl:w-40.19px h-37px lg:h-35px 2xl:h-37px leading-37px lg:leading-35px 2xl:leading-37px text-whiteColor bg-whiteColor bg-opacity-10 hover:bg-primaryColor text-center block rounded transition-all duration-300">
                    <i className="icofont-facebook" />
                  </Link>
                </li>
                <li>
                  <Link href="/" className="w-40.19px lg:w-35px 2xl:w-40.19px h-37px lg:h-35px 2xl:h-37px leading-37px lg:leading-35px 2xl:leading-37px text-whiteColor bg-whiteColor bg-opacity-10 hover:bg-primaryColor text-center block rounded transition-all duration-300">
                    <i className="icofont-twitter" />
                  </Link>
                </li>
                <li>
                  <Link href="/" className="w-40.19px lg:w-35px 2xl:w-40.19px h-37px lg:h-35px 2xl:h-37px leading-37px lg:leading-35px 2xl:leading-37px text-whiteColor bg-whiteColor bg-opacity-10 hover:bg-primaryColor text-center block rounded transition-all duration-300">
                    <i className="icofont-vimeo" />
                  </Link>
                </li>
                <li>
                  <Link href="/" className="w-40.19px lg:w-35px 2xl:w-40.19px h-37px lg:h-35px 2xl:h-37px leading-37px lg:leading-35px 2xl:leading-37px text-whiteColor bg-whiteColor bg-opacity-10 hover:bg-primaryColor text-center block rounded transition-all duration-300">
                    <i className="icofont-linkedin" />
                  </Link>
                </li>
                <li>
                  <Link href="/" className="w-40.19px lg:w-35px 2xl:w-40.19px h-37px lg:h-35px 2xl:h-37px leading-37px lg:leading-35px 2xl:leading-37px text-whiteColor bg-whiteColor bg-opacity-10 hover:bg-primaryColor text-center block rounded transition-all duration-300">
                    <i className="icofont-skype" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}