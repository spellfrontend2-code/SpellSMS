function WhoCanUseCard({item}:any) {
        const Icon=item.icon

    return (
        <div className="bg-[var(--bg-card)] text-sm md:text-base flex flex-col justify-between p-10 cursor-pointer shadow-md hover:shadow-2xl rounded-lg h-full w-full  ">
         <div className="flex items-center justify-center h-10 w-10 rounded-lg text-white  bg-[var(--color-primary)]"><Icon /> </div>
         <div className="font-bold">{item.name}</div>
         <div className="flex flex-col"><ul className="text-[var(--text-muted)] list-disc">{item.services.map((service)=><li>{service}</li>)}</ul></div>
     </div>
    );
}

export default WhoCanUseCard