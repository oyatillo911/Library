import { useState } from "react";
import { FaStar, FaTrash } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";

const NAV_LINKS = [
  { label: "Adabiyotlar", to: "/adabiyotlar" },
  { label: "Maqolalar", to: "/maqolalar" },
  { label: "Dissertatsiyalar", to: "/dissertatsiyalar" },
  { label: "Monografiyalar", to: "/monografiyalar" },
  { label: "Muassasalar", to: "/muassasalar" },
  { label: "Mualliflar", to: "/mualliflar" },
  { label: "Jurnallar", to: "/jurnallar" },
];

function Navbar({
  onClick,
  searchQuery = "",
  onSearchChange,
  savedBooks = [],
  onToggleSaveBook,
  onSelectBook,
}) {
  const [isSavedOpen, setIsSavedOpen] = useState(false);

  return (
    <>
      <nav>
        <div className="container max-w-[1200px] mx-auto py-10 px-4">
          <div className="nav_top flex items-center justify-between ">
            <Link to="/" className="nav_logo h-10 w-40 block">
              <img
                className="w-full h-full "
                src="/img/Nomsiz dizayn.png"
                alt="Library logo"
              />
            </Link>
            <div className="nav_search  ">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
                placeholder="Search title or author..."
                className=" py-2 px-5 rounded-2xl transition-all duration-500 ease-in-out w-[300px] bg-[#EEF1F3FF] outline-none focus:w-[500px]  "
              />
            </div>
            <div className="contact flex items-center gap-3">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsSavedOpen((prev) => !prev)}
                  title="Saqlangan kitoblar"
                  className="relative flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-full bg-[#EEF1F3] text-[#00154c] shadow-[0_4px_12px_rgba(0,21,76,0.08)] transition-all duration-300 hover:scale-[1.05] hover:bg-[#12376e] hover:text-white"
                >
                  <FaStar
                    className={`text-lg ${
                      savedBooks.length > 0 ? "text-amber-400" : ""
                    }`}
                  />
                  {savedBooks.length > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-orange-500 px-1 text-[11px] font-bold text-white">
                      {savedBooks.length}
                    </span>
                  )}
                </button>

                {isSavedOpen && (
                  <div className="absolute right-0 z-50 mt-3 w-[320px] rounded-2xl border border-gray-200 bg-white p-4 shadow-2xl">
                    <div className="mb-3 flex items-center justify-between border-b border-gray-100 pb-2">
                      <span className="text-sm font-bold text-[#262A37FF]">
                        Saqlangan kitoblar ({savedBooks.length})
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsSavedOpen(false)}
                        className="cursor-pointer text-xs font-medium text-gray-400 hover:text-gray-600"
                      >
                        Yopish
                      </button>
                    </div>

                    {savedBooks.length === 0 ? (
                      <p className="py-4 text-center text-sm text-gray-400">
                        Saqlangan kitoblar yo&apos;q
                      </p>
                    ) : (
                      <ul className="max-h-[260px] space-y-2 overflow-y-auto pr-1">
                        {savedBooks.map((book) => (
                          <li
                            key={book.id}
                            className="flex items-center justify-between gap-2 rounded-xl border border-gray-100 p-2.5 transition hover:bg-gray-50"
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setIsSavedOpen(false);
                                onSelectBook && onSelectBook(book);
                              }}
                              className="min-w-0 flex-1 cursor-pointer text-left"
                            >
                              <p className="truncate text-sm font-semibold text-[#262A37FF] hover:text-orange-500">
                                {book.title}
                              </p>
                              {book.subtitle && (
                                <p className="truncate text-xs text-gray-500">
                                  {book.subtitle}
                                </p>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                if (savedBooks.length === 1) {
                                  setIsSavedOpen(false);
                                }
                                onToggleSaveBook && onToggleSaveBook(book);
                              }}
                              title="O'chirish"
                              className="shrink-0 cursor-pointer rounded-lg p-1.5 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                            >
                              <FaTrash className="text-xs" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={onClick}
                className="group relative h-[40px] w-[120px] cursor-pointer overflow-hidden rounded-[50px]  bg-[#EEF1F3] text-[#00154c] shadow-[0_4px_12px_rgba(0,21,76,0.08)] outline-none transition-all duration-300 hover:scale-[1.03] hover:bg-[#12376e] hover:text-white active:scale-[0.98]"
              >
                <span className="absolute top-1/2 left-0 w-full -translate-y-1/2 text-[12px] font-semibold tracking-[1px] uppercase transition-[top] duration-500 ease-in-out group-hover:-top-full">
                  Contact
                </span>
                <span className="absolute top-[150%] left-0 w-full -translate-y-1/2 text-[12px] font-semibold tracking-[1px] uppercase transition-[top] duration-500 ease-in-out group-hover:top-1/2">
                  Let&apos;s Talk
                </span>
              </button>
            </div>
          </div>
          <div className="nav_bottom w-full max-w-[1150px] mx-auto pt-10 ">
            <ul className="links flex flex-wrap items-center justify-between gap-4">
              {NAV_LINKS.map((item) => (
                <li key={item.to} className="text-[20px] font-normal">
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `transition-colors duration-200 hover:text-orange-500 ${
                        isActive ? "font-semibold text-orange-500" : "text-inherit"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
