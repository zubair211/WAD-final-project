/* Crop dataset and interactive crop-library features. */
const cropData = [
  {
    id: 1,
    name: 'Wheat',
    category: 'Food',
    days: 120,
    problem: 'Yellow rust and low soil moisture',
    description:
      'Monitor leaves for rust, use suitable resistant varieties and irrigate at critical growth stages.',
    image: 'assets/images/img1.webp'
  },
  {
    id: 2,
    name: 'Rice',
    category: 'Food',
    days: 150,
    problem: 'Leaf blast and water stress',
    description:
      'Use healthy seed, maintain suitable field water and remove heavily infected plant material.',
    image: 'assets/images/pic1.avif'
  },
  {
    id: 3,
    name: 'Maize',
    category: 'Food',
    days: 100,
    problem: 'Fall armyworm and nutrient deficiency',
    description:
      'Inspect the whorl regularly and maintain balanced soil nutrients.',
    image: 'assets/images/pic2.jfif.jpeg'
  },
  {
    id: 4,
    name: 'Cotton',
    category: 'Cash',
    days: 160,
    problem: 'Whitefly and cotton leaf curl',
    description:
      'Scout fields frequently and follow locally recommended integrated pest management.',
    image: 'assets/images/img2.JPG.jpeg'
  },
  {
    id: 5,
    name: 'Sugarcane',
    category: 'Cash',
    days: 300,
    problem: 'Red rot and poor crop growth',
    description:
      'Plant healthy setts, avoid waterlogging and remove diseased clumps.',
    image: 'assets/images/farm.jfif.jpeg'
  },
  {
    id: 6,
    name: 'Aloe Vera',
    category: 'Medicinal',
    days: 240,
    problem: 'Root rot from excess water',
    description: 'Use well-drained soil and avoid overwatering.',
    image: 'assets/images/farm.png'
  }
];

const cropGrid = document.getElementById('cropGrid');
const cropSearch = document.getElementById('cropSearch');
const cropSort = document.getElementById('cropSort');
const cropSummary = document.getElementById('cropSummary');
const categoryFilters = document.getElementById('categoryFilters');

let activeCategory = 'All';
let shortlistedCropIds = [];

function updateSummary() {
  const selectedCrops = cropData.filter((crop) =>
    shortlistedCropIds.includes(crop.id)
  );

  const selectedCount = selectedCrops.reduce(
    (total, crop) => total + 1,
    0
  );
  const combinedGrowingDays = selectedCrops.reduce(
    (total, crop) => total + crop.days,
    0
  );

  cropSummary.textContent =
    `Shortlist: ${selectedCount} crop${selectedCount === 1 ? '' : 's'} ` +
    `selected. Combined growing-period total: ${combinedGrowingDays} days.`;
}

function loadVisibleCropImages() {
  cropGrid.querySelectorAll('img[data-src]').forEach((image) => {
    const position = image.getBoundingClientRect();
    const isNearViewport =
      position.top < window.innerHeight + 120 && position.bottom > -120;

    if (isNearViewport) {
      image.src = image.dataset.src;
      image.removeAttribute('data-src');
    }
  });
}

function createCropCard(crop) {
  const card = document.createElement('article');
  card.className = 'crop-card';
  card.dataset.cropId = crop.id;

  const image = document.createElement('img');
  image.dataset.src = crop.image;
  image.alt = `${crop.name} crop`;

  const content = document.createElement('div');
  content.className = 'crop-card-content';

  const title = document.createElement('h3');
  title.textContent = crop.name;

  const description = document.createElement('p');
  description.textContent = crop.description;

  const metadata = document.createElement('div');
  metadata.className = 'card-meta';
  metadata.textContent =
    `${crop.category} crop • Approx. ${crop.days} days • ${crop.problem}`;

  const actions = document.createElement('div');
  actions.className = 'card-actions';

  const detailsButton = document.createElement('button');
  detailsButton.className = 'action-btn';
  detailsButton.dataset.action = 'details';
  detailsButton.type = 'button';
  detailsButton.textContent = 'View details';

  const shortlistButton = document.createElement('button');
  shortlistButton.className = 'action-btn secondary-btn';
  shortlistButton.dataset.action = 'shortlist';
  shortlistButton.type = 'button';
  shortlistButton.textContent = shortlistedCropIds.includes(crop.id)
    ? 'Remove shortlist'
    : 'Add to shortlist';

  actions.append(detailsButton, shortlistButton);
  content.append(title, description, metadata, actions);
  card.append(image, content);

  return card;
}

function renderCrops() {
  const searchTerm = cropSearch.value.trim().toLowerCase();

  const filteredCrops = cropData.filter((crop) => {
    const matchesCategory =
      activeCategory === 'All' || crop.category === activeCategory;
    const searchableText =
      `${crop.name} ${crop.problem} ${crop.description}`.toLowerCase();
    const matchesSearch = searchableText.includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  const [sortKey, sortDirection] = cropSort.value.split('-');

  filteredCrops.sort((firstCrop, secondCrop) => {
    const comparison = sortKey === 'name'
      ? firstCrop.name.localeCompare(secondCrop.name)
      : firstCrop.days - secondCrop.days;

    return sortDirection === 'desc' ? -comparison : comparison;
  });

  cropGrid.replaceChildren();

  if (filteredCrops.length === 0) {
    const emptyMessage = document.createElement('p');
    emptyMessage.className = 'empty-state';
    emptyMessage.textContent =
      'No crop guides match your search. Try another keyword or category.';
    cropGrid.appendChild(emptyMessage);
  } else {
    filteredCrops.forEach((crop) => {
      cropGrid.appendChild(createCropCard(crop));
    });
  }

  updateSummary();
  loadVisibleCropImages();
}

cropSearch.addEventListener('input', renderCrops);
cropSort.addEventListener('change', renderCrops);

categoryFilters.addEventListener('click', (event) => {
  const clickedButton = event.target.closest('button[data-category]');

  if (!clickedButton) return;

  activeCategory = clickedButton.dataset.category;

  document.querySelectorAll('.filter-btn').forEach((button) => {
    button.classList.toggle('active', button === clickedButton);
  });

  renderCrops();
});

// Event delegation: one parent listener handles all dynamically-created cards.
cropGrid.addEventListener('click', (event) => {
  const clickedButton = event.target.closest('button[data-action]');

  if (!clickedButton) return;

  const card = clickedButton.closest('[data-crop-id]');
  if (!card) return;

  const selectedCrop = cropData.find(
    (crop) => crop.id === Number(card.dataset.cropId)
  );

  if (!selectedCrop) return;

  if (clickedButton.dataset.action === 'shortlist') {
    if (shortlistedCropIds.includes(selectedCrop.id)) {
      shortlistedCropIds = shortlistedCropIds.filter(
        (id) => id !== selectedCrop.id
      );
    } else {
      shortlistedCropIds.push(selectedCrop.id);
    }

    renderCrops();
    return;
  }

  if (clickedButton.dataset.action === 'details') {
    alert(
      `${selectedCrop.name}\n` +
      `Category: ${selectedCrop.category}\n` +
      `Growing period: ${selectedCrop.days} days\n` +
      `Common concern: ${selectedCrop.problem}\n\n` +
      selectedCrop.description
    );
  }
});

window.addEventListener('scroll', loadVisibleCropImages, { passive: true });
window.addEventListener('resize', loadVisibleCropImages);
renderCrops();
