export default function TestimonialBlock({ text, image, name, role }: any) {
  return (
    <div data-aos="fade-up">
      <div className="bg-whiteColor px-25px py-50px mb-22px relative dark:bg-whiteColor-dark">
        <p className="text-base lg:text-sm 2xl:text-base text-contentColor dark:text-contentColor-dark">"{text}"</p>
        <div className="text-xl lg:text-3xl text-whiteColor bg-primaryColor w-10 h-10 lg:w-15 lg:h-15 flex items-center justify-center absolute top-0 left-0 md:-translate-y-1/2 md:-translate-x-1/2 z-20">
          <i className="icofont-quote-left" />
        </div>
        <span className="w-0 h-0 border-l-12 border-r-12 border-t-15 border-l-transparent border-r-transparent border-t-whiteColor absolute bottom-[-14px] left-[27px] dark:border-t-whiteColor-dark" />
      </div>
      <div className="flex items-center gap-5 2xl:gap-20">
        <div><img src={image} alt="" className="w-20 h-20 rounded-full" /></div>
        <div>
          <h4 className="text-xl lg:text-lg 2xl:text-xl font-semibold text-blackColor dark:text-blackColor-dark">{name}</h4>
          <p className="text-base lg:text-size-15 2xl:text-base text-lightGrey9 dark:text-lightGrey9-dark">{role}</p>
        </div>
      </div>
    </div>
  );
}