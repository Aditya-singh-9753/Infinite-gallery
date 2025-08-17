  const gallery = document.getElementById('gallery');
  const loader = document.getElementById('loader');
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modal-img');
  const cutIcon = document.getElementById('cutIcon');

  let page = 1;
  const perPage =15;
  const API_KEY = 'Asx6vJ0Bcgu3DqICWL0qYIxYS5jfVt2gDaqHzj8o7R5t5Oh8N12nUjsf';
  const query = 'nature';

  async function fetchImages() {
    const res = await fetch(`https://api.pexels.com/v1/search?query=${query}&per_page=${perPage}&page=${page}`, {
      headers: { Authorization: API_KEY }
    });
    const data = await res.json();
    return data.photos;
  }

  function displayImages(images) {
    images.forEach(img => {
      const imageEl = document.createElement('img');
      imageEl.src = img.src.medium;
      imageEl.alt = img.alt;
      imageEl.loading = 'lazy';


      imageEl.onclick = () => {
        modal.style.display = 'flex';
        modalImg.src = img.src.large2x;
        modalImg.alt = img.alt;
      };

      gallery.appendChild(imageEl);
    });
  }

  async function loadMoreImages() {
    loader.style.display = 'block';
    const images = await fetchImages();
    displayImages(images);
    loader.style.display = 'none';
    page++;
  }

  loadMoreImages();


  window.addEventListener('scroll', () => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 500) {
      loadMoreImages();
    }
  });

  cutIcon.onclick = () => { modal.style.display = 'none'; };

  modal.onclick = (e) => { if (e.target === modal) modal.style.display = 'none'; };