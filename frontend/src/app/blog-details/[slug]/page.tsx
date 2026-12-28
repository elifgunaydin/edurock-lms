import { API_BASE_URL, SERVER_API_URL } from "@/lib/api";
import Link from "next/link";
import CourseCard from "../../../components/CourseCard";
import RecentPost from "../../../components/RecentPost";
import BlogComment from "../../../components/BlogComment";

interface Author {
  id: number;
  username: string;
  first_name: string;
  last_name: string;
}

interface Category {
  name: string;
  slug: string;
}

interface CommentUser {
  id: number;
  username: string;
  first_name: string;
  last_name: string;
}

interface Comment {
  id: number;
  user: CommentUser;
  content: string;
  created_at: string;
}

interface BlogDetail {
  id: number;
  title: string;
  slug: string;
  author: Author;
  category: Category;
  image: string;
  excerpt: string;
  content: string;
  comment_count: string;
  comments: Comment[];
  created_at: string;
}

interface CourseCategory {
  name: string;
  slug: string;
}

interface Course {
  id: number;
  title: string;
  slug: string;
  category: CourseCategory;
  instructor_name: string;
  thumbnail: string | null;
  lesson_count: number;
  duration: string;
  price: string;
  old_price: string;
  is_free: boolean;
  rating: string;
}

type CategoryCountMap = Record<string, { slug: string; count: number }>;

