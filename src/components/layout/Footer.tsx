// import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
// import { FaEnvelope, FaPhone, FaLocationDot } from "react-icons/fa6";
import { Mail, MapPin, Phone } from "lucide-react";
import { FooterData, servicesList } from "../../constants/Navbar";
import { useNavigate } from "react-router-dom";
import { ContactData } from "../../constants/AboutUs";

function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-[var(--bg-footer)] text-gray-400 px-16 md:px-32 pt-14 pb-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Company Info */}
        <div>
          <div className="h-10 mb-6">
            <img
              src="/logo.png"
              alt="Spell SMS"
              className="h-full object-contain"
            />
          </div>

          <p className="text-sm leading-7 text-justify max-w-[300px]">
            SPELL SMS is a leading Bulk SMS service provider in Nepal. Our
            reputation is built on technical expertise, industry experience,
            quality support and service reliability.
          </p>

          <div className="flex gap-4 mt-8">
            <div className="w-11 h-11 rounded-md bg-gray-400/40 flex items-center justify-center hover:bg-[var(--color-primary)] cursor-pointer transition">
              {/* <FaFacebookF className="text-2xl text-[#202020]" /> */}
            </div>

            <div className="w-11 h-11 rounded-md bg-gray-400/40 flex items-center justify-center hover:bg-[var(--color-primary)] cursor-pointer transition">
              {/* <FaInstagram className="text-2xl text-[#202020]" /> */}
            </div>

            <div className="w-11 h-11 rounded-md bg-gray-400/40 flex items-center justify-center hover:bg-[var(--color-primary)] cursor-pointer transition">
              {/* <FaLinkedinIn className="text-2xl text-[#202020]" /> */}
            </div>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-6">Services</h3>

          <ul className="space-y-3">
            {servicesList.map((service) => {
              const isActive = location.pathname.startsWith(service.path);

              return (
                <li
                  key={service.slug}
                  onClick={() => navigate(service.path)}
                  className={`flex items-center gap-3 cursor-pointer transition text-sm ${
                    isActive
                      ? "text-[var(--color-accent)]"
                      : "hover:text-[var(--color-accent)]"
                  }`}
                >
                  <span className="text-[var(--color-accent)] text-lg">▸</span>
                  {service.name}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-6">Support</h3>

          <ul className="space-y-3 text-sm">
            {FooterData.map((item) => {
              const isActive = location.pathname.startsWith(item.path);

              return (
                <li
                  key={item.name}
                  onClick={() => navigate(item.path)}
                  className={`flex items-center gap-3 cursor-pointer transition text-sm ${
                    isActive
                      ? "text-[var(--color-accent)]"
                      : "hover:text-[var(--color-accent)]"
                  }`}
                >
                  <span className="text-[var(--color-accent)] text-lg">▸</span>
                  {item.name}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-6">
            Get in Touch
          </h3>

          <div className="space-y-4 text-sm">
            {ContactData.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="flex gap-3 items-center">
                  <Icon className="text-[var(--color-accent)]" size={20} />
                  <span>{item.info}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 mt-20 pt-8 text-center">
        <p className="text-sm">
          Copyright ©2026 Spell Innovation All Rights Reserved
        </p>
      </div>
    </footer>
  );
}

export default Footer;
