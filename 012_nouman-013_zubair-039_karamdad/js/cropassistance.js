/* Handles crop details, image preview and multimodal AI requests. */
(() => {
  const form = document.getElementById('cropForm');
  if (!form) return;

  const cropInput = document.getElementById('cropType');
  const symptomsInput = document.getElementById('symptoms');
  const imageInput = document.getElementById('fieldImage');
  const locationInput = document.getElementById('location');
  const previewWrap = document.getElementById('imagePreviewWrap');
  const previewImage = document.getElementById('imagePreview');
  const imageName = document.getElementById('imageName');
  const imageSize = document.getElementById('imageSize');
  const guidance = document.getElementById('guidance');
  const submitButton = document.getElementById('submitButton');
  const uploadZone = document.getElementById('uploadZone');
  const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
  let previewUrl = null;

  function formatBytes(bytes) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function clearImage() {
    imageInput.value = '';
    previewWrap.classList.add('hidden');
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  }

  function showImage(file) {
    if (!file) return;
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      alert('Please choose a JPG, PNG or WEBP image.');
      clearImage();
      return;
    }
    if (file.size > MAX_IMAGE_SIZE) {
      alert('Image size must be 5 MB or less.');
      clearImage();
      return;
    }
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = URL.createObjectURL(file);
    previewImage.src = previewUrl;
    imageName.textContent = file.name;
    imageSize.textContent = formatBytes(file.size);
    previewWrap.classList.remove('hidden');
  }

  imageInput.addEventListener('change', () => showImage(imageInput.files[0]));
  document.getElementById('removeImage').addEventListener('click', clearImage);

  ['dragenter', 'dragover'].forEach((eventName) => uploadZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    uploadZone.classList.add('drag-over');
  }));
  ['dragleave', 'drop'].forEach((eventName) => uploadZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    uploadZone.classList.remove('drag-over');
  }));
  uploadZone.addEventListener('drop', (event) => {
    const file = event.dataTransfer.files[0];
    if (!file) return;
    const transfer = new DataTransfer();
    transfer.items.add(file);
    imageInput.files = transfer.files;
    showImage(file);
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const crop = cropInput.value;
    const symptoms = symptomsInput.value.trim();
    const image = imageInput.files[0];

    if (!crop) {
      cropInput.focus();
      return;
    }
    if (!symptoms && !image) {
      guidance.innerHTML = '<div class="error-message">Please describe the crop problem or upload a crop image so AgriAI has something to analyze.</div>';
      return;
    }

    const payload = new FormData();
    payload.append('crop', crop);
    payload.append('question', symptoms);
    payload.append('location', locationInput.value.trim());
    if (image) payload.append('image', image);

    submitButton.disabled = true;
    submitButton.querySelector('span').textContent = 'Analyzing your crop…';
    guidance.innerHTML = '<div class="response-loading"><span class="loading-spinner"></span><div><strong>Analyzing your field details</strong><br><small>This may take a few moments.</small></div></div>';

    try {
      const response = await fetch('/api/ai-assistant', { method: 'POST', body: payload });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'The AI service could not process your request.');

      const heading = document.createElement('h2');
      heading.className = 'report-heading';
      heading.textContent = 'AgriAI analysis';
      const report = document.createElement('div');
      report.className = 'report-text';
      report.textContent = result.answer;
      guidance.replaceChildren(heading, report);
    } catch (error) {
      const message = document.createElement('div');
      message.className = 'error-message';
      message.textContent = error.message.includes('Failed to fetch')
        ? 'Could not reach the backend. Run the project through Vercel or the Vercel local development server, and check your API configuration.'
        : error.message;
      guidance.replaceChildren(message);
    } finally {
      submitButton.disabled = false;
      submitButton.querySelector('span').textContent = 'Analyze my crop';
    }
  });
})();