export default async function BlogDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  let blog: BlogDetail | null = null;
  let recentBlogs: any[] = [];
  let courses: Course[] = [];

  try {
    const resBlog = await fetch(`${SERVER_API_URL}/api/v1/blogs/posts/${slug}/`, {
      cache: "no-store",
    });
    if (resBlog.ok) {
      blog = await resBlog.json();
    }

    const resRecent = await fetch(`${SERVER_API_URL}/api/v1/blogs/posts/`, {
      cache: "no-store",
    });
    if (resRecent.ok) {
      recentBlogs = await resRecent.json();
    }

    const resCourses = await fetch(`${SERVER_API_URL}/api/v1/courses/`, {
      cache: "no-store",
    });
    if (resCourses.ok) {
      courses = await resCourses.json();
    }
  } catch (error) {}

  if (!blog) {
    return (
      <main className="bg-transparent py-20 text-center">
        <h1 className="text-3xl font-bold text-blackColor dark:text-whiteColor">Blog Bulunamadı</h1>
        <Link href="/blog" className="text-primaryColor underline mt-4 inline-block">Blog Listesine Dön</Link>
      </main>
    );
  }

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
    const month = date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
    const fullDate = date.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
    return { day, month, fullDate };
  };

  const authorFullName = blog.author?.first_name || blog.author?.last_name 
    ? `${blog.author.first_name || ""} ${blog.author.last_name || ""}`.trim() 
    : (blog.author?.username || "Unknown");

  const categoryCounts = recentBlogs.reduce((acc: CategoryCountMap, b: any) => {
    const catName = b.category?.name || "Uncategorized";
    const catSlug = b.category?.slug || "uncategorized";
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

  const galleryImages = recentBlogs
    .filter((b: any) => b.image && b.image !== "string")
    .map((b: any) => getImageUrl(b.image))
    .slice(0, 6);

  const blogImage = getImageUrl(blog.image);

  return (
    <main className="bg-transparent">
      <section>
        <div className="bg-lightGrey10 dark:bg-lightGrey10-dark relative z-0 overflow-y-visible py-50px md:py-20 lg:py-100px 2xl:pb-150px 2xl:pt-40.5">
          <div>
            <img className="absolute left-0 bottom-0 md:left-[14px] lg:left-[50px] lg:bottom-[21px] 2xl:left-[165px] 2xl:bottom-[60px] animate-move-var z-10" src="/assets/images/herobanner/herobanner__1.png" alt="" />
            <img className="absolute left-0 top-0 lg:left-[50px] lg:top-[100px] animate-spin-slow" src="/assets/images/herobanner/herobanner__2.png" alt="" />
            <img className="absolute right-[30px] top-0 md:right-10 lg:right-[575px] 2xl:top-20 animate-move-var opacity-50 hidden md:block" src="/assets/images/herobanner/herobanner__3.png" alt="" />
            <img className="absolute right-[30px] top-[212px] md:right-10 md:top-[157px] lg:right-[45px] lg:top-[100px] animate-move-hor" src="/assets/images/herobanner/herobanner__5.png" alt="" />
          </div>
          <div className="container">
            <div className="text-center">
              <h1 className="text-3xl md:text-size-40 2xl:text-size-55 font-bold text-blackColor dark:text-blackColor-dark mb-7 md:mb-6 pt-3">
                Blog Details
              </h1>
              <ul className="flex gap-1 justify-center">
                <li>
                  <Link href="/" className="text-lg text-blackColor2 dark:text-blackColor2-dark">
                    Home <i className="icofont-simple-right" />
                  </Link>
                </li>
                <li><span className="text-lg text-blackColor2 dark:text-blackColor2-dark">Blog Details</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container py-10 md:py-50px lg:py-60px 2xl:py-100px">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-30px">
            <div className="lg:col-start-1 lg:col-span-8 space-y-[35px]">
              <div data-aos="fade-up">
                
                {blogImage ? (
                  <div className="overflow-hidden relative mb-30px">
                    <img src={blogImage} alt={blog.title} className="w-full h-auto object-cover max-h-[500px]" />
                  </div>
                ) : (
                  <div className="overflow-hidden relative mb-30px">
                    <img src="/assets/images/blog/blog_21.png" alt={blog.title} className="w-full h-auto object-cover max-h-[500px]" />
                  </div>
                )}
                
                <div>
                  <h4 className="text-size-26 font-bold text-blackColor dark:text-blackColor-dark mb-15px !leading-30px" data-aos="fade-up">{blog.title}</h4>
                  
                  {blog.content ? (
                    <div className="text-lg text-darkdeep4 mb-5 !leading-30px blog-content-area" data-aos="fade-up" dangerouslySetInnerHTML={{ __html: blog.content }}></div>
                  ) : (
                    <>
                      <p className="text-lg text-darkdeep4 mb-25px !leading-30px" data-aos="fade-up">We have covered many special events such as fireworks, fairs, parades, races, walks, awards ceremonies, fashion shows, sporting events, and even a memorial service.</p>
                      <p className="text-lg text-darkdeep4 mb-5 !leading-30px" data-aos="fade-up">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur vulputate vestibulum Phasellus rhoncus, dolor eget viverra pretium, dolor tellus aliquet nunc, vitae ultricies erat elit eu lacus. Vestibulum non justo consectetur, cursus ante, tincidunt sapien. Nulla quis diam sit amet turpis interdum accumsan quis nec enim. Vivamus faucibus ex sed nibh egestas elementum. Mauris et bibendum dui. Aenean consequat pulvinar luctus. Suspendisse consectetur tristique tortor</p>
                      <h4 className="text-size-26 font-bold text-blackColor dark:text-blackColor-dark mb-15px !leading-30px" data-aos="fade-up">Experience is over the world visit</h4>
                      <p className="text-lg text-darkdeep4 mb-5 !leading-30px" data-aos="fade-up">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur vulputate vestibulum Phasellus rhoncus, dolor eget viverra pretium, dolor tellus aliquet nunc, vitae ultricies erat elit eu lacus. Vestibulum non justo consectetur, cursus ante, tincidunt sapien. Nulla quis diam sit amet turpis interdum accumsan quis nec enim. Vivamus faucibus ex sed nibh egestas elementum. Mauris et bibendum dui. Aenean consequat pulvinar luctus</p>
                      <p className="text-lg text-darkdeep4 mb-30px !leading-30px" data-aos="fade-up">We have covered many special events such as fireworks, fairs, parades, races, walks, awards ceremonies, fashion shows, sporting events, and even a memorial service.</p>
                    </>
                  )}
                  
                  <div className="pt-55px pr-10 pb-60px pl-70px xs:p-5 sm:pt-55px sm:pr-10 sm:pb-60px sm:pl-70px mb-43px bg-blackColor2 dark:bg-blackColor2-dark text-whiteColor dark:text-whiteColor-dark font-medium relative" data-aos="fade-up">
                    <h5 className="text-size-19 md:text-size-32 lg:text-size-28 2xl:text-size-32 leading-9 md:leading-10 lg:leading-38px 2xl:leading-10 mb-15px">
                      {blog.excerpt || "Smashing Podcast Episode With Paul Boag What Is Conversion Optimization"}
                    </h5>
                    <div className="text-size-17 leading-23px relative pl-60px before:w-45px before:h-0.5 before:bg-whiteColor dark:before:bg-whiteColor-dark before:absolute before:left-0 before:top-2/4">
                      {authorFullName}
                    </div>
                    <div className="absolute left-[22%] top-[22%] md:left-[37%] md:top-[14%]" data-aos="fade-up"><img src="/assets/images/blog/blog_22.png" alt="" /></div>
                  </div>

                  {!blog.content && (
                    <>
                      <h4 className="text-size-26 font-bold text-blackColor dark:text-blackColor-dark mb-15px !leading-30px" data-aos="fade-up">Experience is over the world visit</h4>
                      <p className="text-lg text-darkdeep4 mb-30px !leading-30px" data-aos="fade-up">We have covered many special events such as fireworks, fairs, parades, races, walks, awards ceremonies, fashion shows, sporting events, and even a memorial service</p>
                      <p className="text-lg text-darkdeep4 mb-30px !leading-30px" data-aos="fade-up">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur vulputate vestibulum Phasellus rhoncus, dolor eget viverra pretium, dolor tellus aliquet nunc, vitae ultricies erat elit eu lacus. Vestibulum non justo consectetur, cursus ante, tincidunt sapien. Nulla quis diam sit amet turpis interdum accumsan quis nec enim. Vivamus faucibus ex sed nibh egestas elementum. Mauris et bibendum dui. Aenean consequat pulvinar luctus. Suspendisse consectetur tristique tortor</p>
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-30px mb-50px">
                        <div className="md:col-start-1 md:col-span-4 relative" data-aos="fade-up">
                          <img className="w-full" src="/assets/images/blog/blog_23.png" alt="" />
                          <div className="absolute top-0 right-0 left-0 bottom-0 flex items-center justify-center z-10">
                            <button className="lvideo relative w-15 h-15 md:h-20 md:w-20 lg:w-15 lg:h-15 2xl:h-70px 2xl:w-70px 3xl:h-20 3xl:w-20 bg-secondaryColor rounded-full flex items-center justify-center">
                              <span className="animate-buble absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 block w-[180px] h-[180px] border-secondaryColor rounded-full" />
                              <img src="/assets/images/icon/video.png" alt="" />
                            </button>
                          </div>
                        </div>
                        <div data-aos="fade-up" className="md:col-start-5 md:col-span-8">
                          <h4 className="text-2xl font-bold text-blackColor dark:text-blackColor-dark mb-15px !leading-30px" data-aos="fade-up">Why search Is Important ?</h4>
                          <ul className="space-y-3">
                            <li className="flex items-center group">
                              <i className="icofont-check px-0.5 py-2 text-primaryColor bg-whitegrey3 bg-opacity-40 group-hover:bg-primaryColor group-hover:text-white group-hover:opacity-100 mr-15px dark:bg-whitegrey1-dark" />
                              <p className="text-sm lg:text-xs 2xl:text-sm font-medium leading-25px lg:leading-21px 2xl:leading-25px text-darkdeep4">Lorem Ipsum is simply dummying text of the printing andtypesetting industry most of the standard.</p>
                            </li>
                            <li className="flex items-center group">
                              <i className="icofont-check px-0.5 py-2 text-primaryColor bg-whitegrey3 bg-opacity-40 group-hover:bg-primaryColor group-hover:text-white group-hover:opacity-100 mr-15px dark:bg-whitegrey1-dark" />
                              <p className="text-sm lg:text-xs 2xl:text-sm font-medium leading-25px lg:leading-21px 2xl:leading-25px text-darkdeep4">Lorem Ipsum is simply dummying text of the printing andtypesetting industry most of the standard.</p>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </>
                  )}

                  <div className="flex justify-between items-center flex-wrap py-10 mb-10 border-y border-borderColor2 dark:border-borderColor2-dark gap-y-10px" data-aos="fade-up">
                    <div>
                      <ul className="flex flex-wrap gap-10px items-center">
                        <li><p className="text-lg md:text-size-22 leading-7 md:leading-30px text-blackColor dark:text-blackColor-dark font-bold">Category:</p></li>
                        <li><span className="px-2 py-5px md:px-3 md:py-9px text-contentColor text-size-11 md:text-xs font-medium uppercase border border-borderColor2 hover:text-whiteColor hover:bg-primaryColor hover:border-primaryColor dark:text-contentColor-dark dark:border-borderColor2-dark rounded">{blog.category?.name || "Uncategorized"}</span></li>
                      </ul>
                    </div>
                    <div>
                      <ul className="flex gap-10px justify-center items-center">
                        <li><p className="text-lg md:text-size-22 leading-7 md:leading-30px text-blackColor dark:text-blackColor-dark font-bold">Share:</p></li>
                        <li><Link href={`https://twitter.com/intent/tweet?url=https://seninsiten.com/blog-details/${blog.slug}`} target="_blank" className="h-35px w-35px leading-35px md:w-38px md:h-38px md:leading-38px text-size-11 md:text-xs text-center border border-borderColor2 text-contentColor hover:text-whiteColor hover:bg-primaryColor dark:text-contentColor-dark rounded"><i className="icofont-twitter" /></Link></li>
                        <li><Link href={`https://www.facebook.com/sharer/sharer.php?u=https://seninsiten.com/blog-details/${blog.slug}`} target="_blank" className="h-35px w-35px leading-35px md:w-38px md:h-38px md:leading-38px text-size-11 md:text-xs text-center border border-borderColor2 text-contentColor hover:text-whiteColor hover:bg-primaryColor dark:text-contentColor-dark rounded"><i className="icofont-facebook" /></Link></li>
                      </ul>
                    </div>
                  </div>

                  <div className="mt-50px mb-30px" data-aos="fade-up">
                    <div className="flex items-center justify-between mb-10px">
                      <h4 className="text-3xl font-bold text-blackColor dark:text-blackColor-dark leading-1.2">Author More Courses</h4>
                      <Link href="/course-list" className="text-contentColor dark:text-contentColor-dark">More Courses...</Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-30px mt-5">
                      {courses.length > 0 ? (
                        courses.slice(0, 2).map((course) => (
                          <CourseCard 
                            key={course.id}
                            slug={course.slug}
                            image={getImageUrl(course.thumbnail)}
                            category={course.category?.name || "Education"}
                            title={course.title}
                            lessonCount={course.lesson_count || 0}
                            duration={String(course.duration) || "0"}
                            price={course.is_free ? "Free" : `$${course.price}`}
                            oldPrice={course.old_price ? `/ $${course.old_price}` : ""}
                            authorName={course.instructor_name || authorFullName}
                            authorImage="/assets/images/grid/grid_small_1.jpg"
                          />
                        ))
                      ) : (
                        <>
                          <CourseCard image="/assets/images/grid/grid_1.png" category="Data & Tech" title="Foundation course to under stand about softwere" lessonCount={23} duration="1 hr 30 min" price="$32.00" oldPrice="/ $67.00" authorName="Micle john" authorImage="/assets/images/grid/grid_small_1.jpg" slug="#" />
                          <CourseCard image="/assets/images/grid/grid_2.png" category="Mechanical" title="Nidnies course to under stand about softwere" lessonCount={29} duration="2 hr 10 min" price="$32.00" oldPrice="/ $67.00" authorName="Rinis Jhon" authorImage="/assets/images/grid/grid_small_2.jpg" slug="#" />
                        </>
                      )}
                    </div>
                  </div>

                  <div className="pt-50px pb-15px border-y border-borderColor2 dark:border-borderColor2-dark">
                    <h4 className="text-size-26 font-bold text-blackColor dark:text-blackColor-dark mb-30px !leading-30px" data-aos="fade-up">
                      ({blog.comments && blog.comments.length > 0 ? blog.comments.length : "04"}) Comment
                    </h4>
                    <ul>
                      {blog.comments && blog.comments.length > 0 ? (
                        blog.comments.map((comment, index) => {
                          const commentAuthor = comment.user?.first_name || comment.user?.last_name ? `${comment.user.first_name || ""} ${comment.user.last_name || ""}`.trim() : (comment.user?.username || "Anonymous");
                          return (
                            <BlogComment 
                              key={comment.id} 
                              name={commentAuthor} 
                              date={formatDate(comment.created_at).fullDate} 
                              image={`/assets/images/blog-details/blog-details__${(index % 4) + 1}.png`} 
                              text={comment.content} 
                              hasReplySpace={index % 2 !== 0} 
                            />
                          );
                        })
                      ) : (
                        <>
                          <BlogComment name="Rohan De Spond" date="25 JANUARY 2024" image="/assets/images/blog-details/blog-details__1.png" text="There are many variations of passages of Lorem Ipsum available, but the majority have. There are many variations of passages of Lorem Ipsum available, but the majority have" hasReplySpace={false} />
                          <BlogComment name="Rohan De Spond" date="25 JANUARY 2024" image="/assets/images/blog-details/blog-details__2.png" text="There are many variations of passages of Lorem Ipsum available, but the majority have. There are many variations of passages of Lorem Ipsum available, but the majority have" hasReplySpace={true} />
                          <BlogComment name="Rohan De Spond" date="25 JANUARY 2024" image="/assets/images/blog-details/blog-details__3.png" text="There are many variations of passages of Lorem Ipsum available, but the majority have. There are many variations of passages of Lorem Ipsum available, but the majority have" hasReplySpace={false} />
                          <BlogComment name="Rohan De Spond" date="25 JANUARY 2024" image="/assets/images/blog-details/blog-details__4.png" text="There are many variations of passages of Lorem Ipsum available, but the majority have. There are many variations of passages of Lorem Ipsum available, but the majority have" hasReplySpace={true} />
                        </>
                      )}
                    </ul>
                  </div>

                  <div className="pt-50px">
                    <h4 className="text-size-26 font-bold text-blackColor dark:text-blackColor-dark mb-30px !leading-30px" data-aos="fade-up">Write your comment</h4>
                    <form className="pt-5" data-aos="fade-up">
                      <div className="grid grid-cols-1 xl:grid-cols-2 xl:gap-x-30px mb-10 gap-10">
                        <input type="text" placeholder="Enter your name*" className="w-full pl-5 bg-transparent text-sm focus:outline-none text-contentColor dark:text-contentColor-dark border border-borderColor2 dark:border-borderColor2-dark placeholder:text-placeholder placeholder:opacity-80 h-15 leading-15 font-medium rounded" />
                        <input type="email" placeholder="Enter your email*" className="w-full pl-5 bg-transparent text-sm focus:outline-none text-contentColor dark:text-contentColor-dark border border-borderColor2 dark:border-borderColor2-dark placeholder:text-placeholder placeholder:opacity-80 h-15 leading-15 font-medium rounded" />
                      </div>
                      <div className="grid grid-cols-1 xl:grid-cols-2 xl:gap-x-30px mb-10 gap-10">
                        <input type="text" placeholder="Enter your number*" className="w-full pl-5 bg-transparent text-sm focus:outline-none text-contentColor dark:text-contentColor-dark border border-borderColor2 dark:border-borderColor2-dark placeholder:text-placeholder placeholder:opacity-80 h-15 leading-15 font-medium rounded" />
                        <input type="text" placeholder="Website*" className="w-full pl-5 bg-transparent text-sm focus:outline-none text-contentColor dark:text-contentColor-dark border border-borderColor2 dark:border-borderColor2-dark placeholder:text-placeholder placeholder:opacity-80 h-15 leading-15 font-medium rounded" />
                      </div>
                      <textarea className="w-full p-5 mb-2 bg-transparent text-sm text-contentColor dark:text-contentColor-dark border border-borderColor2 dark:border-borderColor2-dark rounded" cols={30} rows={8} placeholder="Enter your Massage*"></textarea>
                      <div className="text-center mt-3 flex items-center justify-center gap-2">
                        <input type="checkbox" defaultChecked={true} />
                        <span className="text-size-15 text-contentColor dark:text-contentColor-dark font-medium text-center">Save my name, email, and website in this browser for the next time I comment.</span>
                      </div>
                      <div className="mt-30px text-center">
                        <button type="button" className="text-size-15 text-whiteColor bg-primaryColor px-70px py-13px border border-primaryColor hover:text-primaryColor hover:bg-whiteColor inline-block rounded group dark:hover:text-whiteColor dark:hover:bg-whiteColor-dark">Post a Comment</button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-start-9 lg:col-span-4">
              <div className="flex flex-col">
                <div className="p-5 md:p-30px lg:p-5 2xl:p-30px mb-30px border border-borderColor2 dark:border-borderColor2-dark text-center" data-aos="fade-up">
                  <div className="mb-30px flex justify-center">
                    <img src="/assets/images/blog/blog_10.png" alt="" className="w-24 h-24 rounded-full" />
                  </div>
                  <div className="mb-3">
                    <h3 className="mb-7px">
                      <Link href="#" className="text-xl font-bold text-blackColor2 dark:text-blackColor2-dark">{authorFullName}</Link>
                    </h3>
                    <p className="text-xs text-contentColor2 dark:text-contentColor2-dark">Blogger/Photographer</p>
                  </div>
                  <p className="text-sm text-contentColor dark:text-contentColor-dark mb-15px">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.Veritatis distinctio suscipit reprehenderit atque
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
                  <form className="w-full px-4 py-15px text-sm text-contentColor bg-lightGrey10 dark:bg-lightGrey10-dark dark:text-contentColor-dark flex justify-center items-center leading-26px">
                    <input type="text" placeholder="Search Produce" className="placeholder:text-placeholder bg-transparent focus:outline-none placeholder:opacity-80 w-full" />
                    <button type="button"><i className="icofont-search-1 text-base" /></button>
                  </form>
                </div>

                <div className="p-5 md:p-30px lg:p-5 2xl:p-30px mb-30px border border-borderColor2 dark:border-borderColor2-dark" data-aos="fade-up">
                  <h4 className="text-size-22 text-blackColor dark:text-blackColor-dark font-bold pl-2 before:w-0.5 relative before:h-[21px] before:bg-primaryColor before:absolute before:bottom-[5px] before:left-0 leading-30px mb-25px">Categories</h4>
                  <ul className="flex flex-col gap-y-4">
                    {uniqueCategories.length > 0 ? uniqueCategories.map((cat) => (
                      <li key={cat.slug} className="text-contentColor hover:text-contentColor-dark hover:bg-primaryColor transition-all duration-300 text-sm font-medium px-4 py-2 border border-borderColor2 hover:border-primaryColor dark:border-borderColor2-dark dark:hover:border-primaryColor flex justify-between leading-7">
                        <Link href="#">{cat.name}</Link>
                        <Link href="#">{cat.count.toString().padStart(2, '0')}</Link>
                      </li>
                    )) : (
                      <>
                        <li className="text-contentColor hover:text-contentColor-dark hover:bg-primaryColor transition-all duration-300 text-sm font-medium px-4 py-2 border border-borderColor2 hover:border-primaryColor dark:border-borderColor2-dark dark:hover:border-primaryColor flex justify-between leading-7">
                          <Link href="#">Mobile Set</Link>
                          <Link href="#">03</Link>
                        </li>
                        <li className="text-contentColor hover:text-contentColor-dark hover:bg-primaryColor transition-all duration-300 text-sm font-medium px-4 py-2 border border-borderColor2 hover:border-primaryColor dark:border-borderColor2-dark dark:hover:border-primaryColor flex justify-between leading-7">
                          <Link href="#">Raxila Dish</Link>
                          <Link href="#">09</Link>
                        </li>
                      </>
                    )}
                  </ul>
                </div>

                <div className="p-5 md:p-30px lg:p-5 2xl:p-30px mb-30px border border-borderColor2 dark:border-borderColor2-dark" data-aos="fade-up">
                  <h4 className="text-size-22 text-blackColor dark:text-blackColor-dark font-bold pl-2 before:w-0.5 relative before:h-[21px] before:bg-primaryColor before:absolute before:bottom-[5px] before:left-0 leading-30px mb-25px">Recent Post</h4>
                  <ul className="flex flex-col gap-y-25px">
                    {recentBlogs.length > 0 ? (
                      recentBlogs.slice(0, 4).map((recentBlog, index) => {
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
                             link={`/blog-details/${recentBlog.slug}`} 
                           />
                         );
                      })
                    ) : (
                      <>
                        <RecentPost image="/assets/images/blog/blog_11.png" number="01" date="23 December 2024" title="Show at the University" link="#" />
                        <RecentPost image="/assets/images/blog/blog_12.png" number="02" date="23 December 2024" title="Show at the University" link="#" />
                        <RecentPost image="/assets/images/blog/blog_13.png" number="03" date="23 December 2024" title="Show at the University" link="#" />
                      </>
                    )}
                  </ul>
                </div>

                <div className="p-5 md:p-30px lg:p-5 2xl:p-30px mb-30px border border-borderColor2 dark:border-borderColor2-dark" data-aos="fade-up">
                  <h4 className="text-size-22 text-blackColor dark:text-blackColor-dark font-bold pl-2 before:w-0.5 relative before:h-[21px] before:bg-primaryColor before:absolute before:bottom-[5px] before:left-0 leading-30px mb-25px">Photo Gallery</h4>
                  <div className="grid grid-cols-3 gap-5px">
                    {galleryImages.length > 0 ? (
                      galleryImages.map((imgUrl, idx) => (
                        <div key={idx} className="image-wrapper relative group" data-aos="fade-up">
                          <img src={imgUrl} alt="Gallery Image" className="gallery-image w-full h-[80px] object-cover" />
                        </div>
                      ))
                    ) : (
                      <>
                        <img src="/assets/images/blog/blog_15.png" alt="Image" className="w-full" />
                        <img src="/assets/images/blog/blog_16.png" alt="Image" className="w-full" />
                        <img src="/assets/images/blog/blog_17.png" alt="Image" className="w-full" />
                        <img src="/assets/images/blog/blog_18.png" alt="Image" className="w-full" />
                        <img src="/assets/images/blog/blog_19.png" alt="Image" className="w-full" />
                        <img src="/assets/images/blog/blog_20.png" alt="Image" className="w-full" />
                      </>
                    )}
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