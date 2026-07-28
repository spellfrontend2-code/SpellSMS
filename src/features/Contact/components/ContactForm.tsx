import { useForm } from "react-hook-form";
import { Button } from "../../../components/ui/button";
import { ContactData } from "../../../constants/AboutUs";
import { inputStyle } from "../../../styles/inputStyle";
import type { ContactForm } from "../types/ContactForm";

function ContactForm() {
  const { register, handleSubmit } = useForm<ContactForm>({
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = (data: ContactForm) => {
    console.log(data);
  };

  return (
    <div
      className="
        flex flex-col 
        w-full 
        gap-10 
        bg-[var(--bg-section-tint)] 
        p-6 
        rounded-xl
        md:p-10
        lg:p-20
        md:h-auto
        lg:h-[650px]
        md:flex-row
      "
    >
      <div
        className="
          flex flex-col 
          w-full
          gap-8
          md:w-1/2
        "
      >
        <div>
          <h1
            className="
              text-2xl
              font-extrabold 
              text-[var(--color-primary)] 
              tracking-wider
              lg:text-3xl
            "
          >
            Drop Us A Message For Any Query
          </h1>

          <p
            className="
              mt-3
              text-sm 
              md:text-base
              font-semibold 
              text-[var(--text-muted)] 
              tracking-wider
            "
          >
            Any enquiry related to order and queries? Please message us !!
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {ContactData?.map((contact, index) => {
            const Icon = contact.icon;

            return (
              <div 
                key={index}
                className="flex items-center gap-4"
              >
                <div
                  className="
                    flex 
                    items-center 
                    justify-center 
                    h-12 
                    w-12
                    md:h-15 
                    md:w-15
                    bg-[var(--bg-card)] 
                    rounded-lg
                    shrink-0
                  "
                >
                  <Icon color="var(--color-primary)" />
                </div>

                <div>
                  <h1
                    className="
                      font-bold 
                      text-base
md:text-lg
                      text-[var(--color-accent)]
                    "
                  >
                    {contact?.title}
                  </h1>

                  <p className="text-sm lg:text-base text-[var(--text-muted)]">
                    {contact?.info}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Form */}
      <div
        className="
          w-full
          md:w-1/2
        "
      >
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-5"
        >
          <div className="flex flex-col gap-1">
            <label>Name</label>
            <input
              type="text"
              {...register("name")}
              placeholder="Your Name"
              className={inputStyle}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label>Email</label>
            <input
              type="email"
              {...register("email")}
              placeholder="Your Email"
              className={inputStyle}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label>Subject</label>
            <input
              type="text"
              {...register("subject")}
              placeholder="Subject"
              className={inputStyle}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label>Message</label>
            <textarea
              {...register("message")}
              placeholder="Message"
              className={`${inputStyle} min-h-[120px] resize-none`}
            />
          </div>

          <Button 
            variant="primaryButton" 
            type="submit" 
            className="py-5"
          >
            Submit
          </Button>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;