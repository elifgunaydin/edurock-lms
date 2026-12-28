export default function ContactInfoCard({ svgIcon, title, line1, line2 }: any) {
  return (
    <div className="pt-15px pr-35px pb-25px pl-5 lg:pt-10 lg:pb-10 lg:pl-35px transition-all duration-300 border border-borderColor dark:border-borderColor-dark shadow-address hover:shadow-address-hover hover:-translate-y-5px flex items-center gap-5 lg:gap-30px">
      <div>
        {svgIcon}
      </div>
      <div>
        <h3 className="text-2xl font-semibold text-blackColor dark:text-blackColor-dark leading-38px">{title}</h3>
        <p className="text-size-13 lg:text-size-15 text-contentColor dark:text-contentColor-dark leading-5">{line1}</p>
        <p className="text-size-15 text-contentColor dark:text-contentColor-dark leading-26px">{line2}</p>
      </div>
    </div>
  );
}