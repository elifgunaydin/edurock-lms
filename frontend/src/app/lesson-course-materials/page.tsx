import Link from "next/link";
import LessonAccordion from "../../components/LessonAccordion";
import LessonItem from "../../components/LessonItem";

export default function LessonCourseMaterialsPage() {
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
              <h1 className="text-3xl md:text-size-40 2xl:text-size-55 font-bold text-blackColor dark:text-blackColor-dark mb-7 md:mb-6 pt-3">Course Materials</h1>
              <ul className="flex gap-1 justify-center">
                <li>
                  <Link href="/" className="text-lg text-blackColor2 dark:text-blackColor2-dark">
                    Home <i className="icofont-simple-right" />
                  </Link>
                </li>
                <li><span className="text-lg text-blackColor2 dark:text-blackColor2-dark">Course Materials</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* lesson section */}
      <section>
        <div className="container-fluid-2 py-100px">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-30px">
            
            {/* lesson left (Sidebar) */}
            <div className="xl:col-start-1 xl:col-span-4" data-aos="fade-up">
              <ul className="accordion-container curriculum">
                {/* Lesson 1 */}
                <LessonAccordion title="Lesson #01" isActive={true} isFirst={true}>
                  <LessonItem type="video" title="Course Intro" link="/lesson" time="3.27" hasPreview={true} />
                  <LessonItem type="video" title="Course Outline" link="/lesson-2" time="5.00" hasPreview={true} />
                  <LessonItem type="file" title="Course Materials" link="/lesson-course-materials" />
                  <LessonItem type="audio" title="Summer Quiz" link="/lesson-quiz" />
                  <LessonItem type="file" title="Assignment" link="/lesson-assignment" isLast={true} />
                </LessonAccordion>

                {/* Lesson 2 */}
                <LessonAccordion title="Lesson #02" isActive={false}>
                  <LessonItem type="video" title="Course Intro" link="/lesson" time="3.27" hasPreview={true} />
                  <LessonItem type="video" title="Course Outline" link="/lesson-2" time="5.00" hasPreview={true} />
                  <LessonItem type="video" title="Course Outline" link="/lesson-2" time="7.00" hasPreview={true} />
                  <LessonItem type="file" title="Course Materials" link="/lesson-course-materials" />
                  <LessonItem type="audio" title="Summer Quiz" link="/lesson-quiz" />
                  <LessonItem type="file" title="Assignment" link="/lesson-assignment" isLast={true} />
                </LessonAccordion>

                {/* Lesson 3 */}
                <LessonAccordion title="Lesson #03" isActive={false}>
                  <LessonItem type="video" title="Course Intro" link="/lesson" time="3.27" hasPreview={true} />
                  <LessonItem type="video" title="Course Outline" link="/lesson-2" time="5.00" hasPreview={true} />
                  <LessonItem type="video" title="Course Outline" link="/lesson-2" time="7.00" hasPreview={true} />
                  <LessonItem type="file" title="Course Materials" link="/lesson-course-materials" />
                  <LessonItem type="audio" title="Summer Quiz" link="/lesson-quiz" />
                  <LessonItem type="file" title="Assignment" link="/lesson-assignment" isLast={true} />
                </LessonAccordion>

                {/* Lesson 4 */}
                <LessonAccordion title="Lesson #04" isActive={false} isLast={true}>
                  <LessonItem type="video" title="Course Intro" link="/lesson" time="3.27" hasPreview={true} />
                  <LessonItem type="video" title="Course Outline" link="/lesson-2" time="5.00" hasPreview={true} />
                  <LessonItem type="video" title="Course Outline" link="/lesson-2" time="7.00" hasPreview={true} />
                  <LessonItem type="file" title="Course Materials" link="/lesson-course-materials" />
                  <LessonItem type="audio" title="Summer Quiz" link="/lesson-quiz" />
                  <LessonItem type="file" title="Assignment" link="/lesson-assignment" isLast={true} />
                </LessonAccordion>
              </ul>
            </div>

            {/* lesson right (Content) */}
            <div className="xl:col-start-5 xl:col-span-8 relative" data-aos="fade-up">
              <div data-aos="fade-up">
                <h4 className="text-2xl sm:text-size-28 font-bold leading-1.2 text-blackColor dark:text-blackColor-dark mb-4">
                  Course Materials
                </h4>
                
                {/* Folder 1 */}
                <div className="flex justify-between items-center mb-10px">
                  <div className="flex gap-x-2 items-center">
                    <i className="icofont-folder text-primaryColor text-2xl" />
                    <h5 className="font-bold text-lg text-blackColor dark:text-blackColor-dark">Fundamentals</h5>
                  </div>
                  <p className="text-contentColor dark:text-contentColor-dark font-medium">2 Files</p>
                </div>
                
                <ul className="mb-30px">
                  <li className="flex justify-between items-center flex-wrap px-4 py-3 bg-lightGrey10 dark:bg-lightGrey10-dark mb-15px rounded">
                    <div className="flex gap-x-3 items-center">
                      <div className="w-10 h-10 leading-10 text-center text-primaryColor bg-whiteColor rounded">
                        <i className="icofont-file-html text-xl" />
                      </div>
                      <p className="text-contentColor dark:text-contentColor-dark font-medium">Write a the 5 (HTML)</p>
                    </div>
                    <div className="flex gap-x-10 items-center">
                      <p className="text-contentColor dark:text-contentColor-dark font-medium">80kb</p>
                      <Link href="#" className="text-contentColor dark:text-contentColor-dark font-medium hover:text-primaryColor dark:hover:text-primaryColor">
                        <i className="icofont-download text-xl" />
                      </Link>
                    </div>
                  </li>
                  
                  <li className="flex justify-between items-center flex-wrap px-4 py-3 bg-lightGrey10 dark:bg-lightGrey10-dark mb-15px rounded">
                    <div className="flex gap-x-3 items-center">
                      <div className="w-10 h-10 leading-10 text-center text-secondaryColor2 bg-whiteColor rounded">
                        <i className="icofont-file-pdf text-xl" />
                      </div>
                      <p className="text-contentColor dark:text-contentColor-dark font-medium">Write a the 5 (PDF)</p>
                    </div>
                    <div className="flex gap-x-10 items-center">
                      <p className="text-contentColor dark:text-contentColor-dark font-medium">80kb</p>
                      <Link href="#" className="text-contentColor dark:text-contentColor-dark font-medium hover:text-primaryColor dark:hover:text-primaryColor">
                        <i className="icofont-download text-xl" />
                      </Link>
                    </div>
                  </li>
                </ul>

                {/* Folder 2 */}
                <div className="flex justify-between items-center mb-10px">
                  <div className="flex gap-x-2 items-center">
                    <i className="icofont-folder text-primaryColor text-2xl" />
                    <h5 className="font-bold text-lg text-blackColor dark:text-blackColor-dark">Design</h5>
                  </div>
                  <p className="text-contentColor dark:text-contentColor-dark font-medium">2 Files</p>
                </div>
                
                <ul className="mb-30px">
                  <li className="flex justify-between items-center flex-wrap px-4 py-3 bg-lightGrey10 dark:bg-lightGrey10-dark mb-15px rounded">
                    <div className="flex gap-x-3 items-center">
                      <div className="w-10 h-10 leading-10 text-center text-secondaryColor bg-whiteColor rounded">
                        <i className="icofont-file-ppt text-xl" />
                      </div>
                      <p className="text-contentColor dark:text-contentColor-dark font-medium">Write a the 5 (PPT)</p>
                    </div>
                    <div className="flex gap-x-10 items-center">
                      <p className="text-contentColor dark:text-contentColor-dark font-medium">80kb</p>
                      <Link href="#" className="text-contentColor dark:text-contentColor-dark font-medium hover:text-primaryColor dark:hover:text-primaryColor">
                        <i className="icofont-download text-xl" />
                      </Link>
                    </div>
                  </li>
                  
                  <li className="flex justify-between items-center flex-wrap px-4 py-3 bg-lightGrey10 dark:bg-lightGrey10-dark mb-15px rounded">
                    <div className="flex gap-x-3 items-center">
                      <div className="w-10 h-10 leading-10 text-center text-secondaryColor2 bg-whiteColor rounded">
                        <i className="icofont-file-pdf text-xl" />
                      </div>
                      <p className="text-contentColor dark:text-contentColor-dark font-medium">Write a the 5 (PDF)</p>
                    </div>
                    <div className="flex gap-x-10 items-center">
                      <p className="text-contentColor dark:text-contentColor-dark font-medium">80kb</p>
                      <Link href="#" className="text-contentColor dark:text-contentColor-dark font-medium hover:text-primaryColor dark:hover:text-primaryColor">
                        <i className="icofont-download text-xl" />
                      </Link>
                    </div>
                  </li>
                </ul>

              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}