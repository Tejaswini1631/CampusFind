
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


/* PR 08: Local Storage and Report Management */

interface ItemReport {
  id: number;
  reportType: string;
  itemName: string;
  itemCategory: string;
  itemLocation: string;
  itemDescription: string;
  contactDetails: string;
}

// Retrieve saved reports from localStorage
function getSavedReports(): ItemReport[] {
  const savedReports = localStorage.getItem('campusFindReports');

  return savedReports ? JSON.parse(savedReports) as ItemReport[] : [];
}

// Save reports in localStorage
function saveReports(reports: ItemReport[]): void {
  localStorage.setItem('campusFindReports', JSON.stringify(reports));
}

// Display saved reports
function displaySavedReports(): void {
  const itemsContainer =
    document.querySelector<HTMLDivElement>('.items-container');

  if (!itemsContainer) return;

  // Remove previously displayed saved reports
  itemsContainer
    .querySelectorAll('.saved-item-card')
    .forEach((card) => card.remove());

  const reports = getSavedReports();

  reports.forEach((report) => {
    const card = document.createElement('article');
    card.className = 'item-card saved-item-card';
    card.dataset.category = report.itemCategory;

    const details = document.createElement('div');
    details.className = 'item-details';

    const status = document.createElement('span');
    status.className =
      `status ${report.reportType.toLowerCase()}`;
    status.textContent = report.reportType;

    const heading = document.createElement('h3');
    heading.textContent = report.itemName;

    const category = document.createElement('p');
    category.textContent = `Category: ${report.itemCategory}`;

    const location = document.createElement('p');
    location.textContent = `Location: ${report.itemLocation}`;

    const description = document.createElement('p');
    description.textContent = report.itemDescription;

    const contact = document.createElement('p');
    contact.textContent = `Contact: ${report.contactDetails}`;

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'delete-report-btn';
    deleteButton.textContent = 'Delete Report';

    deleteButton.addEventListener('click', () => {
      deleteReport(report.id);
    });

    details.append(
      status,
      heading,
      category,
      location,
      description,
      contact,
      deleteButton
    );

    card.appendChild(details);
    itemsContainer.appendChild(card);
  });
}

// Delete a report
function deleteReport(id: number): void {
  const updatedReports = getSavedReports().filter(
    (report) => report.id !== id
  );

  saveReports(updatedReports);
  displaySavedReports();
}

// Handle report form submission
const reportForm =
  document.querySelector<HTMLFormElement>('#reportForm');

if (reportForm) {
  const feedbackMessage = document.createElement('p');

  feedbackMessage.id = 'formFeedback';
  feedbackMessage.setAttribute('aria-live', 'polite');

  reportForm.appendChild(feedbackMessage);

  reportForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(reportForm);

    const reportType = String(formData.get('reportType') ?? '').trim();
    const itemName = String(formData.get('itemName') ?? '').trim();
    const itemCategory = String(formData.get('itemCategory') ?? '').trim();
    const itemLocation = String(formData.get('itemLocation') ?? '').trim();
    const itemDescription = String(formData.get('itemDescription') ?? '').trim();
    const contactDetails = String(formData.get('contactDetails') ?? '').trim();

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

    const newReport: ItemReport = {
      id: Date.now(),
      reportType,
      itemName,
      itemCategory,
      itemLocation,
      itemDescription,
      contactDetails
    };

    const reports = getSavedReports();

    reports.push(newReport);

    saveReports(reports);

    feedbackMessage.className = 'form-success';
    feedbackMessage.textContent =
      `Your report for "${itemName}" has been saved successfully!`;

    reportForm.reset();

    displaySavedReports();
  });
}

// Load saved reports when the page opens
displaySavedReports();
