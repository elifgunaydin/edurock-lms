import Link from "next/link";

export default function QuizResultRow({ date, title, studentName, quiz, qus, tm, ca, result, isStriped }: any) {
  return (
    <tr className={`leading-1.8 md:leading-1.8 ${isStriped ? 'bg-lightGrey5 dark:bg-whiteColor-dark' : ''}`}>
      <th className="px-5px py-10px md:px-5 font-normal">
        <p className="flex">{date}</p>
        <span className="text-blackColor dark:text-blackColor-dark font-bold">{title}</span>
        <p>
          Student: <Link className="text-blackColor dark:text-blackColor-dark ml-1" href="#">{studentName}</Link>
        </p>
      </th>
      <td className="px-5px py-10px md:px-5"><p>{quiz}</p></td>
      <td className="px-5px py-10px md:px-5"><p>{qus}</p></td>
      <td className="px-5px py-10px md:px-5"><p>{tm}</p></td>
      <td className="px-5px py-10px md:px-5">
        <p className="text-xs">
          <span className="h-22px inline-block px-7px bg-greencolor2 leading-22px font-bold text-whiteColor rounded-md">
            {result}
          </span>
        </p>
      </td>
      <td className="px-5px py-10px md:px-5">
        <div className="dashboard__button__group">
          <Link className="flex items-center gap-1 text-sm font-bold text-whiteColor hover:text-primaryColor bg-primaryColor hover:bg-whiteColor dark:hover:bg-whiteColor-dark border border-primaryColor h-30px w-full px-14px leading-30px justify-center rounded-md my-5px" href="#">
            <svg xmlns="http://www.w3.org/2000/svg" width={14} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-edit">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
            Edit
          </Link>
          <Link className="flex items-center gap-1 text-sm font-bold text-whiteColor hover:text-secondaryColor bg-secondaryColor hover:bg-whiteColor dark:hover:bg-whiteColor-dark border border-secondaryColor h-30px w-full px-14px leading-30px justify-center rounded-md my-5px" href="#">
            <svg xmlns="http://www.w3.org/2000/svg" width={14} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-trash-2">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              <line x1="10" y1="11" x2="10" y2="17" />
              <line x1="14" y1="11" x2="14" y2="17" />
            </svg>
            Delete
          </Link>
        </div>
      </td>
    </tr>
  );
}