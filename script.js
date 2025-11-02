const beritaData = {
  nasional: [
    {judul: "Presiden Resmikan Jalan Tol Baru", isi: "Presiden meresmikan jalan tol sepanjang 100 km yang menghubungkan dua provinsi utama di Pulau Jawa. Proyek ini diharapkan dapat mempercepat arus logistik nasional dan meningkatkan efisiensi transportasi antarwilayah. Dalam sambutannya, Presiden menekankan pentingnya pemerataan pembangunan infrastruktur hingga ke pelosok daerah. Proyek ini juga menjadi simbol kolaborasi antara pemerintah pusat dan daerah, serta partisipasi aktif masyarakat dalam mendukung program pembangunan nasional."},
    {judul: "Program Desa Digital Diperluas", isi: "Kementerian Kominfo memperluas jangkauan program Desa Digital ke lebih dari 500 desa pada tahun ini. Program ini bertujuan meningkatkan literasi digital masyarakat pedesaan dan mempercepat transformasi ekonomi digital. Dengan adanya akses internet dan pelatihan teknologi dasar, warga desa diharapkan mampu mengembangkan potensi lokal melalui platform daring, seperti pemasaran produk UMKM, edukasi online, dan layanan publik berbasis digital."}
  ],
  teknologi: [
    {judul: "Startup AI Indonesia Go Internasional", isi: "Sebuah startup kecerdasan buatan asal Bandung berhasil menembus pasar Asia dengan teknologi pengenalan wajah buatan lokal. Produk mereka kini digunakan di beberapa bandara di Asia Tenggara untuk meningkatkan keamanan dan efisiensi sistem check-in. CEO startup tersebut mengatakan bahwa kolaborasi antara peneliti dan industri menjadi kunci utama dalam membangun inovasi yang kompetitif secara global."},
    {judul: "Universitas Lokal Bangun Pusat Riset Robotika", isi: "Universitas ternama di Yogyakarta membangun pusat riset robotika yang akan fokus pada pengembangan robot industri, medis, dan pendidikan. Fasilitas ini dilengkapi laboratorium canggih dan akan menjadi tempat kolaborasi antara akademisi, mahasiswa, dan mitra industri. Proyek ini diharapkan mampu memajukan ekosistem teknologi di Indonesia menuju era industri 4.0."}
  ],
  olahraga: [
    {judul: "Timnas Menang Telak di Laga Persahabatan", isi: "Timnas Indonesia berhasil mengalahkan tim tamu dengan skor 4-0 dalam laga persahabatan di Stadion Utama. Kemenangan ini menjadi modal berharga menjelang pertandingan kualifikasi Piala Dunia. Pelatih menyebutkan bahwa kerja sama tim dan disiplin menjadi faktor kunci kemenangan kali ini."},
    {judul: "Atlet Indonesia Raih Emas di SEA Games", isi: "Atlet Indonesia dari cabang atletik berhasil meraih medali emas setelah mencatatkan rekor baru. Kemenangan ini disambut meriah oleh masyarakat dan menjadi bukti nyata kemajuan olahraga Indonesia di tingkat regional."}
  ],
  hiburan: [
    {judul: "Film Lokal Pecahkan Rekor Penonton", isi: "Film terbaru produksi Indonesia berhasil mencatat lebih dari 10 juta penonton hanya dalam dua minggu penayangan. Cerita yang kuat, sinematografi menawan, dan akting luar biasa membuat film ini digandrungi oleh berbagai kalangan. Sutradara mengatakan bahwa keberhasilan ini menjadi bukti kebangkitan industri perfilman nasional."},
    {judul: "Festival Musik Kembali Digelar di Jakarta", isi: "Festival musik tahunan kembali digelar setelah dua tahun vakum akibat pandemi. Ribuan penonton hadir menikmati penampilan musisi papan atas Indonesia dan internasional. Acara ini juga mengusung tema keberlanjutan dengan konsep ramah lingkungan di seluruh area panggung dan stand makanan."}
  ]
};

function tampilkanKategori(kategori) {
  const kontenUtama = document.getElementById('konten-utama');
  const daftarBerita = document.getElementById('daftar-berita');
  const judulKategori = document.getElementById('judul-kategori');
  const newsContainer = document.getElementById('news-container');

  if (kategori === 'beranda') {
    kontenUtama.classList.remove('hidden');
    daftarBerita.classList.add('hidden');
    return;
  }

  kontenUtama.classList.add('hidden');
  daftarBerita.classList.remove('hidden');
  judulKategori.textContent = 'Berita ' + kategori.charAt(0).toUpperCase() + kategori.slice(1);
  newsContainer.innerHTML = '';

  beritaData[kategori].forEach(item => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `<h3>${item.judul}</h3><p>${item.isi.substring(0, 100)}...</p>`;
    card.addEventListener('click', () => {
      localStorage.setItem(item.judul, item.isi);
      window.open(`detail.html?judul=${encodeURIComponent(item.judul)}`, '_blank');
    });
    newsContainer.appendChild(card);
  });
}