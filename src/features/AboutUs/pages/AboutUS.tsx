import AboutUsCard from "../../../components/common/AboutUsCard"
import OurFeatures from "../../../components/common/OurFeatures"
import WhyChooseUs from "../../../components/common/WhyChooseUs"
import { AboutUsData } from "../../../constants/AboutUs"

function AboutUs()
{
    return(
    <div className="flex  h-full w-full gap-10 py-10 px-10 justify-center items-center flex-col md:px-20 lg:px-50">
           <h1 className="text-center text-5xl font-extrabold text-[var(--color-primary)] tracking-wider">About Spell SMS</h1>
            <AboutUsCard aboutData={AboutUsData[1]}/>
            <WhyChooseUs/>
            <OurFeatures/>
        </div>
    )
}
export default AboutUs