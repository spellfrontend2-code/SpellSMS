function WhyChooseUsCard({item}:any)
{
    const Icon=item.icon
 return (
     <div className=" cursor-pointer text-sm md:text-base shadow-md hover:shadow-2xl rounded-xl h-full w-full flex flex-col justify-center items-center gap-5 p-5">
         <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-[var(--color-primary-light)] md:p-2 p-1"><Icon color="var(--color-primary)"/> </div>
         <div className="text-center font-semibold tracking-wider">{item.name}</div>
     </div>
 )
}

export default WhyChooseUsCard