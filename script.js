// 1. GANTI DENGAN WEB APP URL YANG ANDA DAPATKAN DARI GOOGLE APPS SCRIPT
const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbzkDRpqM_PnFhuP3-mKsT2dgn_Y81T41T4uj8hOfIRYQzO3mP082tlkuC7aPcBBzjgRZQ/exec'; 

// 2. Ambil elemen form dan div hasil
const form = document.getElementById('studentForm');
const resultDiv = document.getElementById('result'); 

// 3. Tambahkan event listener untuk menangani saat form disubmit
form.addEventListener('submit', function(e) {
    e.preventDefault(); // Mencegah form dari pengiriman standar

    // TAMPILKAN PESAN LOADING
    resultDiv.textContent = 'Mengirim data...';
    resultDiv.className = 'result loading';

    // Membuat objek FormData dari form
    const formData = new FormData(form);

    // Mengirim data menggunakan Fetch API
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
            // TAMPILKAN PESAN SUKSES
            resultDiv.textContent = '✅ Data berhasil disimpan! Terima kasih.';
            resultDiv.className = 'result success'; 
            form.reset(); // Mengosongkan form
        } else {
            // TAMPILKAN PESAN GAGAL (dari Apps Script)
            resultDiv.textContent = `❌ Gagal menyimpan data: ${data.message || 'Error tidak diketahui'}`;
            resultDiv.className = 'result error'; 
        }
    })
    .catch(error => {
        console.error('Error saat fetch:', error);
        // TAMPILKAN PESAN GAGAL (dari koneksi)
        resultDiv.textContent = '⚠️ Terjadi kesalahan koneksi. Cek konsol browser.';
        resultDiv.className = 'result error';
    })
    .finally(() => {
        // HILANGKAN PESAN SETELAH 5 DETIK
        setTimeout(() => {
            resultDiv.textContent = '';
            resultDiv.className = 'result'; // Kembalikan ke class awal
        }, 5000); 
    });
});