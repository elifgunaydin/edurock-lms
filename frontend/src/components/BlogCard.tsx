import Link from "next/link";

export default function BlogCard({ image, day, month, title, author, comments, category, excerpt, link, isVideo }: any) {
  return (
    <div className="group shadow-blog2" data-aos="fade-up">
      <div className="overflow-hidden relative">
        <img src={image} alt="" className="w-full" />
        <div className="text-size-22 leading-6 font-semibold text-white px-15px py-5px md:px-6 md:py-2 bg-primaryColor rounded text-center absolute top-5 right-5 z-20">
          <h3>
            {day}
            <br />
            {month}
          </h3>
        </div>
        {isVideo && (
          <div className="absolute top-0 right-0 left-0 bottom-0 flex items-center justify-center z-10">
            <div>
              <button data-url="https://www.youtube.com/watch?v=vHdclsdkp28" className="lvideo relative w-15 h-15 md:h-20 md:w-20 lg:w-15 lg:h-15 2xl:h-70px 2xl:w-70px 3xl:h-20 3xl:w-20 bg-secondaryColor rounded-full flex items-center justify-center">
                <span className="animate-buble absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 block w-[180px] h-[180px] border-secondaryColor rounded-full" />
                <span className="animate-buble2 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 block w-[180px] h-[180px] border-secondaryColor rounded-full" />
                <img src="/assets/images/icon/video.png" alt="" />
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="pt-26px pb-5 px-30px">
        <h3 className="text-2xl md:text-size-32 lg:text-size-28 2xl:text-size-34 leading-34px md:leading-10 2xl:leading-13.5 font-bold text-blackColor2 hover:text-primaryColor dark:text-blackColor2-dark dark:hover:text-primaryColor">
          <Link href={link}>{title}</Link>
        </h3>
        <div className="mb-14px pb-19px border-b border-borderColor dark:border-borderColor-dark">
          <ul className="flex flex-wrap items-center gap-x-15px">
            <li>
              <Link href={link} className="text-contentColor text-sm hover:text-primaryColor dark:text-contentColor-dark dark:hover:text-primaryColor">
                <i className="icofont-business-man-alt-2" />
                {author}
              </Link>
            </li>
            <li>
              <Link href={link} className="text-contentColor text-sm hover:text-primaryColor dark:text-contentColor-dark dark:hover:text-primaryColor">
                <i className="icofont-speech-comments" />
                {comments} Comments
              </Link>
            </li>
            <li>
              <Link href={link} className="text-contentColor text-sm hover:text-primaryColor dark:text-contentColor-dark dark:hover:text-primaryColor">
                <i className="icofont-eraser-alt" />
                {category}
              </Link>
            </li>
          </ul>
        </div>
        <p className="text-base text-contentColor dark:text-contentColor-dark mb-15px !leading-30px">
          {excerpt}
        </p>
        <div className="flex justify-between items-center">
          <div>
            <Link href={link} className="uppercase text-secondaryColor hover:text-primaryColor">
              READ MORE
              <i className="icofont-double-right" />
            </Link>
          </div>
          <div className="text-primaryColor hover:text-secondaryColor space-y-1">
            <Link href="#"><i className="icofont-share bg-whitegrey1 dark:bg-whitegrey1-dark hover:text-whiteColor hover:bg-primaryColor w-8 h-7 leading-7 text-center inline-block rounded transition-all duration-300" /></Link>
            <Link href="#"><i className="icofont-heart bg-whitegrey1 dark:bg-whitegrey1-dark hover:text-whiteColor hover:bg-primaryColor w-8 h-7 leading-7 text-center inline-block rounded transition-all duration-300" /></Link>
          </div>
        </div>
      </div>
    </div>
  );
}