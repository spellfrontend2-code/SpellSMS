import { ChevronDown } from "lucide-react";

function DropdownDetails({ feature, index, open, setOpen }: any) {
  return (
    <div
      className={`bg-[var(--bg-section-tint)] p-5 cursor-pointer shadow-sm rounded-md w-full transition-all duration-300 ${
        open === index ? "max-h-[200px]" : "h-[50px]"
      }`}
      onClick={() => setOpen(open === index ? null : index)}
    >
      <div className="flex items-center justify-between text-sm md:text-base font-semibold text-[var(--text-muted)] tracking-wider">
        {feature.title}

        <ChevronDown
          className={`transition-transform duration-300 ${
            open === index ? "rotate-180" : ""
          }`}
        />
      </div>

      {open === index && (
        <div className="mt-4 max-h-[120px] overflow-y-auto scrollbar-thin scrollbar-thumb-[var(--text-muted)] scrollbar-track-gray-100">
          <p className="text-sm  md:text-base text-[var(--text-muted)]">
            {feature.description}
          </p>
        </div>
      )}
    </div>
  );
}

export default DropdownDetails;
