import { Mail, Phone } from "lucide-react";

type ServiceCardProps = {
  image: string;
  title: string;
  shortIntro: string;
  description: string;
  phone: string;
  email: string;
};

function ServiceCard({
  image,
  title,
  shortIntro,
  description,
  phone,
  email,
}: ServiceCardProps) {
  return (
    <section className=" h-[400px] w-full rounded-2xl bg-[var(--bg-section-tint)] shadow-[var(--shadow-md)] p-10">
      <div className="flex gap-12 items-center h-full w-full ">
        {/* Left */}
        <div className=" h-full w-2/3 ">
          <h2 className="text-5xl font-bold text-[var(--color-primary)]">
            {title}
          </h2>

          <p className="text-base font-semibold text-[var(--color-accent)] leading-8">
            {shortIntro}
          </p>

          <p className="text-[var(--text-muted)] leading-8 text-justify">
            {description}
          </p>

          <div className="space-y-3 pt-4">
            <div className="flex items-center gap-3">
              <Phone
                size={20}
                className="text-[var(--color-primary)]"
              />

              <span className="font-medium text-[var(--text-secondary)]">
                Phone:
              </span>

              <span className="text-[var(--text-secondary)]">
                {phone}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Mail
                size={20}
                className="text-[var(--color-primary)]"
              />

              <span className="font-medium text-[var(--text-secondary)]">
                Email:
              </span>

              <span className="text-[var(--text-secondary)]">
                {email}
              </span>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="flex justify-center h-full w-1/3 ">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export default ServiceCard;