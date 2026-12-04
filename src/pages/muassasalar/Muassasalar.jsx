import CategoryPage from "../../components/category/CategoryPage";

function Muassasalar({
  items,
  searchQuery,
  savedBooks,
  onToggleSaveBook,
  onSelectItem,
}) {
  return (
    <CategoryPage
      title="Muassasalar"
      subtitle="Oliy ta'lim muassasalari va ilmiy-tadqiqot markazlari"
      items={items}
      searchQuery={searchQuery}
      badgeColorClass="bg-sky-50 text-sky-700 border-sky-200"
      savedBooks={savedBooks}
      onToggleSaveBook={onToggleSaveBook}
      onSelectItem={onSelectItem}
    />
  );
}

export default Muassasalar;
