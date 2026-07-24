import { WhyChooseUsData } from "../../constants/Services";
import WhyChooseUsCard from "./WhyChooseUSCard";

function WhyChooseUs() {
  return (
    <div className="flex flex-col gap-10 items-center">
      <h1 className="text-3xl font-bold text-[var(--color-primary)] tracking-wider">Why Choose Us?</h1>
      <div className="grid grid-cols-4 justify-center gap-10 h-full w-full">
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
