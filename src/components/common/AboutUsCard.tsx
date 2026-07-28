import About from "../../assets/about.jpg";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

function AboutUsCard({ aboutData }: any) {
  const navigate = useNavigate();

  const title = aboutData.title.replace(
    "SMS",
    `<span class="text-[var(--color-accent)]">SMS</span>`
  );

  const paragraphs = aboutData.description
    .split(". ")
    .filter(Boolean);

  return (
    <div className="w-full">
      <div className="flex flex-col lg:flex-row gap-8 items-center">
        {/* Image */}
        <div className="w-full lg:w-1/2 rounded-xl overflow-hidden">
          <img
            src={About}
            alt="About"
            className="w-full h-[250px] sm:h-[350px] lg:h-[500px] object-cover"
          />
        </div>

        {/* Content */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center gap-6">
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-wide text-[var(--color-primary)]"
            dangerouslySetInnerHTML={{ __html: title }}
          />

          <div className="flex flex-col gap-4 text-sm md:text-base text-justify text-[var(--text-muted)]">

            {paragraphs.map((paragraph: string, index: number) => (
              <p key={index}>
                {paragraph}
                {!paragraph.endsWith(".") && "."}
              </p>
            ))}
          </div>

          <Button
            variant="primaryButton"
            className="py-5 w-full sm:w-[180px] hover:bg-[var(--color-accent)]"
            onClick={() => navigate("/contact")}
          >
            Contact Us
          </Button>
        </div>
      </div>
    </div>
  );
}

export default AboutUsCard;