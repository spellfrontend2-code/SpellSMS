import ContactForm from "../components/ContactForm";

function Contact() {
  return (
    <div className="flex flex-col h-full w-full gap-10 py-10 px-50 justify-center items-center">
      <h1 className="text-center text-5xl font-extrabold text-[var(--color-primary)] tracking-wider">
        Contact Us
      </h1>
      <p className="text-center text-lg font-semibold text-[var(--text-muted)] tracking-wider">
        For any inquiries, Feel free to message us{" "}
      </p>
      <ContactForm />
    </div>
  );
}

export default Contact;
