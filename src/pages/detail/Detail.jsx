import { FaArrowLeft, FaBookOpen, FaCrown, FaGlobe, FaBuilding, FaCalendarAlt, FaRegStar, FaStar } from "react-icons/fa";
import { GoFlame } from "react-icons/go";
import { useNavigate, useParams } from "react-router-dom";

function Detail({ getItemById, getItemRanks, savedBooks = [], onToggleSaveBook }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const item = getItemById(id);

  if (!item) {
    return (
      <section className="mx-auto w-full max-w-[1200px] px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-[#262A37FF]">
          Ma&apos;lumot topilmadi
        </h1>
        <p className="mt-2 text-gray-500">
          So&apos;ralgan kitob yoki resurs bazada mavjud emas.
        </p>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#262A37FF] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#12376e]"
        >
          <FaArrowLeft />
          <span>Bosh sahifaga qaytish</span>
        </button>
      </section>
    );
  }

  const { weeklyRank, monthlyRank } = getItemRanks(item.id);
  const isSaved = savedBooks.some((saved) => saved.id === item.id);
  const isSavable =
    !String(item.id).startsWith("ml-") && !String(item.id).startsWith("ms-");

  return (
    <section className="mx-auto w-full max-w-[1200px] px-4 py-10">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-6 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-[#262A37FF] shadow-sm transition hover:bg-gray-50"
      >
        <FaArrowLeft />
        <span>Orqaga</span>
      </button>

      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white p-8 shadow-xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-orange-100 px-3.5 py-1 text-xs font-semibold text-orange-700">
              {item.categoryLabel || "Resurs"}
            </span>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold ${
                weeklyRank
                  ? "border-orange-200 bg-orange-50 text-orange-600"
                  : "border-gray-200 bg-gray-100 text-gray-500"
              }`}
            >
              <GoFlame />
              7 kunlik top:{" "}
              {weeklyRank ? `${weeklyRank}-o'rin` : "Reytingga kirmagan"}
            </span>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold ${
                monthlyRank
                  ? "border-amber-200 bg-amber-50 text-amber-700"
                  : "border-gray-200 bg-gray-100 text-gray-500"
              }`}
            >
              <FaCrown />
              30 kunlik top:{" "}
              {monthlyRank ? `${monthlyRank}-o'rin` : "Reytingga kirmagan"}
            </span>
          </div>

          {onToggleSaveBook && isSavable && (
            <button
              type="button"
              onClick={() => onToggleSaveBook(item)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold shadow-sm transition ${
                isSaved
                  ? "border-amber-300 bg-amber-50 text-amber-700 hover:bg-amber-100"
                  : "border-gray-200 bg-white text-[#262A37FF] hover:bg-gray-50"
              }`}
            >
              {isSaved ? (
                <FaStar className="text-base text-amber-400" />
              ) : (
                <FaRegStar className="text-base text-gray-400" />
              )}
              <span>{isSaved ? "Saqlangan" : "Saqlash"}</span>
            </button>
          )}
        </div>

        <div className="flex flex-col gap-6 md:flex-row md:items-start">
          {item.image && (
            <div className="w-full shrink-0 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 md:w-[360px]">
              <img
                src={item.image}
                alt={item.title}
                className="aspect-[5/3] h-auto w-full object-contain"
              />
            </div>
          )}

          <div className="min-w-0 flex-1">
            <h1 className="text-3xl font-bold text-[#262A37FF]">
              {item.title}
            </h1>

            {item.subtitle && (
              <p className="mt-2 text-lg font-medium text-gray-600">
                Muallif / Manba:{" "}
                <span className="text-[#262A37FF]">{item.subtitle}</span>
              </p>
            )}

            <div className="mt-5 rounded-2xl border border-gray-100 bg-gray-50 p-5">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#262A37FF]">
                <FaBookOpen className="text-orange-500" />
                <span>Kitob haqida ma&apos;lumot</span>
              </div>
              <p className="text-[15px] leading-relaxed text-gray-700">
                {item.description ||
                  "Ushbu resurs bo'yicha batafsil tavsif tez orada qo'shiladi."}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-gray-200 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
              <FaCalendarAlt className="text-orange-500" />
              <span>Qachon yozilgani</span>
            </div>
            <p className="mt-2 text-base font-bold text-[#262A37FF]">
              {item.writtenYear || item.year || "Ma'lumot yo'q"}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
              <FaBuilding className="text-blue-600" />
              <span>Kim nashr qilgani</span>
            </div>
            <p className="mt-2 text-base font-bold text-[#262A37FF]">
              {item.publisher || "O'zbekiston Milliy kutubxonasi"}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
              <FaGlobe className="text-emerald-600" />
              <span>Qaysi tildaligi</span>
            </div>
            <p className="mt-2 text-base font-bold text-[#262A37FF]">
              {item.language || "O'zbek tili"}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
              <FaCrown className="text-amber-500" />
              <span>Reytingdagi o&apos;rni (Top 20)</span>
            </div>
            <div className="mt-2 space-y-1 text-sm font-bold text-[#262A37FF]">
              <p>
                7 kunlik:{" "}
                <span className={weeklyRank ? "text-orange-600" : "text-gray-500"}>
                  {weeklyRank ? `${weeklyRank}-o'rin` : "Reytingga kirmagan"}
                </span>
              </p>
              <p>
                30 kunlik:{" "}
                <span className={monthlyRank ? "text-amber-600" : "text-gray-500"}>
                  {monthlyRank ? `${monthlyRank}-o'rin` : "Reytingga kirmagan"}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Detail;
