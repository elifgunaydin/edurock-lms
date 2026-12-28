import Link from "next/link";

export default function PricingCard({ title, price, icon, features, isSecondary }: any) {
  return (
    <div className="p-10 pt-50px bg-lightGrey10 hover:bg-whiteColor hover:shadow-plan transition-all duration-300 rounded-lg dark:bg-lightGrey10-dark dark:hover:bg-whiteColor-dark" data-aos="fade-up">
      <div className="relative mb-55px">
        <h3 className="text-size-28 font-semibold text-blackColor leading-45px mb-15px uppercase dark:text-blackColor-dark">{title}</h3>
        <h6 className="text-5xl text-blackColor font-medium mb-15px dark:text-blackColor-dark">
          <span className="text-size-58 pr-1">$</span>{price}
          <span className="text-size-22 text-contentColor dark:text-contentColor-dark"> / month</span>
        </h6>
        <p className="text-blackColor dark:text-blackColor-dark">Perfect for startup</p>
        <img className="absolute top-0 right-0 -translate-y-30px" src={icon} alt="" />
      </div>
      <div>
        <ul className="flex flex-col gap-y-30px">
          {features.map((feature: any, index: number) => (
            <li key={index} className="flex items-center">
              <i className={`${feature.included ? 'icofont-check bg-secondaryColor' : 'icofont-close bg-lightGrey6'} text-whiteColor px-1 py-3px mr-15px rounded-full text-xs`} />
              <span className="text-lg text-deepblue font-medium dark:text-deepblue-dark">{feature.text}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <Link href="#" className={`w-full py-10px px-25px text-size-15 text-center text-whiteColor border mb-25px mt-30px rounded dark:hover:text-whiteColor dark:hover:bg-whiteColor-dark inline-block ${isSecondary ? 'bg-secondaryColor border-secondaryColor hover:bg-whiteColor hover:text-secondaryColor' : 'bg-primaryColor border-primaryColor hover:bg-whiteColor hover:text-primaryColor'}`}>
          Get Started
        </Link>
        <p className="text-size-15 text-contentColor dark:text-contentColor-dark">No credit card required</p>
      </div>
    </div>
  );
}