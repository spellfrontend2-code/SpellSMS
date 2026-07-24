import HeroPic from "../../../assets/heropic.png";
import { Button } from "../../../components/ui/button";
function Hero() {
  return (
    <div className="flex flex-col gap-5 h-[500px] w-full ">
      <div className="flex justify-between items-center gap-5 h-[80%] w-full ">
        <div className="flex flex-col justify-center gap-6 h-1/2 w-[50%] ">
          <p className="font-semibold">
            Step up your marketing game with Faster and Reliable SMS services
          </p>
          <h1 className="text-5xl font-extrabold tracking-wider text-[var(--color-primary)]">
            One stop solution to all your SMS marketing requirements
          </h1>

          <div className="h-[90%] w-full text-[var(--text-muted)] flex flex-col justify-center gap-2 ">
            <p>
              Fast and reliable connection software with various other features
            </p>
          </div>
          <Button
            variant="primaryButton"
            className="py-5 w-[150px] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)]"
          >
            Refer & Earn{" "}
          </Button>
        </div>
        <div className="h-full w-1/2 rounded-xl overflow-hidden">
          <img src={HeroPic} className="h-full w-full object-contain" />
        </div>
      </div>
    </div>
  );
}

export default Hero;
