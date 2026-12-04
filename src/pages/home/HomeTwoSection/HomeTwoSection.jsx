import { FaRegStar, FaStar } from "react-icons/fa";
import { GoFlame } from "react-icons/go";
import { LuCrown } from "react-icons/lu";

const LETTERS = ["B", "a", "t", "a", "f", "s", "i", "l"];
const DELAYS = [
  "duration-200",
  "duration-300",
  "duration-[400ms]",
  "duration-500",
  "duration-[600ms]",
  "duration-[700ms]",
  "duration-[800ms]",
  "duration-[900ms]",
];

function TopBooksCard({
  title,
  icon,
  books = [],
  buttonColorClass,
  keyPrefix,
  savedBooks = [],
  onToggleSaveBook,
  onSelectBook,
}) {
  return (
    <div className="cards w-full md:w-[48%]">
      <span className="flex items-center gap-1.5">
        {icon}
        <span className="text-xl font-medium">{title}</span>
      </span>

      <div className="card mt-3 w-full overflow-hidden rounded-xl bg-white shadow-2xl">
        <div className="rank border-b border-gray-100 bg-white px-2 py-3">
          <div className="flex items-center pl-2">
            <span className="w-[28px] shrink-0" />
            <span className="w-[40px] shrink-0 pl-3 text-[16px] font-normal text-gray-500">
              #
            </span>
            <span className="min-w-0 flex-1 pl-4 text-[16px] font-normal text-gray-500">
              Kitob nomi
            </span>
          </div>
        </div>

        <div className="no-scrollbar h-[260px] space-y-2 overflow-y-auto px-2 py-2">
          {books.length === 0 ? (
            <div className="flex h-full items-center justify-center text-sm text-gray-400">
              Ma&apos;lumot topilmadi
            </div>
          ) : (
            books.map((book, rowIndex) => {
              const isSaved = savedBooks.some((item) => item.id === book.id);

              return (
                <div
                  key={`${keyPrefix}-${book.id}`}
                  className="group/row flex items-center rounded-xl border border-gray-200 py-2 pl-2 transition-all duration-500 ease-in-out hover:border-[#262A37FF] hover:bg-[#262A37FF] hover:text-white"
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onToggleSaveBook) {
                        onToggleSaveBook(book);
                      }
                    }}
                    title={isSaved ? "Saqlanganlardan olib tashlash" : "Saqlash"}
                    className="icon relative z-10 flex h-[28px] w-[28px] shrink-0 cursor-pointer items-center justify-center rounded-full border-none bg-transparent p-0 transition-transform hover:scale-110"
                  >
                    {isSaved ? (
                      <FaStar className="text-xl text-amber-400" />
                    ) : (
                      <FaRegStar className="text-xl text-gray-300 transition-colors group-hover/row:text-white" />
                    )}
                  </button>

                  <div className="number w-[40px] shrink-0 pl-3">
                    <span className="text-[18px] font-normal">
                      {rowIndex + 1}
                    </span>
                  </div>

                  <div className="name min-w-0 flex-1 pl-4 pr-2">
                    <span className="block truncate text-[18px] font-normal group-hover/row:font-medium">
                      {book.title}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectBook && onSelectBook(book)}
                    className={`group/btn relative ml-auto mr-2 flex h-[34px] w-fit shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-[2rem] border-none px-4 text-sm font-bold text-white opacity-0 transition-all duration-300 group-hover/row:opacity-100 ${buttonColorClass}`}
                  >
                    <span className="flex">
                      {LETTERS.map((char, index) => (
                        <span
                          key={`${keyPrefix}-top-${book.id}-${index}`}
                          className={`inline-block transition-transform ease-out group-hover/btn:translate-y-[150%] ${DELAYS[index]}`}
                        >
                          {char}
                        </span>
                      ))}
                    </span>

                    <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                      {LETTERS.map((char, index) => (
                        <span
                          key={`${keyPrefix}-bottom-${book.id}-${index}`}
                          className={`inline-block -translate-y-[150%] transition-transform ease-out group-hover/btn:translate-y-0 ${DELAYS[index]}`}
                        >
                          {char}
                        </span>
                      ))}
                    </span>
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

function HomeTwoSection({
  weeklyTopBooks = [],
  monthlyTopBooks = [],
  savedBooks = [],
  onToggleSaveBook,
  onSelectBook,
}) {
  return (
    <div className="container mx-auto w-full max-w-[1150px] pb-10 ">
      <div className="box flex flex-col items-start justify-between gap-6 py-5 md:flex-row">
        <TopBooksCard
          title="7 kunlik top"
          icon={<GoFlame className="text-2xl text-orange-500" />}
          books={weeklyTopBooks}
          buttonColorClass="bg-orange-500 hover:bg-orange-600"
          keyPrefix="weekly"
          savedBooks={savedBooks}
          onToggleSaveBook={onToggleSaveBook}
          onSelectBook={onSelectBook}
        />

        <TopBooksCard
          title="30 kunlik top"
          icon={<LuCrown className="text-2xl text-amber-500" />}
          books={monthlyTopBooks}
          buttonColorClass="bg-amber-500 hover:bg-amber-600"
          keyPrefix="monthly"
          savedBooks={savedBooks}
          onToggleSaveBook={onToggleSaveBook}
          onSelectBook={onSelectBook}
        />
      </div>
    </div>
  );
}

export default HomeTwoSection;