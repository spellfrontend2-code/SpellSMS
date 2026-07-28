import { ServicesWeOfferData } from "../../constants/Services";
import ServicesWeOfferCard from "./ServicesWeOfferCard";

function ServicesWeOffer()
{
    return (
         <div className="flex flex-col gap-10 items-center h-full w-full">
      <h1 className="text-2xl lg:text-3xl font-extrabold text-[var(--color-primary)] tracking-wider">Services We Offer</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 justify-center gap-10 h-full w-full">
        {ServicesWeOfferData.map((item) => (
          <div className="h-[200px] md:h-[300px] w-full rounded-xl">
            <ServicesWeOfferCard item={item} />
          </div>
        ))}
      </div>
    </div>
    );
}

export default ServicesWeOffer