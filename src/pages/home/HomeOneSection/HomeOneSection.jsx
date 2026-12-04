import { FaArrowRight } from "react-icons/fa6";
import { Link } from "react-router-dom";

function HomeOneSection() {
  const banners = [
    {
      title: "O'qing!",
      linkText: "Kitoblar ro'yxati",
      to: "/adabiyotlar",
      bgClass: "bg-[#FFF8E7] hover:bg-[#FEF0CD] border-[#FDE29F]",
      titleColor: "text-[#B47800]",
      linkColor: "text-[#D99100]",
    },
    {
      title: "O'rganing!",
      linkText: "Maqolalar ro'yxati",
      to: "/maqolalar",
      bgClass: "bg-[#FFECEC] hover:bg-[#FFDADA] border-[#FFC2C2]",
      titleColor: "text-[#B91C1C]",
      linkColor: "text-[#DC2626]",
    },
    {
      title: "Chop eting!",
      linkText: "Kitob yoki maqola nashr eting",
      to: "/chop-etish",
      bgClass: "bg-[#E8F8F0] hover:bg-[#D4F3E3] border-[#B4E8CD]",
      titleColor: "text-[#15803D]",
      linkColor: "text-[#16A34A]",
    },
  ];

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-8">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {banners.map((item, index) => (
          <Link
            key={index}
            to={item.to}
            className={`group flex flex-col justify-between rounded-2xl border p-12 transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${item.bgClass}`}
          >
            <h4 className={`mb-4 text-2xl font-bold ${item.titleColor}`}>
              {item.title}
            </h4>

            <div
              className={`flex items-center gap-2 text-[15px] font-medium ${item.linkColor}`}
            >
              <span>{item.linkText}</span>
              <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1.5" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default HomeOneSection;
