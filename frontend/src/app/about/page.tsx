import { API_BASE_URL, SERVER_API_URL } from "@/lib/api";
import Link from "next/link";
import CourseCard from "../../components/CourseCard";
import AwardCard from "../../components/AwardCard";
import TestimonialCard from "../../components/TestimonialCard";
import BrandLogo from "../../components/BrandLogo";

 // Build sırasında beklemesin diye
export const dynamic = 'force-dynamic';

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
}

export default async function AboutPage() {
  let popularCourses: Course[] = [];

  try {
    const res = await fetch(`${SERVER_API_URL}/api/v1/courses/`, {
      cache: "no-store",
    });
    if (res.ok) {
      const data = await res.json();
      popularCourses = data;
    }
  } catch (error) {}

  const getImageUrl = (url?: string | null) => {
    if (!url || url === "string" || url.trim() === "") return "/assets/images/grid/grid_1.png";
    if (url.startsWith("http")) return url;
    const baseUrl = API_BASE_URL;
    return url.startsWith("/") ? `${baseUrl}${url}` : `${baseUrl}/${url}`;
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
              <h1 className="text-3xl md:text-size-40 2xl:text-size-55 font-bold text-blackColor dark:text-blackColor-dark mb-7 md:mb-6 pt-3">About Page</h1>
              <ul className="flex gap-1 justify-center">
                <li>
                  <Link href="/" className="text-lg text-blackColor2 dark:text-blackColor2-dark">
                    Home <i className="icofont-simple-right" />
                  </Link>
                </li>
                <li><span className="text-lg text-blackColor2 dark:text-blackColor2-dark">About Page</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container py-50px md:py-70px lg:py-20 2xl:py-100px">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-30px">
            <div data-aos="fade-up">
              <div className="tilt relative overflow-hidden z-0">
                <img className="absolute left-0 top-0 lg:top-4 right-0 mx-auto -z-1" src="/assets/images/about/about_8.png" alt="" />
                <img className="w-full" src="/assets/images/about/about_14.png" alt="" />
              </div>
            </div>
            <div data-aos="fade-up" className="2xl:ml-65px">
              <span className="text-sm font-semibold text-primaryColor bg-whitegrey3 px-6 py-5px mb-5 rounded-full inline-block">About Us</span>
              <h3 className="text-3xl md:text-size-45 leading-10 md:leading-2xl font-bold text-blackColor dark:text-blackColor-dark pb-25px">Welcome to the online Learning Center</h3>
              <p className="text-sm md:text-base leading-7 text-contentColor dark:text-contentColor-dark mb-25px">Meet my startup design agency Shape Rex Currently I am working at CodeNext as Product Designer.</p>
              <p className="flex items-center gap-x-4 text-lg text-blackColor dark:text-blackColor-dark mb-25px">
                <img loading="lazy" src="/assets/images/about/about_15.png" alt="about" />
                <span><b>10+ Years ExperienceIn</b> this game, Means Product Designing</span>
              </p>
              <p className="text-sm md:text-base leading-7 text-contentColor dark:text-contentColor-dark">I love to work in User Experience & User Interface designing. Because I love to solve the design problem and find easy and better solutions to solve it. I always try my best to make good user interface with the best user experience. I have been working as a UX Designer</p>
              <div className="mt-30px">
                <Link href="#" className="text-sm md:text-size-15 text-whiteColor bg-primaryColor border border-primaryColor px-25px py-15px hover:text-primaryColor hover:bg-whiteColor rounded inline-block mr-6px md:mr-30px dark:hover:bg-whiteColor-dark dark:hover:text-whiteColor">
                  About More <i className="icofont-long-arrow-right" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container pb-50px md:pb-70px lg:pb-20 2xl:pb-70px">
          <div data-aos="fade-up" className="tab">
            <div className="tab-links flex flex-wrap md:flex-nowrap mb-10px lg:mb-50px rounded gap-10px lg:gap-35px">
              <button className="is-checked relative py-10px px-25px md:py-10px md:px-10 lg:py-15px lg:px-60px font-bold uppercase text-blackColor bg-whiteColor shadow-overview-button dark:bg-whiteColor-dark dark:text-blackColor-dark before:w-0 before:h-0.5 before:absolute before:-bottom-0.5 lg:before:bottom-0 before:left-0 before:bg-primaryColor hover:before:w-full before:transition-all before:duration-300 active">About</button>
              <button className="is-checked relative py-10px px-25px md:py-10px md:px-10 lg:py-15px lg:px-60px font-bold uppercase text-blackColor bg-whiteColor shadow-overview-button dark:bg-whiteColor-dark dark:text-blackColor-dark before:w-0 before:h-0.5 before:absolute before:-bottom-0.5 lg:before:bottom-0 before:left-0 before:bg-primaryColor hover:before:w-full before:transition-all before:duration-300">COURSE</button>
              <button className="is-checked relative py-10px px-25px md:py-10px md:px-10 lg:py-15px lg:px-60px font-bold uppercase text-blackColor bg-whiteColor shadow-overview-button dark:bg-whiteColor-dark dark:text-blackColor-dark before:w-0 before:h-0.5 before:absolute before:-bottom-0.5 lg:before:bottom-0 before:left-0 before:bg-primaryColor hover:before:w-full before:transition-all before:duration-300">AWARDS</button>
              <button className="is-checked relative py-10px px-25px md:py-10px md:px-10 lg:py-15px lg:px-60px font-bold uppercase text-blackColor bg-whiteColor shadow-overview-button dark:bg-whiteColor-dark dark:text-blackColor-dark before:w-0 before:h-0.5 before:absolute before:-bottom-0.5 lg:before:bottom-0 before:left-0 before:bg-primaryColor hover:before:w-full before:transition-all before:duration-300">EDUCATION</button>
            </div>
            
            <div className="tab-contents">
              <div>
                <p className="text-contentColor dark:text-contentColor-dark mb-25px">There are many variations of passages of Lorem Ipsum available...</p>
                <h4 className="text-xl font-medium text-blackColor dark:text-blackCol font-thinor-dark dark:text-blackColor-dark">World best education site - (Computer engeenering)</h4>
                <p className="text-contentColor dark:text-contentColor-dark mb-25px">There are many variations of passages of Lorem Ipsum available...</p>
              </div>

              <div className="hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-30px items-center">
                  <AwardCard image="/assets/images/about/award-1.jpg" title="Forging relationships between national" />
                  <AwardCard image="/assets/images/about/award-2.jpg" title="Lorem ipsum dolor sit amet conse ctetur." />
                  <AwardCard image="/assets/images/about/award-3.jpg" title="Forging relationships between national" />
                  <AwardCard image="/assets/images/about/award-4.jpg" title="Lorem ipsum dolor sit amet conse ctetur." />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="pb-100px">
          <div className="container">
            <div data-aos="fade-up">
              <span className="text-sm font-semibold text-primaryColor bg-whitegrey3 px-6 py-5px mb-5 rounded-full inline-block">Popular Courses</span>
              <h3 className="text-3xl md:text-[35px] lg:text-size-42 leading-[45px] 2xl:leading-[45px] md:leading-[50px] font-bold mb-5 md:mb-10 text-blackColor dark:text-blackColor-dark">
                Choose The Best Package <br /> For your Learning
              </h3>
            </div>
            
            <div data-aos="fade-up" className="sm:-mx-15px">
              <div className="swiper featured-courses1">
                <div className="swiper-wrapper flex gap-4 overflow-x-auto pb-4">
                  {popularCourses.length > 0 ? (
                    popularCourses.slice(0, 4).map((course) => (
                      <div key={course.id} className="min-w-[300px] w-full md:w-1/2 lg:w-1/3 flex-shrink-0">
                        <CourseCard 
                          slug={course.slug}
                          image={getImageUrl(course.thumbnail)}
                          category={course.category?.name || "Education"}
                          title={course.title}
                          lessonCount={course.lesson_count || 0}
                          duration={String(course.duration) || "0 hr"}
                          price={course.is_free ? "Free" : `$${course.price}`}
                          oldPrice={course.old_price ? `/ $${course.old_price}` : ""}
                          authorName={course.instructor_name || "Instructor"}
                          authorImage="/assets/images/grid/grid_small_1.jpg"
                        />
                      </div>
                    ))
                  ) : (
                    <>
                      <div className="min-w-[300px] w-full md:w-1/2 lg:w-1/3 flex-shrink-0">
                        <CourseCard image="/assets/images/grid/grid_7.png" category="Data & Tech" title="Foundation course to under stand about softwere" lessonCount={23} duration="1 hr 30 min" price="$32.00" oldPrice="/ $67.00" authorName="Micle john" authorImage="/assets/images/grid/grid_small_1.jpg" slug="#" />
                      </div>
                      <div className="min-w-[300px] w-full md:w-1/2 lg:w-1/3 flex-shrink-0">
                        <CourseCard image="/assets/images/grid/grid_8.png" category="Data & Tech" title="Foundation course to under stand about softwere" lessonCount={29} duration="2 hr 10 min" price="$32.00" oldPrice="/ $67.00" authorName="Rinis Jhon" authorImage="/assets/images/grid/grid_small_2.jpg" slug="#" />
                      </div>
                      <div className="min-w-[300px] w-full md:w-1/2 lg:w-1/3 flex-shrink-0">
                        <CourseCard image="/assets/images/grid/grid_9.png" category="Development" title="Minws course to under stand about solution" lessonCount={25} duration="1 hr 40 min" price="$40.00" oldPrice="/ $67.00" authorName="Micle John" authorImage="/assets/images/grid/grid_small_3.jpg" slug="#" />
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-lightGrey10 dark:bg-lightGrey10-dark relative py-50px md:py-70px lg:py-20 2xl:pt-100px 2xl:pb-110px">
        <div className="container">
          <div className="mb-5 md:mb-10" data-aos="fade-up">
            <div className="text-center"><span className="text-sm font-semibold text-primaryColor bg-whitegrey3 px-6 py-5px mb-5 rounded-full inline-block">Course List</span></div>
            <h3 className="text-3xl md:text-[35px] lg:text-size-38 3xl:text-size-42 leading-10 mf:leading-45px 2xl:leading-50px 3xl:leading-2xl font-bold text-blackColor dark:text-blackColor-dark text-center">
              Client <span className="relative after:w-full after:h-[7px] z-0 after:bg-secondaryColor after:absolute after:left-0 after:bottom-3 md:after:bottom-5 after:z-[-1]">Testimonial</span>
            </h3>
          </div>
          
          <div className="testimonial -mx-15px relative bg-lightGrey10 dark:bg-lightGrey10-dark" data-aos="fade-up">
            <div className="swiper mySwiper">
              <div className="swiper-wrapper flex gap-4 overflow-x-auto pb-4">
                <div className="min-w-[300px] w-full md:w-1/2 flex-shrink-0">
                  <TestimonialCard image="/assets/images/testimonial/testi_1.png" name="Mirnsdo Jons" role="Ui/Ux Designer" text="The other hand we denounce with righteou indg ation men who are so beguiled and demoraliz ed by the of the moment.Dislike men who are so beguiled and dems ed by the charms of pleas ure of the moment. Lorem" />
                </div>
                <div className="min-w-[300px] w-full md:w-1/2 flex-shrink-0">
                  <TestimonialCard image="/assets/images/testimonial/testi_1.png" name="Mirnsdo Jons" role="Ui/Ux Designer" text="The other hand we denounce with righteou indg ation men who are so beguiled and demoraliz ed by the of the moment.Dislike men who are so beguiled and dems ed by the charms of pleas ure of the moment. Lorem" />
                </div>
                <div className="min-w-[300px] w-full md:w-1/2 flex-shrink-0">
                  <TestimonialCard image="/assets/images/testimonial/testi_1.png" name="Mirnsdo Jons" role="Ui/Ux Designer" text="The other hand we denounce with righteou indg ation men who are so beguiled and demoraliz ed by the of the moment.Dislike men who are so beguiled and dems ed by the charms of pleas ure of the moment. Lorem" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-lightGrey10 dark:bg-lightGrey10-dark">
        <div className="container pb-60px">
          <div className="mb-5 md:mb-10" data-aos="fade-up">
            <h3 className="text-3xl md:text-[35px] lg:text-size-38 3xl:text-size-42 leading-10 mf:leading-45px 2xl:leading-50px 3xl:leading-2xl font-bold text-blackColor dark:text-blackColor-dark text-center">
              Relied on marketers trusted by engineers and <br /> Beloved by <span className="relative after:w-full after:h-[7px] z-0 after:bg-secondaryColor after:absolute after:left-0 after:bottom-3 md:after:bottom-5 after:z-[-1]">Executives</span>
            </h3>
          </div>
          
          <div className="flex flex-wrap justify-center">
            <BrandLogo image="/assets/images/brand/brand_1.png" />
            <BrandLogo image="/assets/images/brand/brand_2.png" />
            <BrandLogo image="/assets/images/brand/brand_3.png" />
            <BrandLogo image="/assets/images/brand/brand_4.png" />
            <BrandLogo image="/assets/images/brand/brand_5.png" />
            <BrandLogo image="/assets/images/brand/brand_6.png" />
          </div>
        </div>
      </section>
    </main>
  );
}