// =======================================================
// === 1. DATA GALERI FOTO (UNTUK LIGHTBOX) ===
// =======================================================

// Array yang berisi data 12 foto galeri (URL resolusi besar dan Keterangan/Caption)
// Pastikan nama file gambar ini sesuai dengan yang ada di folder 'images/' Anda.
let slideIndex = 1;
const galleryItems = [
    { src: 'images/galeri-01-besar.jpg', caption: 'Tari Bedhaya Ketawang (Yogyakarta)' },
    { src: 'images/galeri-02-besar.jpg', caption: 'Kerajinan Batik Tulis (Surakarta)' },
    { src: 'images/galeri-03-besar.jpg', caption: 'Pertunjukan Wayang Kulit' },
    { src: 'images/galeri-04-besar.jpg', caption: 'Candi Borobudur (Magelang)' },
    { src: 'images/galeri-05-besar.jpg', caption: 'Seni Reog Ponorogo' },
    { src: 'images/galeri-06-besar.jpg', caption: 'Tari Topeng Cirebon' },
    { src: 'images/galeri-07-besar.jpg', caption: 'Upacara Adat Kasada (Bromo)' },
    { src: 'images/galeri-08-besar.jpg', caption: 'Suasana Alun-Alun Solo' },
    { src: 'images/galeri-09-besar.jpg', caption: 'Seni Karawitan/Gamelan' },
    { src: 'images/galeri-10-besar.jpg', caption: 'Prosesi Grebeg Maulud' },
    { src: 'images/galeri-11-besar.jpg', caption: 'Keris Pusaka Jawa' },
    { src: 'images/galeri-12-besar.jpg', caption: 'Pasar Klewer (Pusat Kain)' }
];


// =======================================================
// === 2. FUNGSI LIGHTBOX (CAROUSEL GALERI) ===
// =======================================================

// Fungsi untuk membuka Lightbox
function openLightbox(n) {
    document.getElementById('myLightbox').style.display = "block";
    showSlides(n);
}

// Fungsi untuk menutup Lightbox
function closeLightbox() {
    document.getElementById('myLightbox').style.display = "none";
}

// Fungsi untuk navigasi slide (Maju/Mundur)
function plusSlides(n) {
    showSlides(slideIndex += n);
}

// Fungsi utama menampilkan gambar
function showSlides(n) {
    if (n > galleryItems.length) { 
        slideIndex = 1; // Kembali ke gambar pertama
    }    
    if (n < 1) { 
        slideIndex = galleryItems.length; // Mundur ke gambar terakhir
    }
    
    // Tampilkan gambar yang dipilih dari array data
    const currentItem = galleryItems[slideIndex - 1];
    document.getElementById('lightboxImage').src = currentItem.src;
    document.getElementById('caption').innerHTML = currentItem.caption;
}


// =======================================================
// === 3. FUNGSI DROPDOWN (DARI INPUT ANDA) ===
// =======================================================

/* Fungsi untuk menampilkan/menyembunyikan dropdown spesifik dan menutup yang lain */
function toggleDropdown(dropdownId) {
    // Tutup semua dropdown yang sedang terbuka, kecuali dropdown yang baru saja diklik
    var dropdowns = document.getElementsByClassName("dropdown-content");
    for (let i = 0; i < dropdowns.length; i++) {
        var openDropdown = dropdowns[i];
        if (openDropdown.classList.contains('show') && openDropdown.id !== dropdownId) {
            openDropdown.classList.remove('show');
        }
    }
    
    // Tampilkan/sembunyikan dropdown yang baru saja diklik
    document.getElementById(dropdownId).classList.toggle("show");
}

// Menutup semua dropdown jika user mengklik di luar tombol dropdown
window.onclick = function(event) {
    // Memastikan klik tidak berasal dari tombol dropdown itu sendiri
    if (!event.target.matches('.dropbtn')) {
        var dropdowns = document.getElementsByClassName("dropdown-content");
        for (let i = 0; i < dropdowns.length; i++) {
            var openDropdown = dropdowns[i];
            // Jika dropdown terbuka, tutup
            if (openDropdown.classList.contains('show')) {
                openDropdown.classList.remove('show');
            }
        }
    }
}