import { useState } from "react";
import DropdownDetails from "../../../components/common/DropdownDetails";

function ResellerFeature({ features }: any) {
  const [openFeature, setOpenFeature] = useState<number | null>(null);

  return (
    <div className="h-full w-full">
      <h1 className="text-center text-2xl lg:text-3xl font-extrabold text-[var(--color-primary)] tracking-wider">

        Spell SMS Reseller Features
      </h1>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
        {features?.map((feature:any, index: number) => (
          <div key={index}>
          <DropdownDetails
            feature={feature}
            index={index}
            open={openFeature}
            setOpen={setOpenFeature}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ResellerFeature;