import { Asterisk } from "lucide-react";
import features from "../../assets/features.jpg";
import { FeaturesData } from "../../constants/Features";
import { Button } from "../ui/button";
function OurFeatures() {
  return (
    <div className="flex flex-col gap-5 h-[500px] w-full ">
      <div className="text-5xl font-bold tracking-wider text-[var(--color-primary)] h-[15%]">Our Features</div>
      <div className="flex gap-5 h-[85%] w-full ">
        <div className="flex flex-col justify-between h-full w-1/2 ">
        <div className="h-[80%] w-full text-[var(--text-muted)] flex flex-col justify-between">
            {
            FeaturesData?.map((feature)=><p className=" text-base flex justify-start items-center"><Asterisk size={15}/>{feature}</p>)
            }
       </div>
       <Button variant="primaryButton" className="h-[10%] w-[150px] hover:bg-[var(--color-accent)]">Order Services</Button>
        </div>
        <div className="h-full w-1/2 rounded-xl overflow-hidden ">
          <img src={features} className="h-full w-full object-cover"/>
        </div>
      </div>
    </div>
  );
}

export default OurFeatures;
