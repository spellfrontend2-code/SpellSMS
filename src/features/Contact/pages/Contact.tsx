import ContactForm from "../components/ContactForm";
import LocationMap from "../components/LocationMap";

function Contact() {

  return (
    <div className="flex  h-full w-full gap-10 py-10 px-10 justify-center items-center flex-col md:px-20 lg:px-50">
      <h1 className="text-center text-3xl font-extrabold text-[var(--color-primary)] tracking-wider lg:text-5xl">
        Contact Us
      </h1>
      <p className="text-center text-base lg:text-lg font-semibold text-[var(--text-muted)] tracking-wider ">
        For any inquiries, Feel free to message us{" "}
      </p>
      <ContactForm />
            <div className="h-full w-full "><LocationMap /></div>

    </div>
  );
}

export default Contact;
