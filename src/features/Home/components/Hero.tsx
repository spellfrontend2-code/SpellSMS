import { useNavigate } from "react-router-dom";
import HeroPic from "../../../assets/heropic.png";
import { Button } from "../../../components/ui/button";

function Hero() {
  const navigate = useNavigate();

  return (
    <div className="w-full">
      <div className="flex flex-col-reverse lg:flex-row items-center gap-10">
        {/* Left Content */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center gap-6">
          <p className="text-sm md:text-base font-semibold text-[var(--text-muted)]">
            Step up your marketing game with Faster and Reliable SMS services
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-wide text-[var(--color-primary)] leading-tight">
            One stop solution to all your SMS marketing requirements
          </h1>

          <p className="text-sm md:text-base text-[var(--text-muted)]">
            Fast and reliable connection software with various other features.
          </p>

          <Button
            variant="primaryButton"
            className="py-5 w-full sm:w-[180px] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)]"
            onClick={() => navigate("/contact")}
          >
            Refer &amp; Earn
          </Button>
        </div>

        {/* Right Image */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <img
            src={HeroPic}
            alt="SMS Marketing"
            className="w-full max-w-[500px] h-[250px] sm:h-[350px] lg:h-[500px] object-contain"
          />
        </div>
      </div>
    </div>
  );
}

export default Hero;