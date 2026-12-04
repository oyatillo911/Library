import { FaRegStar, FaStar } from "react-icons/fa";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

/**
 * Reusable category listing page used by all navbar section pages.
 */
function CategoryPage({
  title,
  subtitle,
  items = [],
  searchQuery = "",
  badgeColorClass = "bg-blue-50 text-blue-700 border-blue-200",
  showBackButton = true,
  showSaveButton = true,
  savedBooks = [],
  onToggleSaveBook,
  onSelectItem,
}) {
  const navigate = useNavigate();

  return (
    <section className="mx-auto w-full max-w-[1200px] px-4 py-8">
      {showBackButton && (
        <button
          type="button"
          onClick={() => navigate("/")}
          className="mb-5 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-[#262A37FF] shadow-sm transition hover:bg-gray-50"
        >
          <FaArrowLeft className="text-xs" />
          <span>Orqaga</span>
        </button>
      )}

      <div className="mb-6 flex flex-col justify-between gap-3 border-b border-gray-200 pb-5 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-bold text-[#262A37FF]">{title}</h1>
          {subtitle && (
            <p className="mt-1 text-[15px] text-gray-600">{subtitle}</p>
          )}
        </div>

        <div className="text-sm font-medium text-gray-500">
          {searchQuery.trim()
            ? `"${searchQuery}" bo'yicha topildi: ${items.length} ta`
            : `Jami: ${items.length} ta`}
        </div>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center text-gray-500">
          Mos keladigan ma&apos;lumot topilmadi.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const isSaved = savedBooks.some((saved) => saved.id === item.id);

            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div>
                  {item.image && (
                    <div className="mb-4 aspect-[5/3] w-full overflow-hidden rounded-xl bg-gray-50">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  )}

                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span
                      className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${badgeColorClass}`}
                    >
                      {item.categoryLabel}
                    </span>

                    <div className="flex items-center gap-2">
                      {item.year && (
                        <span className="text-xs font-medium text-gray-400">
                          {item.year}
                        </span>
                      )}

                      {showSaveButton && onToggleSaveBook && (
                        <button
                          type="button"
                          onClick={() => onToggleSaveBook(item)}
                          title={
                            isSaved
                              ? "Saqlanganlardan olib tashlash"
                              : "Saqlash"
                          }
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white transition hover:scale-110 hover:border-amber-300"
                        >
                          {isSaved ? (
                            <FaStar className="text-sm text-amber-400" />
                          ) : (
                            <FaRegStar className="text-sm text-gray-400 hover:text-amber-400" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                <h2 className="mb-2 text-lg font-bold text-[#262A37FF] line-clamp-2">
                  {item.title}
                </h2>

                {item.subtitle && (
                  <p className="mb-3 text-sm font-medium text-gray-600">
                    {item.subtitle}
                  </p>
                )}

                {item.description && (
                  <p className="text-sm leading-relaxed text-gray-500 line-clamp-3">
                    {item.description}
                  </p>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                <span className="text-xs font-medium text-gray-500">
                  {item.meta}
                </span>

                <button
                  type="button"
                  onClick={() => onSelectItem && onSelectItem(item)}
                  className="flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#12376e] transition-colors hover:text-orange-500"
                >
                  <span>Batafsil</span>
                  <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default CategoryPage;
