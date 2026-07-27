import { useParams } from "react-router-dom";
import { servicesList } from "../../../constants/Navbar";
import ServiceCard from "../components/ServiceCard";

function ServicesList() {
  const { slug } = useParams();
  return (
    <div className="flex  h-full w-full gap-10 py-10 px-10 justify-center items-center flex-col md:px-20 lg:px-50">
      <h1 className="text-center text-5xl font-extrabold text-[var(--color-primary)] tracking-wider">
        Services
      </h1>
      <div className="h-full w-full flex justify-center">
        {servicesList.map((item) => {
          if (item.slug === slug) {
            return <ServiceCard item={item} />;
          }
        })}
      </div>
    </div>
  );
}

export default ServicesList;
