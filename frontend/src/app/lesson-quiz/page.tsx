import Link from "next/link";
import LessonAccordion from "../../components/LessonAccordion";
import LessonItem from "../../components/LessonItem";
import QuizQuestion from "../../components/QuizQuestion";
import QuizResultRow from "../../components/QuizResultRow";

export default function LessonQuizPage() {
  return (
    <main className="bg-transparent">
      {/* banner section */}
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
              <h1 className="text-3xl md:text-size-40 2xl:text-size-55 font-bold text-blackColor dark:text-blackColor-dark mb-7 md:mb-6 pt-3">Lesson</h1>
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

      {/* quiz section */}
      <section>
        <div className="container-fluid-2 py-100px">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-30px">
            
            {/* quiz left (Sidebar Menu) */}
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

            {/* quiz right (Main Quiz Content) */}
            <div className="xl:col-start-5 xl:col-span-8 relative" data-aos="fade-up">
              
              {/* Sorular */}
              <QuizQuestion 
                currentQ="1" totalQ="3" time="5.0"
                questionTitle="1. What is your favourite song?"
                options={["Example song 1", "Example song 2", "Example song 3", "Example song 4"]}
                namePrefix="song"
              />

              <QuizQuestion 
                currentQ="2" totalQ="3" time="4.0"
                questionTitle="2. What is your best Friend?"
                options={["Example name 1", "Example name 2", "Example name 3", "Example name 4"]}
                namePrefix="friend"
              />

              <QuizQuestion 
                currentQ="3" totalQ="3" time="6.0"
                questionTitle="3. What is your best Mentor Name?"
                options={["Example name 1", "Example name 2", "Example name 3", "Example name 4"]}
                namePrefix="mentor"
              />

              <div>
                <button type="button" className="text-size-15 text-whiteColor bg-primaryColor px-25px py-10px border border-primaryColor hover:text-primaryColor hover:bg-whiteColor inline-block rounded group dark:hover:text-whiteColor dark:hover:bg-whiteColor-dark">
                  Quiz Submit <i className="icofont-long-arrow-right" />
                </button>
              </div>
              
              <br /><br /><br />
              
              {/* Quiz Sonuç Tablosu */}
              <div>
                <h4 className="text-2xl sm:text-size-28 font-bold leading-1.2 text-blackColor dark:text-blackColor-dark mb-15px">Quiz Result</h4>
                <div className="overflow-auto">
                  <table className="w-full text-left text-nowrap">
                    <thead className="text-sm md:text-base text-blackColor dark:text-blackColor-dark bg-lightGrey5 dark:bg-whiteColor-dark leading-1.8 md:leading-1.8">
                      <tr>
                        <th className="px-5px py-10px md:px-5">Quiz</th>
                        <th className="px-5px py-10px md:px-5">Qus</th>
                        <th className="px-5px py-10px md:px-5">TM</th>
                        <th className="px-5px py-10px md:px-5">CA</th>
                        <th className="px-5px py-10px md:px-5">Result</th>
                        <th className="px-5px py-10px md:px-5" />
                      </tr>
                    </thead>
                    <tbody className="text-size-13 md:text-base text-contentColor dark:text-contentColor-dark font-normal">
                      
                      <QuizResultRow date="December 26, 2024" title="Write a on yourself using the 5" studentName="John Due" quiz="4" qus="8" tm="4" ca="4" result="Pass" isStriped={false} />
                      <QuizResultRow date="December 26, 2024" title="Write a on yourself using the 5" studentName="John Due" quiz="4" qus="8" tm="4" ca="4" result="Pass" isStriped={true} />
                      <QuizResultRow date="December 26, 2024" title="Write a on yourself using the 5" studentName="John Due" quiz="4" qus="8" tm="4" ca="4" result="Pass" isStriped={false} />
                      <QuizResultRow date="December 26, 2024" title="Write a on yourself using the 5" studentName="John Due" quiz="4" qus="8" tm="4" ca="4" result="Pass" isStriped={true} />

                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </main>
  );
}