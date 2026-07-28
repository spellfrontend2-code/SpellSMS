import { WhyChooseUsData } from "../../constants/Services";
import WhyChooseUsCard from "./WhyChooseUSCard";

function WhyChooseUs() {
  return (
    <div className="h-full w-full flex flex-col gap-10 items-center">
      <h1 className="text-2xl lg:text-3xl font-extrabold text-[var(--color-primary)] tracking-wider">Why Choose Us?</h1>
      <div className="h-full w-full  grid grid-cols-3 md:grid-cols-4 justify-center gap-10 ">
        {WhyChooseUsData.map((item) => (
          <div className=" h-[130px] w-full rounded-lg">
            <WhyChooseUsCard item={item} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default WhyChooseUs;
