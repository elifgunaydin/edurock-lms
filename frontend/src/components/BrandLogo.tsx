import Link from "next/link";

export default function BrandLogo({ image }: any) {
  return (
    <div className="basis-1/2 md:basis-1/4 lg:basis-1/5" data-aos="fade-up">
      <Link href="#" className="pt-25px pb-45px text-center w-full flex justify-center">
        <img src={image} alt="" />
      </Link>
    </div>
  );
}