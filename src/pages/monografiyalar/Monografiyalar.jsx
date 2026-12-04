import CategoryPage from "../../components/category/CategoryPage";

function Monografiyalar({
  items,
  searchQuery,
  savedBooks,
  onToggleSaveBook,
  onSelectItem,
}) {
  return (
    <CategoryPage
      title="Monografiyalar"
      subtitle="Ilmiy tadqiqotlar asosida chop etilgan monografiyalar"
      items={items}
      searchQuery={searchQuery}
      badgeColorClass="bg-emerald-50 text-emerald-700 border-emerald-200"
      savedBooks={savedBooks}
      onToggleSaveBook={onToggleSaveBook}
      onSelectItem={onSelectItem}
    />
  );
}

export default Monografiyalar;
