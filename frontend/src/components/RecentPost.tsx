import Link from "next/link";

export default function RecentPost({ image, number, date, title, link }: any) {
  return (
    <li className="flex items-center">
      <div className="w-2/5 pr-5 relative">
        <Link href={link} className="w-full">
          <img src={image} alt="" className="w-full" />
        </Link>
        <span className="text-xs font-medium text-whiteColor h-6 w-6 leading-6 text-center bg-primaryColor absolute top-0 left-0">
          {number}
        </span>
      </div>
      <div className="w-3/5">
        <Link href={link} className="w-full text-sm text-contentColor font-medium leading-7 dark:text-contentColor-dark hover:text-primaryColor dark:hover:text-primaryColor">
          {date}
        </Link>
        <h3 className="font-bold leading-22px mb-15px">
          <Link className="text-blackColor dark:text-blackColor-dark hover:text-primaryColor dark:hover:text-primaryColor" href={link}>
            {title}
          </Link>
        </h3>
      </div>
    </li>
  );
}