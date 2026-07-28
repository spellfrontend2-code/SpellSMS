import { useForm } from "react-hook-form";
import { Button } from "../../../components/ui/button";
import { inputStyle } from "../../../styles/inputStyle";

interface QuotationForm {
  companyName: string;
  customerName: string;
  telephone: string;
  mobile: string;
  email: string;
  address: string;
  subject: string;
  numberOfSMS: number;
}

function GetQuotation() {
  const { register, handleSubmit } = useForm<QuotationForm>({
    defaultValues: {
      companyName: "",
      customerName: "",
      telephone: "",
      mobile: "",
      email: "",
      address: "",
      subject: "",
      numberOfSMS: undefined,
    },
  });

  const onSubmit = (data: QuotationForm) => {
    console.log(data);
  };

  return (
    <div className="flex flex-col  h-[650px] w-full gap-5 bg-[var(--bg-section-tint)] p-5 md:p-20 rounded-xl">
      <h1 className="h-[10%]  text-center text-2xl lg:text-3xl font-extrabold text-[var(--color-primary)] tracking-wider">

        Get Quotation
      </h1>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="h-[90%] w-full flex flex-col justify-between items-center"
      >
        <div className="h-[80%] w-full grid grid-cols-1 md:grid-cols-2 gap-5">
            <input
          type="text"
          placeholder="Company Name"
          {...register("companyName")}
          className={inputStyle}
        />

        <input
          type="text"
          placeholder="Customer Name"
          {...register("customerName")}
          className={inputStyle}
        />

        <input
          type="text"
          placeholder="Telephone"
          {...register("telephone")}
          className={inputStyle}
        />

        <input
          type="text"
          placeholder="Mobile"
          {...register("mobile")}
          className={inputStyle}
        />

        <input
          type="email"
          placeholder="Email"
          {...register("email")}
          className={inputStyle}
        />

        <input
          type="text"
          placeholder="Address"
          {...register("address")}
          className={inputStyle}
        />

        <input
          type="text"
          placeholder="Subject"
          {...register("subject")}
          className={inputStyle}
        />

        <input
          type="number"
          placeholder="Number of SMS Consume/Month"
          {...register("numberOfSMS", {
            valueAsNumber: true,
          })}
          min={1}
          className={inputStyle}
        /></div>

          <Button 
            variant="primaryButton" 
            type="submit" 
            className="py-5 w-[180px]"
          >
          Get Quotation
        </Button>
      </form>
    </div>
  );
}

export default GetQuotation;
