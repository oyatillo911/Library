import CategoryPage from "../../components/category/CategoryPage";

function Jurnallar({
  items,
  searchQuery,
  savedBooks,
  onToggleSaveBook,
  onSelectItem,
}) {
  return (
    <CategoryPage
      title="Jurnallar"
      subtitle="Ilmiy jurnallar va davriy nashrlar"
      items={items}
      searchQuery={searchQuery}
      badgeColorClass="bg-orange-50 text-orange-700 border-orange-200"
      savedBooks={savedBooks}
      onToggleSaveBook={onToggleSaveBook}
      onSelectItem={onSelectItem}
    />
  );
}

export default Jurnallar;
