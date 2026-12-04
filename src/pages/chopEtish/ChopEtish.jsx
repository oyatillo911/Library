import { useState } from "react";
import { FaArrowLeft, FaCheckCircle, FaCloudUploadAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function ChopEtish({ onPublish }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    category: "adabiyotlar",
    title: "",
    subtitle: "",
    year: "2026",
    publisher: "",
    language: "O'zbek tili",
    description: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (isSubmitted) setIsSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.subtitle.trim()) return;

    if (onPublish) {
      onPublish(formData);
    }

    setIsSubmitted(true);
    setFormData({
      category: "adabiyotlar",
      title: "",
      subtitle: "",
      year: "2026",
      publisher: "",
      language: "O'zbek tili",
      description: "",
    });
  };

  return (
    <section className="mx-auto w-full max-w-[1200px] px-4 py-8">
      <button
        type="button"
        onClick={() => navigate("/")}
        className="mb-5 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-[#262A37FF] shadow-sm transition hover:bg-gray-50"
      >
        <FaArrowLeft className="text-xs" />
        <span>Orqaga</span>
      </button>

      <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-xl">
        <div className="mb-6 border-b border-gray-100 pb-5">
          <span className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            Nashr qilish
          </span>
          <h1 className="mt-3 text-3xl font-bold text-[#262A37FF]">
            Kitob yoki maqola chop etish
          </h1>
          <p className="mt-1 text-[15px] text-gray-600">
            Yangi ilmiy maqola, darslik, monografiya yoki dissertatsiyani
            elektron kutubxona bazasiga qo&apos;shing.
          </p>
        </div>

        {isSubmitted && (
          <div className="mb-6 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
            <FaCheckCircle className="shrink-0 text-lg text-emerald-600" />
            <span>
              Ma&apos;lumotingiz muvaffaqiyatli qo&apos;shildi! Tegishli bo&apos;limda
              ko&apos;rishingiz mumkin.
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-[#262A37FF]">
                Resurs turi
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-[#12376e]"
              >
                <option value="adabiyotlar">Adabiyot (Kitob / Darslik)</option>
                <option value="maqolalar">Ilmiy maqola</option>
                <option value="dissertatsiyalar">Dissertatsiya</option>
                <option value="monografiyalar">Monografiya</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-[#262A37FF]">
                Qaysi tilda
              </label>
              <select
                name="language"
                value={formData.language}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-[#12376e]"
              >
                <option value="O'zbek tili">O&apos;zbek tili</option>
                <option value="Ingliz tili">Ingliz tili</option>
                <option value="Rus tili">Rus tili</option>
                <option value="O'zbek / Ingliz tili">
                  O&apos;zbek / Ingliz tili
                </option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-[#262A37FF]">
                Kitob yoki maqola nomi *
              </label>
              <input
                type="text"
                name="title"
                required
                value={formData.title}
                onChange={handleChange}
                placeholder="Masalan: Zamonaviy dasturlash asoslari"
                className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-[#12376e]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-[#262A37FF]">
                Muallif *
              </label>
              <input
                type="text"
                name="subtitle"
                required
                value={formData.subtitle}
                onChange={handleChange}
                placeholder="Masalan: A. Karimov"
                className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-[#12376e]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-[#262A37FF]">
                Nashriyot
              </label>
              <input
                type="text"
                name="publisher"
                value={formData.publisher}
                onChange={handleChange}
                placeholder="Masalan: Fan nashriyoti"
                className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-[#12376e]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-[#262A37FF]">
                Yozilgan / chop etilgan yili
              </label>
              <input
                type="text"
                name="year"
                value={formData.year}
                onChange={handleChange}
                placeholder="2026"
                className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-[#12376e]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[#262A37FF]">
              Qisqacha ma&apos;lumot
            </label>
            <textarea
              name="description"
              rows={4}
              value={formData.description}
              onChange={handleChange}
              placeholder="Asar yoki maqola mazmuni haqida qisqacha yozing..."
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-[#12376e]"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#16A34A] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#15803D]"
            >
              <FaCloudUploadAlt className="text-lg" />
              <span>Chop etish</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default ChopEtish;
