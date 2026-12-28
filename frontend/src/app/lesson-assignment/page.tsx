import Link from "next/link";
import LessonAccordion from "../../components/LessonAccordion";
import LessonItem from "../../components/LessonItem";

export default function LessonAssignmentPage() {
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
              <h1 className="text-3xl md:text-size-40 2xl:text-size-55 font-bold text-blackColor dark:text-blackColor-dark mb-7 md:mb-6 pt-3">Assignment</h1>
              <ul className="flex gap-1 justify-center">
                <li>
                  <Link href="/" className="text-lg text-blackColor2 dark:text-blackColor2-dark">
                    Home <i className="icofont-simple-right" />
                  </Link>
                </li>
                <li><span className="text-lg text-blackColor2 dark:text-blackColor2-dark">Assignment</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* assignment section */}
      <section>
        <div className="container-fluid-2 py-100px">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-30px">
            
            {/* assignment left (Sidebar) */}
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

            {/* assignment right (Content) */}
            <div className="xl:col-start-5 xl:col-span-8 relative" data-aos="fade-up">
              <div>
                <h4 className="text-2xl sm:text-size-28 font-bold leading-1.2 text-blackColor dark:text-blackColor-dark">
                  Latest Assignment lists
                </h4>
                <hr className="border-borderColor2 dark:opacity-30 my-4" />
                
                <div className="overflow-auto mb-10">
                  <table className="w-full text-left text-nowrap">
                    <thead className="text-sm md:text-base text-blackColor dark:text-blackColor-dark bg-lightGrey5 dark:bg-whiteColor-dark leading-1.8 md:leading-1.8">
                      <tr>
                        <th className="px-5px py-10px md:px-5">Assignment Name</th>
                        <th className="px-5px py-10px md:px-5">Total Marks</th>
                        <th className="px-5px py-10px md:px-5">Total Submit</th>
                        <th className="px-5px py-10px md:px-5" />
                      </tr>
                    </thead>
                    <tbody className="text-size-13 md:text-base text-contentColor dark:text-contentColor-dark font-normal">
                      <tr className="leading-1.8 md:leading-1.8 border-b border-borderColor dark:border-borderColor-dark">
                        <th className="px-5px py-10px md:px-5 font-normal">
                          <span className="text-blackColor dark:text-blackColor-dark font-bold">Write a the 5</span>
                          <p>course: <Link className="text-blackColor dark:text-blackColor-dark ml-1" href="#">Fundamentals</Link></p>
                        </th>
                        <td className="px-5px py-10px md:px-5"><p>80</p></td>
                        <td className="px-5px py-10px md:px-5"><p>2</p></td>
                        <td className="px-5px py-10px md:px-5">
                          <div className="dashboard__button__group">
                            <Link className="flex items-center gap-1 text-sm font-bold text-whiteColor hover:text-primaryColor bg-primaryColor hover:bg-whiteColor dark:hover:bg-whiteColor-dark border border-primaryColor h-30px w-full px-14px leading-30px justify-center rounded-md my-5px" href="#">
                              <i className="icofont-download" /> Download
                            </Link>
                          </div>
                        </td>
                      </tr>
                      <tr className="leading-1.8 md:leading-1.8 bg-lightGrey5 dark:bg-whiteColor-dark border-b border-borderColor dark:border-borderColor-dark">
                        <th className="px-5px py-10px md:px-5 font-normal">
                          <span className="text-blackColor dark:text-blackColor-dark font-bold">Write a the 5</span>
                          <p>course: <Link className="text-blackColor dark:text-blackColor-dark ml-1" href="#">Fundamentals</Link></p>
                        </th>
                        <td className="px-5px py-10px md:px-5"><p>80</p></td>
                        <td className="px-5px py-10px md:px-5"><p>2</p></td>
                        <td className="px-5px py-10px md:px-5">
                          <div className="dashboard__button__group">
                            <Link className="flex items-center gap-1 text-sm font-bold text-whiteColor hover:text-primaryColor bg-primaryColor hover:bg-whiteColor dark:hover:bg-whiteColor-dark border border-primaryColor h-30px w-full px-14px leading-30px justify-center rounded-md my-5px" href="#">
                              <i className="icofont-download" /> Download
                            </Link>
                          </div>
                        </td>
                      </tr>
                      <tr className="leading-1.8 md:leading-1.8 border-b border-borderColor dark:border-borderColor-dark">
                        <th className="px-5px py-10px md:px-5 font-normal">
                          <span className="text-blackColor dark:text-blackColor-dark font-bold">Write a the 5</span>
                          <p>course: <Link className="text-blackColor dark:text-blackColor-dark ml-1" href="#">Fundamentals</Link></p>
                        </th>
                        <td className="px-5px py-10px md:px-5"><p>80</p></td>
                        <td className="px-5px py-10px md:px-5"><p>2</p></td>
                        <td className="px-5px py-10px md:px-5">
                          <div className="dashboard__button__group">
                            <Link className="flex items-center gap-1 text-sm font-bold text-whiteColor hover:text-primaryColor bg-primaryColor hover:bg-whiteColor dark:hover:bg-whiteColor-dark border border-primaryColor h-30px w-full px-14px leading-30px justify-center rounded-md my-5px" href="#">
                              <i className="icofont-download" /> Download
                            </Link>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Assignment Form */}
              <div>
                <div>
                  <h4 className="text-2xl sm:text-size-28 font-bold leading-1.2 text-blackColor dark:text-blackColor-dark">
                    Assignment Submission
                  </h4>
                  <hr className="border-borderColor2 dark:opacity-30 my-4" />
                  <form>
                    <div className="mb-4">
                      <label className="text-darkBlue dark:text-darkBlue-dark mb-2 block" htmlFor="email">Email address</label>
                      <input type="text" id="email" placeholder="name@example.com" className="w-full px-3 py-1 bg-transparent focus:outline-none text-darkBlue bg-whiteColor border border-borderColor6 placeholder:opacity-80 focus:shadow-select rounded-md" />
                    </div>
                    <div className="mb-4">
                      <label className="text-darkBlue dark:text-darkBlue-dark mb-2 block" htmlFor="content">Assignment Content</label>
                      <textarea id="content" className="w-full px-3 py-1 bg-transparent focus:outline-none text-darkBlue bg-whiteColor border border-borderColor6 placeholder:opacity-80 focus:shadow-select rounded-md" cols={30} rows={5} />
                    </div>
                    <div className="mb-4">
                      <label className="text-darkBlue dark:text-darkBlue-dark mb-2 block" htmlFor="file">Drop file here</label>
                      <input type="file" id="file" className="w-full pr-3 pl-40 py-9px text-xl bg-transparent focus:outline-none text-darkBlue bg-whiteColor border border-borderColor6 placeholder:opacity-80 focus:shadow-select cursor-pointer relative rounded-md file:border-0 file:h-full file:absolute file:top-0 file:left-0 file:border-r file:border-borderColor6 file:border-opacity-30 file:px-4 file:bg-blue-x-light" />
                    </div>
                    <div>
                      <button type="button" className="text-size-15 text-whiteColor bg-primaryColor px-25px py-10px border border-primaryColor hover:text-primaryColor hover:bg-whiteColor inline-block rounded group dark:hover:text-whiteColor dark:hover:bg-whiteColor-dark transition-all duration-300">
                        Submit Assignment
                      </button>
                    </div>
                  </form>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </main>
  );
}