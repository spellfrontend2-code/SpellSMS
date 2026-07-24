import { ChevronRight } from "lucide-react"
function ServicesWeOfferCard({item}:any)
{
        const Icon=item.icon

    return (
        <div className="bg-[var(--bg-card)] flex flex-col justify-between p-10 cursor-pointer shadow-md hover:shadow-2xl rounded-xl h-full w-full  ">
         <div className="flex items-center justify-center h-10 w-10 rounded-lg text-white  bg-[var(--gradient-brand-end)]"><Icon /> </div>
         <div className="font-bold">{item.name}</div>
         <div className="text-[var(--text-muted)]">{item.description}</div>
         <div className="text-[var(--text-muted)] hover:text-[var(--color-primary)] font-bold flex items-center">Learn more<ChevronRight size={15} strokeWidth={4}/></div>
     </div>
    );
}

export default ServicesWeOfferCard