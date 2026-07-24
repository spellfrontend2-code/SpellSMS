import { useForm } from "react-hook-form";
import { Button } from "../../../components/ui/button";
import { ContactData } from "../../../constants/AboutUs";
const inputStyle =
  "border border-[var(--color-primary)] rounded-md px-5 py-2 text-[var(--text-muted)] w-full";
function ContactForm() {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });
  const onSubmit = (data: any) => {
    console.log(data);
  };
  return (
    <div className="flex  h-[550px] w-[90%] gap-10 bg-[var(--bg-section-tint)] p-20 rounded-xl">
      <div className="flex flex-col justify-between h-full w-[50%] ">
        <div className=" h-[15%]"><h1 className="text-center text-3xl font-extrabold text-[var(--color-primary)] tracking-wider">
          Drop Us A Message For Any Query
        </h1>
        <p className="text-center text-sm font-semibold text-[var(--text-muted)] tracking-wider">
          Any enquiry related to order and queries? Please message us !!{" "}
        </p></div>
        <div className="flex flex-col justify-between h-[70%] w-full">
          {ContactData?.map((contact) => {
            const Icon = contact.icon;
            return (
              <div className="flex items-center gap-3">
                <div className="text-[var(--text-muted)] h-15 w-15 bg-gray-100 flex items-center justify-center rounded-lg">
                  <Icon color="var(--color-primary)" />
                </div>

                <div className="">
                  <h1 className="font-bold text-xl text-[var(--color-accent)]">
                    {contact?.title}
                  </h1>
                  <p className="">{contact?.info}</p>
                </div>
              </div>
            );
          })}{" "}
        </div>
      </div>
      <div className="flex flex-col justify-between h-full w-[50%] ">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
          <div className="flex flex-col">
            <label>Name</label>
            <input type="text" {...register("name")} className={inputStyle} />
          </div>
          <div className="flex flex-col">
            <label>Email</label>
            <input type="email" {...register("email")} className={inputStyle} />
          </div>
          <div className="flex flex-col">
            <label>Subject</label>
            <input
              type="text"
              {...register("subject")}
              className={inputStyle}
            />
          </div>
          <div className="flex flex-col">
            <label>Message</label>
            <input
              type="text"
              {...register("message")}
              className={inputStyle}
            />
          </div>
          <Button variant="primaryButton" type="submit" className="py-5">
            Submit
          </Button>
        </form>
      </div>
    </div>
  );
}
export default ContactForm;
