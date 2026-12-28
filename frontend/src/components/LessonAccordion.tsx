export default function LessonAccordion({ title, isActive, isFirst, isLast, children }: any) {
  return (
    <li className={`accordion mb-25px overflow-hidden ${isActive ? 'active' : ''}`}>
      <div className={`bg-whiteColor border border-borderColor dark:bg-whiteColor-dark dark:border-borderColor-dark ${isFirst ? 'rounded-t-md' : ''} ${isLast ? 'rounded-b-md' : ''}`}>
        {/* Controller */}
        <div>
          <button className="accordion-controller flex justify-between items-center text-xl text-headingColor font-bold w-full px-5 py-18px dark:text-headingColor-dark font-hind leading-[20px]">
            <span>{title}</span>
            <svg className={`transition-all duration-500 ${isActive ? 'rotate-180' : 'rotate-0'}`} width={20} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="#212529">
              <path fillRule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z" />
            </svg>
          </button>
        </div>
        {/* Content */}
        <div className={`accordion-content transition-all duration-500 ${isActive ? '' : 'h-0'}`}>
          <div className="content-wrapper p-10px md:px-30px">
            <ul>
              {children}
            </ul>
          </div>
        </div>
      </div>
    </li>
  );
}