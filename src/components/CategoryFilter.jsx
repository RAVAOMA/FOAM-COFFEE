function CategoryFilter({ categories, selectedCategoryId, onSelectCategory }) {
  const filterOptions = [{ id: 'all', label: 'All' }, ...categories]

  return (
    <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
      {filterOptions.map((option) => {
        const isSelected = option.id === selectedCategoryId

        return (
          <button
            key={option.id}
            type="button"
            className={`btn ${isSelected ? 'btn-dark' : 'btn-outline-dark'}`}
            aria-pressed={isSelected}
            onClick={() => onSelectCategory(option.id)}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export default CategoryFilter
