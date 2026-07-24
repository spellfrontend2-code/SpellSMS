import { ServiceDetail } from "../../../constants/Services"
import ServiceCard from "../../Services/components/ServiceCard"

function Reseller()
{
return (
        <div className="flex flex-col h-full w-full gap-10 py-10 px-50">
  <h1 className="text-center text-5xl font-extrabold text-[var(--color-primary)] tracking-wider">
Partner with us / Reseller
      </h1>
      <p className="text-center text-lg font-semibold text-[var(--text-muted)] tracking-wider">
Let’s become partner and work together

      </p>
    <ServiceCard image={ServiceDetail.image} title={ServiceDetail.title} shortIntro={ServiceDetail.shortIntro} description={ServiceDetail.description} phone={ServiceDetail.phone} email={ServiceDetail.email}/>
</div>)
}

export default Reseller