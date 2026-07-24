import AboutUsCard from "../../../components/common/AboutUsCard";
import OurFeatures from "../../../components/common/OurFeatures";
import ServicesWeOffer from "../../../components/common/ServicesWeOffer";
import WhoCanUse from "../../../components/common/WhoCanUse";
import WhyChooseUs from "../../../components/common/WhyChooseUs";
import { AboutUsData } from "../../../constants/AboutUs";
import Hero from "../components/Hero";
function Home() {
  return (
    <div className="flex flex-col h-full w-full gap-10 py-10 px-50">
      <Hero/>
     <AboutUsCard aboutData={AboutUsData[0]}/>
     <WhyChooseUs />
      <ServicesWeOffer />
      <OurFeatures/>
      <WhoCanUse />
    </div>
  );
}

export default Home;
