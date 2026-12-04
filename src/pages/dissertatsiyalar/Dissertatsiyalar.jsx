import CategoryPage from "../../components/category/CategoryPage";

function Dissertatsiyalar({
  items,
  searchQuery,
  savedBooks,
  onToggleSaveBook,
  onSelectItem,
}) {
  return (
    <CategoryPage
      title="Dissertatsiyalar"
      subtitle="PhD va DSc ilmiy dissertatsiyalari hamda avtoreferatlar"
      items={items}
      searchQuery={searchQuery}
      badgeColorClass="bg-indigo-50 text-indigo-700 border-indigo-200"
      savedBooks={savedBooks}
      onToggleSaveBook={onToggleSaveBook}
      onSelectItem={onSelectItem}
    />
  );
}

export default Dissertatsiyalar;
