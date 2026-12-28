export default function StatCard({ image, number, suffix, text }: any) {
  return (
    <div className="basis-full sm:basis-1/2 lg:basis-1/4" data-aos="fade-up">
      <div className="flex gap-4">
        <div><img src={image} alt="" /></div>
        <div>
          <p className="text-size-34 leading-[1.1] text-blackColor font-bold font-hind dark:text-blackColor-dark">
            <span data-countup-number={number}>{number}</span><span>{suffix}</span>
          </p>
          <p className="uppercase text-blackColor font-medium leading-[18px] dark:text-blackColor-dark">
            {text}
          </p>
        </div>
      </div>
    </div>
  );
}