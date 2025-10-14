// --- PREVIEW GAMBAR ---
const inputGambar = document.getElementById('gambar');
const previewGambar = document.getElementById('preview-gambar');

inputGambar.addEventListener('change', function () {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();

    reader.addEventListener('load', function () {
      previewGambar.setAttribute('src', this.result);
      previewGambar.style.display = 'block';
    });

    reader.readAsDataURL(file);
  } else {
    previewGambar.style.display = 'none';
  }
});

// --- PREVIEW VIDEO ---
const inputVideo = document.getElementById('video');
const previewVideo = document.getElementById('preview-video');
const sourceVideo = previewVideo.querySelector('source');

inputVideo.addEventListener('change', function () {
  const file = this.files[0];
  if (file) {
    const url = URL.createObjectURL(file);
    sourceVideo.src = url;
    previewVideo.load();
    previewVideo.style.display = 'block';
  } else {
    previewVideo.style.display = 'none';
  }
});

// --- FORM SUBMISSION KE GOOGLE APPS SCRIPT ---
const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbzkDRpqM_PnFhuP3-mKsT2dgn_Y81T41T4uj8hOfIRYQzO3mP082tlkuC7aPcBBzjgRZQ/exec';

const form = document.getElementById('studentForm');
const resultDiv = document.getElementById('result');

form.addEventListener('submit', function (e) {
  e.preventDefault(); // Mencegah submit default

  // TAMPILKAN PESAN LOADING
  resultDiv.textContent = 'Mengirim data...';
  resultDiv.className = 'result loading';

  const formData = new FormData(form);

  fetch(WEB_APP_URL, {
    method: 'POST',
    body: formData
  })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    })
    .then(data => {
      if (data.result === 'success') {
        resultDiv.textContent = '✅ Data berhasil disimpan! Terima kasih.';
        resultDiv.className = 'result success';
        form.reset();

        // Sembunyikan preview setelah reset
        previewGambar.style.display = 'none';
        previewVideo.style.display = 'none';
        sourceVideo.src = '#';
      } else {
        resultDiv.textContent = `❌ Gagal menyimpan data: ${data.message || 'Error tidak diketahui'}`;
        resultDiv.className = 'result error';
      }
    })
    .catch(error => {
      console.error('Error saat fetch:', error);
      resultDiv.textContent = '⚠️ Terjadi kesalahan koneksi. Cek konsol browser.';
      resultDiv.className = 'result error';
    })
    .finally(() => {
      setTimeout(() => {
        resultDiv.textContent = '';
        resultDiv.className = 'result';
      }, 5000);
    });
});
