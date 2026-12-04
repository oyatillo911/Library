

import CategoryPage from "../../components/category/CategoryPage";
import HomeOneSection from "./HomeOneSection/HomeOneSection";
import HomeTwoSection from "./HomeTwoSection/HomeTwoSection";

export default function Home({
  weeklyTopBooks,
  monthlyTopBooks,
  searchQuery = "",
  searchResults = [],
  savedBooks = [],
  onToggleSaveBook,
  onSelectBook,
}) {
  const hasSearch = searchQuery.trim().length > 0;

  return (
    <>
      {hasSearch && (
        <CategoryPage
          title="Qidiruv natijalari"
          subtitle="Barcha bo'limlar bo'yicha topilgan ma'lumotlar"
          items={searchResults}
          searchQuery={searchQuery}
          showBackButton={false}
          onSelectItem={onSelectBook}
        />
      )}
      <HomeOneSection />
      <HomeTwoSection
        weeklyTopBooks={weeklyTopBooks}
        monthlyTopBooks={monthlyTopBooks}
        savedBooks={savedBooks}
        onToggleSaveBook={onToggleSaveBook}
        onSelectBook={onSelectBook}
      />
    </>
  );
}