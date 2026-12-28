"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import BlogCard from "../../components/BlogCard";
import RecentPost from "../../components/RecentPost";

interface Author {
  id: number;
  username: string;
  first_name: string;
  last_name: string;
  profile_image?: string | null;
}

interface Category {
  name: string;
  slug: string;
}

interface Blog {
  id: number;
  title: string;
  slug: string;
  author: Author;
  category: Category;
  image: string;
  excerpt: string;
  content: string;
  comment_count: string;
  created_at: string;
}

type CategoryCountMap = Record<string, { slug: string; count: number }>;

export default function BlogPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/v1/blogs/posts/`);
        if (!res.ok) throw new Error("Blog yazıları getirilemedi.");
        
        const data = await res.json();
        // Eğer backend pagination yapıyorsa data.results döner, yoksa direkt array'dir.
        setBlogs(data.results ? data.results : data);
      } catch (error: any) {
        setErrorMsg(error.message || "Bir hata oluştu");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);


  const getImageUrl = (url?: string | null) => {
    if (!url || url === "string" || url.trim() === "") return "";
    if (url.startsWith("http")) return url;
    const baseUrl = API_BASE_URL;
    return url.startsWith("/") ? `${baseUrl}${url}` : `${baseUrl}/${url}`;
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return { day: "", month: "", fullDate: "" };
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = date.toLocaleString('en-US', { month: 'short' });
    const fullDate = date.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
    return { day, month, fullDate };
  };

  const categoryCounts = blogs.reduce((acc: CategoryCountMap, blog) => {
    const catName = blog.category?.name || "Uncategorized";
    const catSlug = blog.category?.slug || "uncategorized";
    if (!acc[catName]) {
      acc[catName] = { slug: catSlug, count: 0 };
    }
    acc[catName].count += 1;
    return acc;
  }, {});

  const uniqueCategories = Object.keys(categoryCounts).map((name) => ({
    name,
    slug: categoryCounts[name].slug,
    count: categoryCounts[name].count
  }));

  const recentBlogs = blogs.slice(0, 4);
  const galleryImages = blogs.filter(b => b.image && b.image !== "string").map(b => getImageUrl(b.image)).slice(0, 6);
  const mainAuthor = blogs.length > 0 ? blogs[0].author : null;
  const authorFullName = mainAuthor?.first_name || mainAuthor?.last_name 
    ? `${mainAuthor.first_name || ""} ${mainAuthor.last_name || ""}`.trim() 
    : (mainAuthor?.username || "Admin");

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-white dark:bg-bodyBg-dark z-50 fixed top-0 left-0 w-full">
        <div className="w-90px h-90px border-5px border-t-blue border-r-blue border-b-blue-light border-l-blue-light rounded-full animate-spin-infinit"></div>
      </div>
    );
  }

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
              <h1 className="text-3xl md:text-size-40 2xl:text-size-55 font-bold text-blackColor dark:text-blackColor-dark mb-7 md:mb-6 pt-3">Blog Page</h1>
              <ul className="flex gap-1 justify-center">
                <li>
                  <Link href="/" className="text-lg text-blackColor2 dark:text-blackColor2-dark">
                    Home
                    <i className="icofont-simple-right" />
                  </Link>
                </li>
                <li><span className="text-lg text-blackColor2 dark:text-blackColor2-dark">Blog Page</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container py-10 md:py-50px lg:py-60px 2xl:py-100px">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-30px">
            <div className="lg:col-start-1 lg:col-span-8 space-y-[35px]">
              {errorMsg ? (
                 <div className="text-center py-10 bg-red-50 rounded-lg border border-red-200" data-aos="fade-up">
                   <p className="text-xl text-red-600 font-medium">{errorMsg}</p>
                 </div>
              ) : blogs.length === 0 ? (
                <div className="text-center py-10" data-aos="fade-up">
                  <p className="text-xl text-blackColor dark:text-whiteColor">Henüz eklenmiş bir blog yazısı bulunmuyor.</p>
                </div>
              ) : (
                blogs.map((blog) => {
                  const { day, month } = formatDate(blog.created_at);
                  const blogAuthorFullName = blog.author?.first_name || blog.author?.last_name 
                    ? `${blog.author.first_name || ""} ${blog.author.last_name || ""}`.trim() 
                    : (blog.author?.username || "Unknown");
                    
                  return (
                    <BlogCard
                      key={blog.id}
                      image={getImageUrl(blog.image)}
                      day={day}
                      month={month}
                      title={blog.title}
                      author={blogAuthorFullName}
                      comments={parseInt(blog.comment_count) || 0}
                      category={blog.category?.name || "Uncategorized"}
                      excerpt={blog.excerpt}
                      link={`/blog-details/${blog.slug || blog.id}`} // Slug yoksa id ye düş
                    />
                  );
                })
              )}

              {blogs.length > 0 && (
                <div>
                  <ul className="flex items-center justify-center gap-15px mt-60px mb-30px">
                    <li><Link href="#" className="w-10 h-10 leading-10 md:w-50px md:h-50px md:leading-50px text-center text-blackColor2 hover:text-whiteColor bg-whitegrey1 hover:bg-primaryColor dark:text-blackColor2-dark dark:hover:text-whiteColor dark:bg-whitegrey1-dark dark:hover:bg-primaryColor cursor-not-allowed"><i className="icofont-double-left" /></Link></li>
                    <li><Link href="#" className="w-10 h-10 leading-10 md:w-50px md:h-50px md:leading-50px text-center text-whiteColor hover:text-whiteColor bg-primaryColor hover:bg-primaryColor dark:text-blackColor2-dark dark:hover:text-whiteColor dark:bg-primaryColor dark:hover:bg-primaryColor">1</Link></li>
                    <li><Link href="#" className="w-10 h-10 leading-10 md:w-50px md:h-50px md:leading-50px text-center text-blackColor2 hover:text-whiteColor bg-whitegrey1 hover:bg-primaryColor dark:text-blackColor2-dark dark:hover:text-whiteColor dark:bg-whitegrey1-dark dark:hover:bg-primaryColor">2</Link></li>
                    <li><Link href="#" className="w-10 h-10 leading-10 md:w-50px md:h-50px md:leading-50px text-center text-blackColor2 hover:text-whiteColor bg-whitegrey1 hover:bg-primaryColor dark:text-blackColor2-dark dark:hover:text-whiteColor dark:bg-whitegrey1-dark dark:hover:bg-primaryColor">3</Link></li>
                    <li><Link href="#" className="w-10 h-10 leading-10 md:w-50px md:h-50px md:leading-50px text-center text-blackColor2 hover:text-whiteColor bg-whitegrey1 hover:bg-primaryColor dark:text-blackColor2-dark dark:hover:text-whiteColor dark:bg-whitegrey1-dark dark:hover:bg-primaryColor"><i className="icofont-double-right" /></Link></li>
                  </ul>
                </div>
              )}
            </div>

            <div className="lg:col-start-9 lg:col-span-4">
              <div className="flex flex-col">
                
                <div className="p-5 md:p-30px lg:p-5 2xl:p-30px mb-30px border border-borderColor2 dark:border-borderColor2-dark text-center" data-aos="fade-up">
                  <div className="mb-30px flex justify-center">
                    <img src={mainAuthor?.profile_image ? getImageUrl(mainAuthor.profile_image) : "/assets/images/blog/blog_10.png"} alt="" className="w-24 h-24 rounded-full object-cover" />
                  </div>
                  <div className="mb-3">
                    <h3 className="mb-7px">
                      <Link href="#" className="text-xl font-bold text-blackColor2 dark:text-blackColor2-dark">{authorFullName}</Link>
                    </h3>
                    <p className="text-xs text-contentColor2 dark:text-contentColor2-dark">Blogger</p>
                  </div>
                  <p className="text-sm text-contentColor dark:text-contentColor-dark mb-15px">
                    Explore all the amazing posts written by {authorFullName} and discover a world of knowledge.
                  </p>
                  <div>
                    <ul className="flex gap-10px justify-center items-center">
                      <li><Link href="#" className="w-35px h-35px leading-35px text-center border border-borderColor2 text-contentColor hover:text-whiteColor hover:bg-primaryColor dark:text-contentColor-dark dark:hover:text-whiteColor dark:hover:bg-primaryColor dark:border-borderColor2-dark rounded"><i className="icofont-facebook" /></Link></li>
                      <li><Link href="#" className="w-35px h-35px leading-35px text-center border border-borderColor2 text-contentColor hover:text-whiteColor hover:bg-primaryColor dark:text-contentColor-dark dark:hover:text-whiteColor dark:hover:bg-primaryColor dark:border-borderColor2-dark rounded"><i className="icofont-youtube-play" /></Link></li>
                      <li><Link href="#" className="w-35px h-35px leading-35px text-center border border-borderColor2 text-contentColor hover:text-whiteColor hover:bg-primaryColor dark:text-contentColor-dark dark:hover:text-whiteColor dark:hover:bg-primaryColor dark:border-borderColor2-dark rounded"><i className="icofont-instagram" /></Link></li>
                      <li><Link href="#" className="w-35px h-35px leading-35px text-center border border-borderColor2 text-contentColor hover:text-whiteColor hover:bg-primaryColor dark:text-contentColor-dark dark:hover:text-whiteColor dark:hover:bg-primaryColor dark:border-borderColor2-dark rounded"><i className="icofont-twitter" /></Link></li>
                    </ul>
                  </div>
                </div>

                <div className="p-5 md:p-30px lg:p-5 2xl:p-30px mb-30px border border-borderColor2 dark:border-borderColor2-dark" data-aos="fade-up">
                  <h4 className="text-size-22 text-blackColor dark:text-blackColor-dark font-bold pl-2 before:w-0.5 relative before:h-[21px] before:bg-primaryColor before:absolute before:bottom-[5px] before:left-0 leading-30px mb-25px">Search here</h4>
                  <form className="w-full px-4 py-15px text-sm text-contentColor bg-lightGrey10 dark:bg-lightGrey10-dark dark:text-contentColor-dark flex justify-center items-center leading-26px rounded">
                    <input type="text" placeholder="Search Produce" className="placeholder:text-placeholder bg-transparent focus:outline-none placeholder:opacity-80 w-full" />
                    <button type="button"><i className="icofont-search-1 text-base hover:text-primaryColor transition-colors" /></button>
                  </form>
                </div>

                <div className="p-5 md:p-30px lg:p-5 2xl:p-30px mb-30px border border-borderColor2 dark:border-borderColor2-dark" data-aos="fade-up">
                  <h4 className="text-size-22 text-blackColor dark:text-blackColor-dark font-bold pl-2 before:w-0.5 relative before:h-[21px] before:bg-primaryColor before:absolute before:bottom-[5px] before:left-0 leading-30px mb-25px">Categories</h4>
                  <ul className="flex flex-col gap-y-4">
                    {uniqueCategories.map((cat) => (
                      <li key={cat.slug} className="text-contentColor hover:text-contentColor-dark hover:bg-primaryColor transition-all duration-300 text-sm font-medium px-4 py-2 border border-borderColor2 hover:border-primaryColor dark:border-borderColor2-dark dark:hover:border-primaryColor flex justify-between leading-7 rounded">
                        <Link href="#">{cat.name}</Link>
                        <Link href="#">{cat.count.toString().padStart(2, '0')}</Link>
                      </li>
                    ))}
                    {uniqueCategories.length === 0 && (
                      <li className="text-contentColor dark:text-contentColor-dark text-sm italic">Kategori bulunamadı.</li>
                    )}
                  </ul>
                </div>

                {recentBlogs.length > 0 && (
                  <div className="p-5 md:p-30px lg:p-5 2xl:p-30px mb-30px border border-borderColor2 dark:border-borderColor2-dark" data-aos="fade-up">
                    <h4 className="text-size-22 text-blackColor dark:text-blackColor-dark font-bold pl-2 before:w-0.5 relative before:h-[21px] before:bg-primaryColor before:absolute before:bottom-[5px] before:left-0 leading-30px mb-25px">Recent Post</h4>
                    <ul className="flex flex-col gap-y-25px">
                      {recentBlogs.map((recentBlog, index) => {
                         const { fullDate } = formatDate(recentBlog.created_at);
                         const displayNumber = (index + 1).toString().padStart(2, '0');
                         const img = getImageUrl(recentBlog.image);
                         return (
                           <RecentPost 
                             key={recentBlog.id}
                             image={img || "/assets/images/blog/blog_11.png"} 
                             number={displayNumber} 
                             date={fullDate} 
                             title={recentBlog.title} 
                             link={`/blog-details/${recentBlog.slug || recentBlog.id}`} 
                           />
                         );
                      })}
                    </ul>
                  </div>
                )}

                {galleryImages.length > 0 && (
                  <div className="p-5 md:p-30px lg:p-5 2xl:p-30px mb-30px border border-borderColor2 dark:border-borderColor2-dark" data-aos="fade-up">
                    <h4 className="text-size-22 text-blackColor dark:text-blackColor-dark font-bold pl-2 before:w-0.5 relative before:h-[21px] before:bg-primaryColor before:absolute before:bottom-[5px] before:left-0 leading-30px mb-25px">Photo Gallery</h4>
                    <div className="grid grid-cols-3 gap-5px">
                      {galleryImages.map((imgUrl, idx) => (
                        <div key={idx} className="image-wrapper relative group overflow-hidden rounded" data-aos="fade-up">
                          <img src={imgUrl} alt="Gallery Image" className="gallery-image w-full h-[80px] object-cover group-hover:scale-110 transition-transform duration-300" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="p-5 md:p-30px lg:p-5 2xl:p-30px mb-30px border border-borderColor2 dark:border-borderColor2-dark" data-aos="fade-up">
                  <h4 className="text-size-22 text-blackColor dark:text-blackColor-dark font-bold pl-2 before:w-0.5 relative before:h-[21px] before:bg-primaryColor before:absolute before:bottom-[5px] before:left-0 leading-30px mb-25px">Get in Touch</h4>
                  <form className="space-y-5">
                    <input type="text" placeholder="Enter Name*" className="w-full text-contentColor leading-7 pb-10px bg-transparent focus:outline-none placeholder:text-placeholder placeholder:opacity-80 border-b border-borderColor2 dark:text-contentColor-dark dark:border-borderColor2-dark" />
                    <input type="email" placeholder="Enter your mail*" className="w-full text-contentColor leading-7 pb-10px bg-transparent focus:outline-none placeholder:text-placeholder placeholder:opacity-80 border-b border-borderColor2 dark:text-contentColor-dark dark:border-borderColor2-dark" />
                    <input type="text" placeholder="Message*" className="w-full text-contentColor leading-7 pb-10px bg-transparent focus:outline-none placeholder:text-placeholder placeholder:opacity-80 border-b border-borderColor2 dark:text-contentColor-dark dark:border-borderColor2-dark" />
                    <button type="button" className="text-size-15 text-whiteColor uppercase bg-primaryColor border border-primaryColor px-55px py-13px hover:text-primaryColor hover:bg-whiteColor rounded inline-block dark:hover:bg-whiteColor-dark dark:hover:text-whiteColor transition-all duration-300">Send Message</button>
                  </form>
                </div>

                <div className="p-5 md:p-30px lg:p-5 2xl:p-30px mb-30px border border-borderColor2 dark:border-borderColor2-dark" data-aos="fade-up">
                  <h4 className="text-size-22 text-blackColor dark:text-blackColor-dark font-bold pl-2 before:w-0.5 relative before:h-[21px] before:bg-primaryColor before:absolute before:bottom-[5px] before:left-0 leading-30px mb-25px">Popular tag</h4>
                  <ul className="flex flex-wrap gap-x-5px gap-y-2">
                    {uniqueCategories.map((cat) => (
                      <li key={cat.slug}>
                        <Link href="#" className="px-19px py-3px text-contentColor text-xs font-medium uppercase border border-borderColor2 hover:text-whiteColor hover:bg-primaryColor hover:border-primaryColor leading-30px dark:text-contentColor-dark dark:border-borderColor2-dark dark:hover:text-whiteColor dark:hover:bg-primaryColor dark:hover:border-primaryColor rounded transition-all duration-300 inline-block">
                          {cat.name}
                        </Link>
                      </li>
                    ))}
                    {uniqueCategories.length === 0 && <li className="text-sm text-contentColor dark:text-contentColor-dark italic">Etiket bulunamadı.</li>}
                  </ul>
                </div>

                <div className="p-5 md:p-30px lg:p-5 2xl:p-30px mb-30px border border-borderColor2 dark:border-borderColor2-dark" data-aos="fade-up">
                  <h4 className="text-size-22 text-blackColor dark:text-blackColor-dark font-bold pl-2 before:w-0.5 relative before:h-[21px] before:bg-primaryColor before:absolute before:bottom-[5px] before:left-0 leading-30px mb-25px">Follow Us</h4>
                  <div>
                    <ul className="flex gap-10px items-center">
                      <li><Link href="#" className="w-38px h-38px flex items-center justify-center text-blackColor2 bg-whitegrey2 hover:text-whiteColor hover:bg-primaryColor dark:bg-whitegrey2-dark dark:text-blackColor2-dark dark:hover:text-whiteColor dark:hover:bg-primaryColor rounded transition-all duration-300"><i className="icofont-facebook" /></Link></li>
                      <li><Link href="#" className="w-38px h-38px flex items-center justify-center text-blackColor2 bg-whitegrey2 hover:text-whiteColor hover:bg-primaryColor dark:bg-whitegrey2-dark dark:text-blackColor2-dark dark:hover:text-whiteColor dark:hover:bg-primaryColor rounded transition-all duration-300"><i className="icofont-youtube-play" /></Link></li>
                      <li><Link href="#" className="w-38px h-38px flex items-center justify-center text-blackColor2 bg-whitegrey2 hover:text-whiteColor hover:bg-primaryColor dark:bg-whitegrey2-dark dark:text-blackColor2-dark dark:hover:text-whiteColor dark:hover:bg-primaryColor rounded transition-all duration-300"><i className="icofont-instagram" /></Link></li>
                      <li><Link href="#" className="w-38px h-38px flex items-center justify-center text-blackColor2 bg-whitegrey2 hover:text-whiteColor hover:bg-primaryColor dark:bg-whitegrey2-dark dark:text-blackColor2-dark dark:hover:text-whiteColor dark:hover:bg-primaryColor rounded transition-all duration-300"><i className="icofont-twitter" /></Link></li>
                    </ul>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}