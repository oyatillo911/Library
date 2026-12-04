import CategoryPage from "../../components/category/CategoryPage";

function Mualliflar({ items, searchQuery, onSelectItem }) {
  return (
    <CategoryPage
      title="Mualliflar"
      subtitle="Olimlar, yozuvchilar va tadqiqotchilar ro'yxati"
      items={items}
      searchQuery={searchQuery}
      badgeColorClass="bg-purple-50 text-purple-700 border-purple-200"
      onSelectItem={onSelectItem}
    />
  );
}

export default Mualliflar;
