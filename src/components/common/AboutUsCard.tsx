import About from "../../assets/about.jpg";
import { Button } from "../ui/button";
function AboutUsCard({aboutData}:any) {
    const title = aboutData.title.replace(
  "SMS",
  `<span class="text-[var(--color-accent)]">SMS</span>`
);
const paragraphs = aboutData.description
  .split(". ")
  .filter(Boolean);
  return (
    <div className="flex flex-col gap-5 h-[500px] w-full">
      <div className="flex gap-5 h-full w-full ">
        <div className="h-full w-1/2 rounded-xl overflow-hidden">
          <img src={About} className="h-full w-full object-cover" />
        </div>
        <div className="flex flex-col justify-between h-full w-1/2">
          <h1
  className="text-5xl font-extrabold tracking-wider text-[var(--color-primary)]"
  dangerouslySetInnerHTML={{ __html: title }}
/>

          <div className="h-[55%] w-full text-[var(--text-muted)] flex flex-col gap-4">
  {paragraphs.map((paragraph, index) => (
    <p key={index}>
      {paragraph}
      {!paragraph.endsWith(".") && "."}
    </p>
  ))}
</div>
          <Button
            variant="primaryButton"
            className="py-5 w-[150px] hover:bg-[var(--color-accent)]"
          >
            Contact Us{" "}
          </Button>
        </div>
      </div>
    </div>
  );
}
export default AboutUsCard;
