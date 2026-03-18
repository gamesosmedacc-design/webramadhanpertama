// Variabel untuk menyimpan tema yang dipilih
let selectedTema = null;

// Fungsi untuk memilih tema
function selectTema(tema) {
    // Hapus class active dari semua gambar
    const bgImages = document.querySelectorAll('.bgucapan');
    bgImages.forEach(img => img.classList.remove('active'));

    // Tambahkan class active ke gambar yang diklik
    const selectedImg = document.querySelector(`[data-tema="${tema}"]`);
    selectedImg.classList.add('active');

    // Simpan tema yang dipilih
    selectedTema = tema;
}

// Event listener untuk gambar background
document.addEventListener('DOMContentLoaded', function() {
    const bgImages = document.querySelectorAll('.bgucapan');
    bgImages.forEach(img => {
        img.addEventListener('click', function() {
            const tema = this.getAttribute('data-tema');
            selectTema(tema);
        });
    });
});

// Fungsi untuk membuat ucapan
function BuatUcapan() {
    const nama = document.getElementById('namacust').value.trim();

    if (!nama) {
        alert('Masukkan nama terlebih dahulu!');
        return;
    }

    if (!selectedTema) {
        alert('Pilih tema background terlebih dahulu!');
        return;
    }

    // Dapatkan path gambar, teks, dan styling berdasarkan tema
    const temaData = {
        tema1: { image: 'assets/eid.jpg', text: 'Selamat Hari Raya Idul Fitri', color: 'white', shadow: 'rgba(0,0,0,0.7)', font: 'Kamali', fontSize: 18 },
        tema2: { image: 'assets/puasa.jpg', text: 'Selamat Menjalankan Ibadah Puasa', color: 'white', shadow: 'rgba(0,0,0,0.8)', font: 'Kamali', fontSize: 16 },
        tema3: { image: 'assets/ramadhan.jpg', text: 'Selamat Datang Bulan Ramadhan', color: '#FFD700', shadow: 'rgba(0,0,0,0.9)', font: 'Kamali', fontSize: 18 },
        tema4: { image: 'assets/eidpuasav2.png', text: 'Selamat Hari Raya Idul Fitri', color: 'white', shadow: 'rgba(0,0,0,0.7)', font: 'Kamali', fontSize: 17 },
        tema5: { image: 'assets/buka.jpg', text: 'Selamat Berbuka Puasa', color: '#FF4500', shadow: 'rgba(0,0,0,0.6)', font: 'Kamali', fontSize: 16 }
    };

    const bgImage = temaData[selectedTema].image;
    const ucapanText = temaData[selectedTema].text;
    const ucapanColor = temaData[selectedTema].color;
    const ucapanShadow = temaData[selectedTema].shadow;
    const ucapanFont = temaData[selectedTema].font;
    const ucapanFontSize = temaData[selectedTema].fontSize;

    // Buat kartu ucapan
    const hasilDiv = document.getElementById('hasilUcpn');
    hasilDiv.innerHTML = `
        <div class="kartu-ucapan ${selectedTema}" style="background-image: url('${bgImage}');">
            <div class="teks-ucapan">
                <p class="ucapan-utama">${ucapanText}</p>
                <p class="nama">${nama}</p>
                <p class="minal">Minal Aidin Wal Faizin</p>
            </div>
        </div>
    `;

    // Tampilkan tombol download setelah kartu dibuat
    const downloadBtn = document.getElementById('downloadBtn');
    if (downloadBtn) {
        downloadBtn.style.display = 'inline-block';
    }
}

