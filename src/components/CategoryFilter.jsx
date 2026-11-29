// selected category is kept in Products page, this only shows the buttons
function CategoryFilter({ categories, selectedCategory, onSelectCategory }) {
  return (
    <div className="category-filter">
      <button
        className={selectedCategory === 'all' ? 'filter-btn active' : 'filter-btn'}
        onClick={() => onSelectCategory('all')}
      >
        All
      </button>

      {categories.map((category) => (
        <button
          key={category}
          className={selectedCategory === category ? 'filter-btn active' : 'filter-btn'}
          onClick={() => onSelectCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}

export default CategoryFilter
