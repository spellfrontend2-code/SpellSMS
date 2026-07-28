import { Asterisk } from "lucide-react";
import features from "../../assets/features.jpg";
import { FeaturesData } from "../../constants/Features";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

function OurFeatures() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col w-full  text-justify">
      <div className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-wider text-[var(--color-primary)]">
        Our Features
      </div>

      <div className="flex flex-col-reverse md:flex-row gap-8 items-center">
        <div className="w-full md:w-1/2 flex flex-col gap-8">
          <div className="flex flex-col gap-4 text-[var(--text-muted)]">
            {FeaturesData?.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-2 text-sm md:text-base"
              >
                <Asterisk
                  size={16}
                  className="mt-1 shrink-0 text-[var(--color-primary)]"
                />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          <Button
            variant="primaryButton"
            className="py-5 w-full sm:w-[180px] hover:bg-[var(--color-accent)] text-sm md:text-base"
            onClick={() => navigate("/contact")}
          >
            Order Services
          </Button>
        </div>

        <div className="w-full md:w-1/2 rounded-xl overflow-hidden">
          <img
            src={features}
            alt="Our Features"
            className="w-full h-[250px] sm:h-[350px] lg:h-[500px] object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export default OurFeatures;