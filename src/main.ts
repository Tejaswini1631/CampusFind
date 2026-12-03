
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

// Report Form Functionality

const reportForm =
  document.querySelector<HTMLFormElement>('#reportForm');

if (reportForm) {

  // Create a message area for submission feedback
  const feedbackMessage = document.createElement('p');

  feedbackMessage.id = 'formFeedback';
  feedbackMessage.setAttribute('aria-live', 'polite');

  reportForm.appendChild(feedbackMessage);

  // Handle form submission
  reportForm.addEventListener('submit', (event) => {

    event.preventDefault();

    const formData = new FormData(reportForm);

    const reportType = String(formData.get('reportType')).trim();
    const itemName = String(formData.get('itemName')).trim();
    const itemCategory = String(formData.get('itemCategory')).trim();
    const itemLocation = String(formData.get('itemLocation')).trim();
    const itemDescription = String(formData.get('itemDescription')).trim();
    const contactDetails = String(formData.get('contactDetails')).trim();

    // Validate all fields
    if (
      !reportType ||
      !itemName ||
      !itemCategory ||
      !itemLocation ||
      !itemDescription ||
      !contactDetails
    ) {
      feedbackMessage.textContent = 'Please fill in all fields.';
      return;
    }

    // Display success message
    feedbackMessage.textContent =
      `Your ${reportType.toLowerCase()} item report for "${itemName}" has been submitted successfully!`;

    feedbackMessage.className = 'form-success';

    // Clear the form
    reportForm.reset();

  });

}
