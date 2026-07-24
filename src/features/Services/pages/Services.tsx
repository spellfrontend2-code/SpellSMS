import OurFeatures from "../../../components/common/OurFeatures";
import ServicesWeOffer from "../../../components/common/ServicesWeOffer";

function Services() {
  return (
    <div className="flex flex-col h-full w-full gap-10 py-10 px-50">
      <h1 className="text-center text-5xl font-extrabold text-[var(--color-primary)] tracking-wider">
        Our Services
      </h1>
      <p className="text-center text-lg font-semibold text-[var(--text-muted)] tracking-wider">
        As a Bulk SMS Company We Provide Enterprise Messaging Solution
      </p>

      <ServicesWeOffer />
      <OurFeatures />
    </div>
  );
}

export default Services;
