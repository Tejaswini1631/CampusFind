
import './style.css';

const searchInput =
  document.querySelector<HTMLInputElement>('#searchInput');

const categoryFilter =
  document.querySelector<HTMLSelectElement>('#categoryFilter');

const itemCards =
  document.querySelectorAll<HTMLElement>('.item-card');

function filterItems(): void {
  const searchText = searchInput?.value.toLowerCase().trim() ?? '';
  const selectedCategory = categoryFilter?.value ?? 'all';

  itemCards.forEach((card) => {
    const itemName =
      card.querySelector('h3')?.textContent?.toLowerCase() ?? '';

    const itemCategory = card.dataset.category ?? '';

    const matchesSearch = itemName.includes(searchText);

    const matchesCategory =
      selectedCategory === 'all' ||
      itemCategory === selectedCategory;

    if (matchesSearch && matchesCategory) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });
}

searchInput?.addEventListener('input', filterItems);
categoryFilter?.addEventListener('change', filterItems);
