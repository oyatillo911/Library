import { FaFacebookF, FaInstagram, FaTelegramPlane } from "react-icons/fa";
import { MdOutlineAlternateEmail } from "react-icons/md";
import { SlLocationPin } from "react-icons/sl";
import { TbPhoneCall } from "react-icons/tb";
import { Link } from "react-router-dom";

const SECTION_LINKS = [
  { label: "Muassasalar", to: "/muassasalar" },
  { label: "Jurnallar", to: "/jurnallar" },
  { label: "Mualliflar", to: "/mualliflar" },
];

const RESOURCE_LINKS = [
  { label: "Adabiyotlar", to: "/adabiyotlar" },
  { label: "Maqolalar", to: "/maqolalar" },
  { label: "Dissertatsiyalar", to: "/dissertatsiyalar" },
  { label: "Monografiyalar", to: "/monografiyalar" },
];

const FOOTER_LINK_CLASS =
  "relative inline-block w-fit text-white text-[16px] font-normal after:content-[''] after:absolute after:left-0 after:bottom-[-3px] after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full";

function Footer() {
  return (
    <>
      <footer className="bg-[#262A37FF]">
        <div className="container w-[1200px] mx-auto pt-10 flex items-start justify-between ">
          <div className="cards w-[320px] ">
            <h2 className="text-white font-bold text-[28px] pb-6 ">
              Bog'lanish
            </h2>
            <div className="card flex flex-col gap-8 ">
              <div className="infoTel flex items-start gap-2  ">
                <TbPhoneCall className="text-[45px] text-[#A9B5BCFF] " />
                <div className="info flex items-start flex-col text-white ">
                  <span className="text-[13px] font-normal ">Telefon</span>
                  <span className="text-[16px] font-normal ">
                    (+998 71) 123 -45-67
                  </span>
                </div>
              </div>
              <div className="infoTel flex items-start gap-2  ">
                <MdOutlineAlternateEmail className="text-[45px] text-[#A9B5BCFF] " />
                <div className="info flex items-start flex-col text-white ">
                  <span className="text-[13px] font-normal ">Email</span>
                  <span className="text-[16px] font-normal ">
                    library@gmail.com
                  </span>
                </div>
              </div>
              <div className="infoTel flex items-start gap-2  ">
                <SlLocationPin className="text-[50px] text-[#A9B5BCFF] " />
                <div className="info flex items-start flex-col text-white ">
                  <span className="text-[13px] font-normal  ">Manzil</span>
                  <span className="  text-[16px] font-normal w-[70%] leading-[20px] ">
                    Toshkent shahri, 2-Chimboy ko'chasi, 96-uy
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="cards w-[220px]  ">
            <h2 className="text-[28px] pb-6 text-white font-bold " >Bo'limlar</h2>
            <div className="card w-full ">
              <ul className="links flex items-start flex-col gap-3 ">
                {SECTION_LINKS.map((item) => (
                  <li key={item.label} className="w-fit">
                    <Link
                      to={item.to}
                      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                      className={FOOTER_LINK_CLASS}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li className="flex flex-col items-start gap-1">
                  <div className="flex items-center gap-1.5 text-white text-[16px]">
                    <Link
                      to="/"
                      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                      className="text-white text-[16px] font-normal"
                    >
                      Foydalanish shartlari
                    </Link>
                    <span>|</span>
                  </div>
                  <Link
                    to="/"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className={FOOTER_LINK_CLASS}
                  >
                    Maxfiylik siyosati
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="cards w-[220px]  ">
            <h2 className="text-[28px] pb-6 text-white font-bold " >Resurslar</h2>
            <div className="card w-full ">
              <ul className="links flex items-start flex-col gap-3 ">
                {RESOURCE_LINKS.map((item) => (
                  <li key={item.to} className="w-fit">
                    <Link
                      to={item.to}
                      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                      className={FOOTER_LINK_CLASS}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="cards w-[320px] ">
            <div className="footer_logo w-full ">
                <img className=" w-45 h-10 " src="/public/img/Nomsiz dizayn (1).png" alt="" />
            </div>
            <div className="info py-2 ">
                <span className="text-white text-[14px] font-normal leading-[4px] " >Oliy ta'lim muassasalarining yagona elektron kutubxona axborot tizimi

</span>
            </div>
            <div className="partner flex items-center justify-between ">
                <div className="partners_bank w-[154px] h-[90px] bg-white flex items-center justify-center rounded-2xl ">
                    <a target="_blank" className="" href="https://www.worldbank.org/ext/en/home"><img className="w-[120px] h-[65px] " src="https://unilibrary.uz/static/media/world-bank.a5a92951.png" alt="" /></a>
                </div>
                <div className="partners_bank w-[154px] h-[90px] bg-white flex items-center justify-center rounded-2xl ">
                    <a target="_blank" className="" href="https://gov.uz/oz/edu/uz"><img className="w-[120px] h-[65px] " src="https://unilibrary.uz/static/media/ministry.0c457189.png" alt="" /></a>
                </div>
            </div>
   <div className="social flex items-start gap-3 ">
         <a
  href="https://instagram.com"
  target="_blank"
  rel="noreferrer"
  className="group relative mt-4 flex w-11 flex-col items-center justify-center gap-1.5 overflow-hidden rounded-xl bg-[#f7f7f8] py-2.5 text-black transition-all duration-300 ease-[cubic-bezier(0.6,0.4,0,1)] hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888]"
>
  <div className="flex flex-col items-center justify-center gap-1.5 transition-opacity duration-300 ease-[cubic-bezier(0.6,0.4,0,1)] group-hover:opacity-0">
    <FaInstagram className="text-xl text-[#e50087]" />
  </div>

  {/* Hover qilganda pastdan chiqadigan yozuv */}
  <span className="pointer-events-none absolute inset-0 top-full flex h-full w-full items-center justify-center text-[11px] font-medium text-white transition-all duration-300 ease-[cubic-bezier(0.6,0.4,0,1)] group-hover:top-0">
    Follow
  </span>
</a>
            <a
  href="https://facebook.com"
  target="_blank"
  rel="noreferrer"
  className="group relative mt-4 flex w-11 flex-col items-center justify-center gap-1.5 overflow-hidden rounded-xl bg-[#f7f7f8] py-2.5 text-black transition-all duration-300 ease-[cubic-bezier(0.6,0.4,0,1)] hover:bg-[#1877F2]"
>
  <div className="flex flex-col items-center justify-center gap-1.5 transition-opacity duration-300 ease-[cubic-bezier(0.6,0.4,0,1)] group-hover:opacity-0">
    <FaFacebookF className="text-xl text-[#1877F2]" />
  </div>

  {/* Hover qilganda pastdan chiqadigan yozuv */}
  <span className="pointer-events-none absolute inset-0 top-full flex h-full w-full items-center justify-center text-[11px] font-medium text-white transition-all duration-300 ease-[cubic-bezier(0.6,0.4,0,1)] group-hover:top-0">
    Follow
  </span>
</a>
<a
  href="https://t.me"
  target="_blank"
  rel="noreferrer"
  className="group relative mt-4 flex w-11 flex-col items-center justify-center gap-1.5 overflow-hidden rounded-xl bg-[#f7f7f8] py-2.5 text-black transition-all duration-300 ease-[cubic-bezier(0.6,0.4,0,1)] hover:bg-[#229ED9]"
>
  <div className="flex flex-col items-center justify-center gap-1.5 transition-opacity duration-300 ease-[cubic-bezier(0.6,0.4,0,1)] group-hover:opacity-0">
    <FaTelegramPlane className="text-xl text-[#229ED9]" />
  </div>

  {/* Hover qilganda pastdan chiqadigan yozuv */}
  <span className="pointer-events-none absolute inset-0 top-full flex h-full w-full items-center justify-center text-[11px] font-medium text-white transition-all duration-300 ease-[cubic-bezier(0.6,0.4,0,1)] group-hover:top-0">
    Follow
  </span>
</a>
   </div>
   
          </div>
        </div>
        <div className="cc w-[1200px] mx-auto py-5 ">
    <span className="text-white text-[16px]  " >"Library" © 2026. O‘zbekiston Respublikasi Oliy ta'lim, fan va innovatsiyalar vazirligi</span>
   </div>
      </footer>
    </>
  );
}

export default Footer;