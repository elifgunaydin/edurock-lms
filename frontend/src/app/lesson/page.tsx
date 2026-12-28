import Link from "next/link";
import LessonAccordion from "../../components/LessonAccordion";
import LessonItem from "../../components/LessonItem";

export default function LessonPage() {
  return (
    <main className="bg-transparent">
      {/* lesson section */}
      <section>
        <div className="container-fluid-2 pt-50px pb-100px">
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

            {/* lesson right (Video Area) */}
            <div className="xl:col-start-5 xl:col-span-8 relative" data-aos="fade-up">
              <div>
                <div className="absolute top-0 left-0 w-full flex justify-between items-center px-5 py-10px bg-primaryColor leading-1.2 text-whiteColor z-20">
                  <h3 className="sm:text-size-22 font-bold">Video Content lesson 01</h3>
                  <Link href="/course-details" className="hover:opacity-80">Close</Link>
                </div>
                <div className="aspect-[16/9] relative pt-12">
                  <iframe 
                    src="https://www.youtube.com/embed/vHdclsdkp28" 
                    allowFullScreen 
                    allow="autoplay" 
                    className="w-full h-full absolute top-0 left-0" 
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}