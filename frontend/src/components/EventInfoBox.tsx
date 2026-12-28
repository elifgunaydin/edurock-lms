export default function EventInfoBox({ image, title, subtitle, hasImage = true }: any) {
  return (
    <div className="flex mr-26px md:mr-76px items-center mb-15px" data-aos="fade-up">
      {hasImage && image && (
        <div className="flex-shrink-0 w-66px h-66px mr-3">
          <img src={image} alt="" className="w-full h-full object-cover rounded-full" />
        </div>
      )}
      <div>
        <p className="text-base md:text-size-11 lg:text-base font-medium text-blackColor dark:text-blackColor-dark leading-19px">
          {title}
        </p>
        <p className="text-sm md:text-xs lg:text-sm text-contentColor dark:text-contentColor-dark leading-4">
          {subtitle}
        </p>
      </div>
    </div>
  );
}