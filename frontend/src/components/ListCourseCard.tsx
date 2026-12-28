import Link from "next/link";

interface ListCourseCardProps {
  image?: string | null;
  category?: string;
  title?: string;
  lessonCount?: number;
  duration?: string | number;
  price?: string;
  oldPrice?: string;
  authorName?: string;
  authorImage?: string | null;
  slug?: string;
}

export default function ListCourseCard({
  image,
  category = "Education",
  title = "Course Title",
  lessonCount = 0,
  duration = "0h",
  price = "Free",
  oldPrice = "",
  authorName = "Instructor",
  authorImage,
  slug = "#",
}: ListCourseCardProps) {
  const targetLink = slug !== "#" ? `/course-details/${slug}` : "#";
  const finalImage = (image && image.trim() !== "" && image !== "string") ? image : "/assets/images/grid/grid_1.png";
  const finalAuthorImage = (authorImage && authorImage.trim() !== "" && authorImage !== "string") ? authorImage : "/assets/images/grid/grid_small_1.jpg";

  return (
    <div className="w-full group grid-item rounded">
      <div className="tab-content-wrapper" data-aos="fade-up">
        <div className="p-15px lg:pr-30px bg-whiteColor shadow-brand dark:bg-darkdeep3-dark dark:shadow-brand-dark flex flex-wrap md:flex-nowrap rounded">
          
          {/* card image */}
          <div className="relative overflow-hidden w-full md:w-35%">
            <Link href={targetLink as any} className="w-full overflow-hidden block">
              <img 
                src={finalImage} 
                alt={title} 
                className="w-full transition-all duration-300 group-hover:scale-110 block h-full object-cover" 
              />
            </Link>
            <div className="absolute left-0 top-1 flex justify-between w-full items-center px-2">
              <div>
                <p className="text-xs text-whiteColor px-4 py-[3px] bg-secondaryColor rounded font-semibold capitalize">
                  {category}
                </p>
              </div>
              <button className="text-white bg-black bg-opacity-15 rounded hover:bg-primaryColor">
                <i className="icofont-heart-alt text-base py-1 px-2"></i>
              </button>
            </div>
          </div>
          
          {/* card content */}
          <div className="w-full md:w-65%">
            <div className="pl-0 md:pl-5 lg:pl-30px 2xl:pl-90px pt-5 md:pt-0">
              
              <div className="grid grid-cols-2 mb-15px">
                <div className="flex items-center">
                  <div>
                    <i className="icofont-book-alt pr-5px text-primaryColor text-lg"></i>
                  </div>
                  <div>
                    <span className="text-sm text-black dark:text-blackColor-dark">{lessonCount} Lesson</span>
                  </div>
                </div>
                <div className="flex items-center">
                  <div>
                    <i className="icofont-clock-time pr-5px text-primaryColor text-lg"></i>
                  </div>
                  <div>
                    <span className="text-sm text-black dark:text-blackColor-dark">{duration}</span>
                  </div>
                </div>
              </div>
              
              <Link 
                href={targetLink as any} 
                className="text-xl 2xl:text-size-34 leading-25px md:leading-30px 3xl:leading-37px font-semibold text-blackColor mb-10px font-hind dark:text-blackColor-dark hover:text-primaryColor dark:hover:text-primaryColor line-clamp-2"
              >
                {title}
              </Link>

              {/* price */}
              <div className="text-lg font-semibold text-black-brerry-light font-inter mb-5 dark:text-whiteColor">
                {price}
                {oldPrice && oldPrice !== "0.00" && <del className="text-sm text-lightGrey4 font-semibold ml-2">/ ${oldPrice}</del>}
              </div>

              {/* bottom */}
              <div className="flex flex-wrap justify-between sm:flex-nowrap items-center gap-y-2 pt-15px border-t border-borderColor dark:border-borderColor-dark">
                {/* author and rating */}
                <div className="flex items-center flex-wrap">
                  <div>
                    <Link href="#" className="text-sm font-medium font-hind flex items-center hover:text-primaryColor dark:text-blackColor-dark dark:hover:text-primaryColor">
                      <img className="w-[30px] h-[30px] rounded-full mr-15px object-cover" src={finalAuthorImage} alt={authorName} />
                      <span className="flex truncate max-w-[120px]">{authorName}</span>
                    </Link>
                  </div>
                  <div className="text-start md:text-end ml-35px mt-2 md:mt-0 hidden sm:block">
                    <i className="icofont-star text-size-15 text-yellow"></i>
                    <i className="icofont-star text-size-15 text-yellow"></i>
                    <i className="icofont-star text-size-15 text-yellow"></i>
                    <i className="icofont-star text-size-15 text-yellow"></i>
                    <i className="icofont-star text-size-15 text-yellow"></i>
                  </div>
                </div>
                <div>
                  <Link href={targetLink as any} className="text-sm lg:text-base text-blackColor hover:text-primaryColor dark:text-blackColor-dark dark:hover:text-primaryColor whitespace-nowrap font-medium">
                    Know Details <i className="icofont-arrow-right"></i>
                  </Link>
                </div>
              </div>

            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}