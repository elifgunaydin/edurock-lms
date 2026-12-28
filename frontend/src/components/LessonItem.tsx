import Link from "next/link";

export default function LessonItem({ type, title, link, time, hasPreview, isLast }: any) {
  // Tipe göre ikon belirliyoruz
  const icon = type === "video" ? "icofont-video-alt" : type === "audio" ? "icofont-audio" : "icofont-file-text";

  return (
    <li className={`py-4 flex items-center justify-between flex-wrap ${!isLast ? 'border-b border-borderColor dark:border-borderColor-dark' : ''}`}>
      <div>
        <h4 className="text-blackColor dark:text-blackColor-dark leading-1 font-light flex items-center">
          <i className={`${icon} mr-10px`} />
          <Link href={link} className="font-medium text-contentColor dark:text-contentColor-dark hover:text-primaryColor dark:hover:text-primaryColor">
            {title}
          </Link>
        </h4>
      </div>
      {time && (
        <div className="text-blackColor dark:text-blackColor-dark text-sm flex items-center">
          <p className="font-semibold">{time}</p>
          {hasPreview && (
            <Link href={link} className="bg-primaryColor text-whiteColor text-sm ml-5 rounded py-0.5">
              <span className="px-10px flex items-center gap-1">
                <i className="icofont-eye" />
                Preview
              </span>
            </Link>
          )}
        </div>
      )}
    </li>
  );
}