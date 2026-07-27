import { ServiceDetail } from "../../../constants/Services";
import ServiceCard from "../../Services/components/ServiceCard";
import GetQuotation from "../components/GetQuotation";
import ResellerFeature from "../components/ResellerFeature";

function Reseller() {
  return (
     <div className="flex  h-full w-full gap-10 py-10 px-10 justify-center items-center flex-col md:px-20 lg:px-50">
      <h1 className="text-center text-3xl font-extrabold text-[var(--color-primary)] tracking-wider lg:text-5xl">
          Partner with us / Reseller
      </h1>
         <p className="text-center text-base lg:text-lg font-semibold text-[var(--text-muted)] tracking-wider ">
        Let’s become partner and work together
      </p>
      <ServiceCard item={ServiceDetail} />
      <ResellerFeature features={ServiceDetail?.features} />
      <GetQuotation />
    </div>
  );
}

export default Reseller;
