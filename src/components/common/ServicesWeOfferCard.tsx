import { ChevronRight } from "lucide-react"
function ServicesWeOfferCard({item}:any)
{
        const Icon=item.icon

    return (
        <div className="text-justify text-sm md:text-base bg-[var(--bg-card)] flex flex-col justify-between p-10 cursor-pointer shadow-md hover:shadow-2xl rounded-xl h-full w-full group ">
         <div className="flex items-center justify-center p-1 md:p-2 h-10 w-10 rounded-lg text-white  bg-[var(--gradient-brand-end)]"><Icon /> </div>
         <div className="font-bold">{item.name}</div>
         <div className="text-[var(--text-muted)]">{item.description}</div>
         <div className="text-[var(--text-muted)] group-hover:text-[var(--color-primary)] font-bold flex items-center">Learn more<ChevronRight size={15} strokeWidth={4} className="group-hover:translate-x-2 transition-transform duration-300"/></div>
     </div>
    );
}

export default ServicesWeOfferCard