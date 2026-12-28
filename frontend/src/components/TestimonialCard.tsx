export default function TestimonialCard({ image, name, role, text }: any) {
  return (
    <div className="swiper-slide px-15px">
      <div className="p-5 md:p-10 md:pr-50px md:pb-50px bg-whiteColor dark:bg-whiteColor-dark rounded">
        <div className="flex justify-between items-center mb-15px lg:mb-30px">
          <div className="flex items-center gap-5">
            <div><img src={image} alt="" className="w-58px h-58px rounded-full" /></div>
            <div>
              <h5 className="text-lg md:text-size-22 text-blackColor dark:text-blackColor-dark font-semibold pb-1">{name}</h5>
              <p className="text-sm text-lightGrey9">{role}</p>
            </div>
          </div>
          <div className="space-x-1">
            <i className="icofont-star text-xs md:text-lg text-yellow" />
            <i className="icofont-star text-xs md:text-lg text-yellow" />
            <i className="icofont-star text-xs md:text-lg text-yellow" />
            <i className="icofont-star text-xs md:text-lg text-yellow" />
            <i className="icofont-star text-xs md:text-lg text-lightGrey6" />
          </div>
        </div>
        <div><p className="text-contentColor dark:text-contentColor-dark">{text}</p></div>
      </div>
    </div>
  );
}