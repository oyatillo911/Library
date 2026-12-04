import CategoryPage from "../../components/category/CategoryPage";

function Adabiyotlar({
  items,
  searchQuery,
  savedBooks,
  onToggleSaveBook,
  onSelectItem,
}) {
  return (
    <CategoryPage
      title="Adabiyotlar"
      subtitle="Darsliklar, o'quv qo'llanmalar va badiiy adabiyotlar to'plami"
      items={items}
      searchQuery={searchQuery}
      badgeColorClass="bg-amber-50 text-amber-700 border-amber-200"
      savedBooks={savedBooks}
      onToggleSaveBook={onToggleSaveBook}
      onSelectItem={onSelectItem}
    />
  );
}

export default Adabiyotlar;
