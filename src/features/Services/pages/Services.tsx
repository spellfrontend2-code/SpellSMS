import OurFeatures from "../../../components/common/OurFeatures";
import ServicesWeOffer from "../../../components/common/ServicesWeOffer";

function Services() {
  
  return (
    <div className="flex  h-full w-full gap-10 py-10 px-10 justify-center items-center flex-col md:px-20 lg:px-50">
      <h1 className="text-center text-3xl font-extrabold text-[var(--color-primary)] tracking-wider lg:text-5xl">
        Our Services
      </h1>
      <p className="text-center text-base lg:text-lg font-semibold text-[var(--text-muted)] tracking-wider ">
        As a Bulk SMS Company We Provide Enterprise Messaging Solution
      </p>

      <ServicesWeOffer />
      <OurFeatures />
    </div>
  );
}

export default Services;