// Fungsi untuk mendownload kartu sebagai gambar
async function downloadUcapan() {
    try {
        const nama = document.getElementById('namacust').value.trim();
        if (!nama) {
            alert('Masukkan nama terlebih dahulu!');
            return;
        }

        if (!selectedTema) {
            alert('Pilih tema background terlebih dahulu!');
            return;
        }

        // Karakteristik tema sama seperti pada BuatUcapan()
        const temaData = {
            tema1: { image: 'assets/eid.jpg', text: 'Selamat Hari Raya Idul Fitri', color: 'white', shadow: 'rgba(0,0,0,0.7)', font: 'Kamali', fontSize: 18 },
            tema2: { image: 'assets/puasa.jpg', text: 'Selamat Menjalankan Ibadah Puasa', color: 'white', shadow: 'rgba(0,0,0,0.8)', font: 'Kamali', fontSize: 16 },
            tema3: { image: 'assets/ramadhan.jpg', text: 'Selamat Datang Bulan Ramadhan', color: '#FFD700', shadow: 'rgba(0,0,0,0.9)', font: 'Kamali', fontSize: 18 },
            tema4: { image: 'assets/eidpuasav2.png', text: 'Selamat Hari Raya Idul Fitri', color: 'white', shadow: 'rgba(0,0,0,0.7)', font: 'Kamali', fontSize: 17 },
            tema5: { image: 'assets/buka.jpg', text: 'Selamat Berbuka Puasa', color: '#FF4500', shadow: 'rgba(0,0,0,0.6)', font: 'Kamali', fontSize: 16 }
        };

        const bgImage = temaData[selectedTema].image;
        const ucapanText = temaData[selectedTema].text;
        const ucapanColor = temaData[selectedTema].color;
        const ucapanShadow = temaData[selectedTema].shadow;
        const ucapanFont = temaData[selectedTema].font;
        const ucapanFontSize = temaData[selectedTema].fontSize;

        // Pastikan font sudah dimuat sebelum menggambar ke canvas
        await document.fonts.load(`${ucapanFontSize}px ${ucapanFont}`);
        await document.fonts.load(`28px RM`);

        const canvas = document.createElement('canvas');
        canvas.width = 400;
        canvas.height = 300;
        const ctx = canvas.getContext('2d');

        const img = new Image();
        img.src = bgImage;

        await new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = () => reject(new Error('Gagal memuat background image. Pastikan file image tersedia.'));
        });

        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        // Gambar teks ucapan
        ctx.fillStyle = ucapanColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `${ucapanFontSize}px ${ucapanFont}`;
        ctx.shadowColor = ucapanShadow;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;
        ctx.shadowBlur = 4;

        ctx.fillText(ucapanText, canvas.width / 2, canvas.height * 0.35);

        // Gambar nama custom
        ctx.font = `28px RM`;
        ctx.shadowColor = 'rgba(0,0,0,0.7)';
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;
        ctx.shadowBlur = 4;
        ctx.fillStyle = '#ffffff';
        ctx.fillText(nama, canvas.width / 2, canvas.height * 0.55);

        // Gambar teks tambahan
        ctx.font = '16px RM';
        ctx.fillText('Minal Aidin Wal Faizin', canvas.width / 2, canvas.height * 0.72);

        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/png');
        link.download = `ucapan-${selectedTema}.png`;
        link.click();
    } catch (err) {
        alert('Gagal mendownload: ' + err.message);
        console.error(err);
    }
}

// Kode untuk menyimpan data tracker puasa menggunakan localStorage
document.addEventListener('DOMContentLoaded', function() {
    // Load data dari localStorage
    loadPuasaData();

    // Tambahkan event listener untuk menyimpan data saat ada perubahan
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    const inputs = document.querySelectorAll('input.ket');

    checkboxes.forEach((checkbox, index) => {
        checkbox.addEventListener('change', () => savePuasaData());
    });

    inputs.forEach((input, index) => {
        input.addEventListener('input', () => savePuasaData());
    });
});

function loadPuasaData() {
    const data = JSON.parse(localStorage.getItem('puasaData')) || [];
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    const inputs = document.querySelectorAll('input.ket');

    checkboxes.forEach((checkbox, index) => {
        if (data[index]) {
            checkbox.checked = data[index].checked || false;
        }
    });

    inputs.forEach((input, index) => {
        if (data[index]) {
            input.value = data[index].ket || '';
        }
    });
}

function savePuasaData() {
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    const inputs = document.querySelectorAll('input.ket');
    const data = [];

    checkboxes.forEach((checkbox, index) => {
        const ket = inputs[index] ? inputs[index].value : '';
        data.push({
            checked: checkbox.checked,
            ket: ket
        });
    });

    localStorage.setItem('puasaData', JSON.stringify(data));
}

