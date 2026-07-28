import { WhoCanUseData } from "../../constants/Services";
import WhoCanUseCard from "./WhoCanUseCard";

function WhoCanUse()
{
    return (
           <div className="h-full w-full flex flex-col items-center gap-10">
      <h1 className="text-2xl lg:text-3xl font-extrabold text-[var(--color-primary)] tracking-wider">Who Can Use?</h1>
      <div className="grid grid-cols-2 md:grid-cols-5 justify-center gap-10 h-full w-full">
        {WhoCanUseData.map((item) => (
          <div className=" h-[250px] w-full rounded-lg">
            <WhoCanUseCard item={item} />
          </div>
        ))}
      </div>
    </div>
    );
}

export default WhoCanUse