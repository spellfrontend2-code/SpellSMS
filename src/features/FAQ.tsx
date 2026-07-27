import { useState } from "react";
import DropdownDetails from "../components/common/DropdownDetails";
import { faqData } from "../constants/FAQ";

function FAQ() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  return (
     <div className="flex flex-col h-full w-full gap-10 py-10 px-50 justify-center items-center">
      <h1 className="text-center text-5xl font-extrabold text-[var(--color-primary)] tracking-wider">
        Frequently Asked Questions
      </h1>
      <div className="h-full w-full grid grid-cols-2 gap-5 mt-5">
        {faqData?.map((faq, index: number) => (
          <div key={index} className="min-w-0">
            <DropdownDetails
              feature={faq}
              index={index}
              open={openFAQ}
              setOpen={setOpenFAQ}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
export default FAQ;
