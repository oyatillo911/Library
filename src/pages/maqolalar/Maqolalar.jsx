import CategoryPage from "../../components/category/CategoryPage";

function Maqolalar({
  items,
  searchQuery,
  savedBooks,
  onToggleSaveBook,
  onSelectItem,
}) {
  return (
    <CategoryPage
      title="Maqolalar"
      subtitle="Ilmiy va tahliliy maqolalar bazasi"
      items={items}
      searchQuery={searchQuery}
      badgeColorClass="bg-rose-50 text-rose-700 border-rose-200"
      savedBooks={savedBooks}
      onToggleSaveBook={onToggleSaveBook}
      onSelectItem={onSelectItem}
    />
  );
}

export default Maqolalar;
