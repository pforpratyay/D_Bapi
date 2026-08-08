import { useMemo, useState } from 'react'

/**
 * Category filter for menu items.
 * categories: [{ id, label }] or legacy string[]
 * items: [{ category, ... }]
 */
export const useMenuFilter = (categories = [], items = [], options = {}) => {
  const { defaultCategory = 'all', limitWhenAll = null } = options

  const normalizedCategories = useMemo(
    () =>
      categories.map((c) =>
        typeof c === 'string' ? { id: c, label: c } : c,
      ),
    [categories],
  )

  const initial =
    normalizedCategories.find((c) => c.id === defaultCategory)?.id ??
    normalizedCategories[0]?.id ??
    'all'

  const [activeCategory, setActiveCategory] = useState(initial)

  const filteredItems = useMemo(() => {
    const list =
      activeCategory === 'all'
        ? items
        : items.filter((item) => item.category === activeCategory)

    if (activeCategory === 'all' && limitWhenAll != null) {
      return list.slice(0, limitWhenAll)
    }
    return list
  }, [items, activeCategory, limitWhenAll])

  return {
    categories: normalizedCategories,
    activeCategory,
    setActiveCategory,
    filteredItems,
  }
}

export default useMenuFilter
