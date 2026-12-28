export default function QuizQuestion({ currentQ, totalQ, time, questionTitle, options, namePrefix }: any) {
  return (
    <div className="mb-8">
      <ul className="flex flex-wrap items-center gap-x-1">
        <li className="text-bodyColor dark:text-bodyColor-dark leading-1.8">Question : {currentQ}/{totalQ} |</li>
        <li className="text-bodyColor dark:text-bodyColor-dark leading-1.8">Attempts allowed : 1 |</li>
        <li className="text-bodyColor dark:text-bodyColor-dark leading-1.8">Time: {time} Min</li>
      </ul>
      <hr className="border-borderColor2 dark:opacity-30 my-4" />
      <h4 className="text-2xl sm:text-size-28 font-bold leading-1.2 text-blackColor dark:text-blackColor-dark mb-15px">
        {questionTitle}
      </h4>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-0.5 gap-x-30px">
        {options.map((opt: string, index: number) => {
          const id = `${namePrefix}-${index}`;
          return (
            <li key={index} className="flex items-center gap-x-2">
              <input 
                className="relative w-4 h-4 z-0 rounded after:absolute after:w-4 after:h-4 after:left-0 after:top-0 block after:-z-1 after:rounded after:focus:shadow-select box-content" 
                type="checkbox" 
                value="" 
                id={id} 
              />
              <label htmlFor={id} className="text-bodyColor dark:text-bodyColor-dark leading-1.8">
                {opt}
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}