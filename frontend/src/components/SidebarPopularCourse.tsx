import Link from "next/link";

interface SidebarPopularCourseProps {
  id?: number;
  image?: string | null;
  price?: string;
  title?: string;
  link?: string;
}

export default function SidebarPopularCourse({ 
  id, 
  image, 
  price = "Free", 
  title = "Course Title", 
  link = "#" 
}: SidebarPopularCourseProps) {
  const targetLink = link !== "#" ? link : "#";
  // Eğer image verisi yoksa veya "string" ise kendi varsayılanını atar (Parent bileşen bunu zaten dinamik gönderecek)
  const finalImage = image && image.trim() !== "" && image !== "string" ? image : "/assets/images/blog-details/blog-details__6.png";

  return (
    <li className="flex items-center">
      <div className="w-[91px] h-auto mr-5 flex-shrink-0">
        <Link href={targetLink as any} className="w-full block">
          <img src={finalImage} alt={title} className="w-full h-[65px] rounded object-cover" />
        </Link>
      </div>
      <div className="flex-grow">
        <h3 className="text-sm text-primaryColor font-medium leading-[17px] mb-1">{price}</h3>
        <Link href={targetLink as any} className="text-blackColor dark:text-blackColor-dark hover:text-primaryColor dark:hover:text-primaryColor font-semibold leading-22px block line-clamp-2">
          {title}
        </Link>
      </div>
    </li>
  );
}