import { Mail, Phone } from "lucide-react";

// type ServiceCardProps = {
//   image: string;
//   title: string;
//   shortIntro: string;
//   description: string;
//   phone: string;
//   email: string;
// };

function ServiceCard({
 item
}: any) {
  return (
    <section className=" h-fit w-full rounded-2xl bg-[var(--bg-section-tint)] shadow-[var(--shadow-md)] p-5 lg:p-10 text-justify">
      <div className="flex flex-col gap-12 h-full w-full  ">
              <h1 className=" text-3xl font-extrabold text-[var(--color-primary)] tracking-wider lg:text-5xl">
            {item?.name}
          </h1>
        <div className="flex flex-col-reverse lg:flex-row justify-between gap-10 h-full w-full">
        {/* Left */}
        <div className=" flex flex-col gap-5 justify-start h-full w-full lg:w-2/3 ">


          <p className="text-sm md::text-base font-semibold text-[var(--color-accent)] tracking-wider leading-8">
            {item?.title}
          </p>

          <p className="text-sm md:text-base text-[var(--text-muted)] leading-8  text-justify">
            {item?.description}
          </p>

          <div className="space-y-3 pt-4 text-sm md:text-base">
            {item?.phone && <div className="flex items-center gap-3">
              <Phone
                size={20}
                className="text-[var(--color-primary)]"
              />

              <span className="font-medium text-[var(--text-secondary)]">
                Phone:
              </span>

              <span className="text-[var(--text-secondary)]">
                {item?.phone}
              </span>
            </div>}

            {item?.email && <div className="flex items-center gap-3">
              <Mail
                size={20}
                className="text-[var(--color-primary)]"
              />

              <span className="font-medium text-[var(--text-secondary)]">
                Email:
              </span>

              <span className="text-[var(--text-secondary)]">
                {item?.email}
              </span>
            </div>}
          </div>
        </div>

        {/* Right */}
        <div className="flex justify-center h-[300px] w-full lg:w-1/3 ">
          <img
            src={item?.image}
            alt={item?.title}
            className="w-full h-full object-cover"
          />
        </div>
        </div>
      </div>
    </section>
  );
}

export default ServiceCard;