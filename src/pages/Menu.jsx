import { useState } from 'react'
import SectionHeading from '../components/SectionHeading.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'
import MenuItemCard from '../components/MenuItemCard.jsx'
import { menuCategories } from '../data/menuCategories.js'
import { menuItems } from '../data/menuItems.js'

function Menu() {
  const [selectedCategoryId, setSelectedCategoryId] = useState('all')

  const visibleItems =
    selectedCategoryId === 'all'
      ? menuItems
      : menuItems.filter((item) => item.categoryId === selectedCategoryId)

  return (
    <section className="container py-5">
      <SectionHeading
        title="Our menu"
        subtitle="Coffee, treats and hearty meals made fresh at every branch."
      />

      <CategoryFilter
        categories={menuCategories}
        selectedCategoryId={selectedCategoryId}
        onSelectCategory={setSelectedCategoryId}
      />

      <p className="text-center text-body-secondary small mb-4">
        Showing {visibleItems.length} {visibleItems.length === 1 ? 'item' : 'items'}
      </p>

      <div className="row g-4">
        {visibleItems.map((item) => (
          <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={item.id}>
            <MenuItemCard item={item} />
          </div>
        ))}
      </div>
    </section>
  )
}

export default Menu
