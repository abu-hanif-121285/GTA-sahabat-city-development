import type { Item, Mission, NPC, Vec3 } from './types';

export const LOCATIONS = [
  { id: 'center', name: 'Pusat Kota', district: 'Jantung Sahabat City', position: [0, 0, -5] as Vec3, color: '#5a9b75', icon: 'home' },
  { id: 'mosque', name: 'Masjid Al-Ikhlas', district: 'Distrik Masjid', position: [-28, 0, -28] as Vec3, color: '#3aa886', icon: 'mosque' },
  { id: 'school', name: 'SD Sahabat', district: 'Distrik Sekolah', position: [33, 0, -28] as Vec3, color: '#efb66b', icon: 'school' },
  { id: 'market', name: 'Pasar Ceria', district: 'Distrik Pasar', position: [-32, 0, 35] as Vec3, color: '#e77e69', icon: 'store' },
  { id: 'park', name: 'Taman Kebaikan', district: 'Distrik Taman Kota', position: [33, 0, 33] as Vec3, color: '#78af58', icon: 'tree' },
  { id: 'home', name: 'Perumahan Harmoni', district: 'Distrik Perumahan', position: [62, 0, 0] as Vec3, color: '#88a8d8', icon: 'home' },
  { id: 'hospital', name: 'Rumah Sakit Sehat', district: 'Distrik Sosial', position: [-65, 0, 10] as Vec3, color: '#86cbd2', icon: 'hospital' },
  { id: 'orphanage', name: 'Panti Kasih Sayang', district: 'Distrik Sosial', position: [65, 0, -55] as Vec3, color: '#d99bc5', icon: 'heart' },
  { id: 'community', name: 'Balai Warga', district: 'Pusat Kegiatan', position: [62, 0, 56] as Vec3, color: '#b7a3d5', icon: 'users' },
];

export const NPCS: NPC[] = [
  { id: 'rahman', name: 'Pak Rahman', role: 'Pengurus Masjid', position: [-3, 0, 3], color: '#e5e4d8', greeting: 'Assalamu’alaikum, Sahabat! Halaman masjid perlu dirapikan. Mau membantu menjaga kebersihannya?' },
  { id: 'aisyah', name: 'Kak Aisyah', role: 'Teman Sekolah', position: [27, 0, -19], color: '#f4b6b2', female: true, greeting: 'Hai, aku Aisyah! Aku baru pindah ke sini. Mau berteman dan melihat sekolah bersama?' },
  { id: 'arif', name: 'Kak Arif', role: 'Teman Sekolah', position: [43, 0, -19], color: '#79b4d8', greeting: 'Hai, aku Arif! Aku baru pindah ke Sahabat City. Mau berteman dan mengenal sekolah bersama?' },
  { id: 'ibu-siti', name: 'Ibu Siti', role: 'Pedagang Buah', position: [-25, 0, 25], color: '#e6a058', female: true, greeting: 'Selamat pagi! Ada dompet tertinggal di dekat toko buah. Tolong bantu cari pemiliknya, ya.' },
  { id: 'pak-budi', name: 'Pak Budi', role: 'Tetangga', position: [48, 0, 4], color: '#83adba', greeting: 'Assalamu’alaikum! Belanjaanku cukup banyak hari ini. Bisa bantu mengantarkannya ke rumah?' },
  { id: 'bu-rina', name: 'Bu Rina', role: 'Guru Sekolah', position: [28, 0, -15], color: '#bd86b6', female: true, greeting: 'Selamat pagi, anak hebat! Yuk, belajar hal baru dan saling membantu teman di sekolah.' },
  { id: 'dani', name: 'Dani', role: 'Teman Sekolah', position: [22, 0, 8], color: '#f1c35d', greeting: 'Halo! Aku ingin bermain, tapi teman-temanku belum datang. Mau bermain bersamaku?' },
  { id: 'pak-yusuf', name: 'Pak Yusuf', role: 'Petugas Kebersihan', position: [24, 0, 23], color: '#eea55c', greeting: 'Taman kita indah, ya! Ayo kumpulkan sampah dan pisahkan sesuai tempatnya.' },
  { id: 'bu-nadia', name: 'Bu Nadia', role: 'Pengurus Panti', position: [57, 0, -45], color: '#d39dbd', female: true, greeting: 'Terima kasih sudah datang! Anak-anak di panti senang sekali menerima bantuanmu.' },
  { id: 'dokter-rani', name: 'Dokter Rani', role: 'Dokter', position: [-53, 0, 11], color: '#e1f2f0', female: true, greeting: 'Halo, Sahabat! Menjenguk teman yang sakit bisa membuatnya lebih semangat. Jangan lupa menjaga ketenangan, ya.' },
  { id: 'pak-amin', name: 'Pak Amin', role: 'Petugas Keamanan', position: [7, 0, 18], color: '#526e91', greeting: 'Hati-hati di jalan, ya! Gunakan zebra cross dan selalu melihat ke kiri dan kanan.' },
  { id: 'zahra', name: 'Zahra', role: 'Teman Bermain', position: [39, 0, 37], color: '#b5a4e0', female: true, greeting: 'Aku suka bermain di taman! Kita bisa bergantian dan saling menjaga, kan?' },
  { id: 'umar', name: 'Umar', role: 'Anak Panti', position: [61, 0, -39], color: '#70b4ae', greeting: 'Halo! Aku senang punya teman baru. Ayo belajar dan berbagi bersama!' },
];

export const ITEMS: Item[] = [
  { id: 'broom', name: 'Sapu', description: 'Gunakan untuk membersihkan sampah di halaman masjid.', icon: 'brush', category: 'Alat kebersihan' },
  { id: 'wallet', name: 'Dompet temuan', description: 'Dompet milik Ibu Siti. Kembalikan dengan jujur.', icon: 'wallet', category: 'Barang temuan' },
  { id: 'trash', name: 'Sampah terpilah', description: 'Sampah yang sudah dikumpulkan. Buang ke tempat sampah.', icon: 'trash', category: 'Alat kebersihan' },
  { id: 'groceries', name: 'Paket belanja', description: 'Belanjaan Pak Budi. Antarkan ke rumah tetangga.', icon: 'bag', category: 'Paket bantuan' },
  { id: 'food', name: 'Paket makanan', description: 'Makanan sehat untuk dibagikan kepada teman.', icon: 'food', category: 'Makanan' },
  { id: 'book', name: 'Buku cerita', description: 'Buku cerita tentang persahabatan dan kebaikan.', icon: 'book', category: 'Buku' },
  { id: 'pencil', name: 'Pensil warna', description: 'Alat tulis untuk belajar dan berbagi dengan teman.', icon: 'pencil', category: 'Peralatan sekolah' },
  { id: 'card', name: 'Kartu ucapan', description: 'Kartu berisi doa dan semangat untuk teman yang sakit.', icon: 'card', category: 'Hadiah misi' },
  { id: 'flower', name: 'Bunga taman', description: 'Bunga yang dirawat bersama. Jangan dipetik sembarangan.', icon: 'flower', category: 'Hadiah misi' },
  { id: 'water', name: 'Botol minum', description: 'Minum air putih secukupnya. Bawa botol sendiri, ya!', icon: 'water', category: 'Makanan' },
  { id: 'badge', name: 'Pin Sahabat', description: 'Tanda semangat belajar dan berbagi kebaikan.', icon: 'badge', category: 'Hadiah misi' },
];

const main: Mission[] = [
  { id: 'masjid-bersih', title: 'Masjid Bersih', description: 'Bantu Pak Rahman menjaga kebersihan halaman masjid. Kebaikan dimulai dari hal kecil!', district: 'mosque', npc: 'rahman', kind: 'clean', target: 'Bersihkan 3 sampah di halaman masjid', item: 'broom', amount: 3, xp: 100, coins: 50, virtue: 'Menjaga Kebersihan', reflection: 'Mengapa kita perlu menjaga kebersihan masjid?', answers: ['Agar semua nyaman beribadah', 'Supaya mendapat pujian', 'Karena disuruh saja'], correct: 0, main: true },
  { id: 'teman-baru', title: 'Teman Baru', description: 'Ada siswa baru di sekolahmu. Sapa, perkenalkan diri, dan ajak dia mengenal sekolah bersama.', district: 'school', npc: 'aisyah', kind: 'talk', target: 'Sapa teman baru dan ajak berteman', amount: 1, xp: 80, coins: 40, virtue: 'Sopan Santun', reflection: 'Apa yang bisa kamu lakukan kepada teman baru?', answers: ['Menyapa dan mengajaknya bermain', 'Membiarkannya sendiri', 'Menertawakannya'], correct: 0, main: true },
  { id: 'dompet-hilang', title: 'Dompet yang Hilang', description: 'Ibu Siti kehilangan dompet di dekat toko buah. Ambil dan kembalikan dengan jujur.', district: 'market', npc: 'ibu-siti', kind: 'collect', target: 'Ambil dompet dan kembalikan ke Ibu Siti', item: 'wallet', amount: 1, xp: 120, coins: 60, virtue: 'Jujur', reflection: 'Jika menemukan barang milik orang lain, kamu harus…', answers: ['Mengembalikannya kepada pemilik', 'Menyimpannya sendiri', 'Memberikannya kepada sembarang orang'], correct: 0, main: true },
  { id: 'tolong-tetangga', title: 'Menolong Tetangga', description: 'Pak Budi membawa banyak belanjaan. Bantu mengantarkan paket ke rumahnya.', district: 'home', npc: 'pak-budi', kind: 'deliver', target: 'Antarkan paket belanja ke rumah Pak Budi', item: 'groceries', amount: 1, xp: 100, coins: 50, virtue: 'Peduli Sesama', reflection: 'Mengapa kita perlu membantu tetangga?', answers: ['Karena saling membantu itu baik', 'Agar mendapat hadiah', 'Supaya terkenal'], correct: 0, main: true },
  { id: 'taman-bersih', title: 'Sampah di Taman', description: 'Taman Kebaikan perlu bantuanmu. Kumpulkan sampah dan buang ke tempatnya.', district: 'park', npc: 'pak-yusuf', kind: 'clean', target: 'Kumpulkan 3 sampah di taman', item: 'trash', amount: 3, xp: 100, coins: 50, virtue: 'Menjaga Kebersihan', reflection: 'Di mana sebaiknya membuang sampah?', answers: ['Di tempat sampah sesuai jenisnya', 'Di selokan', 'Di bawah bangku'], correct: 0, main: true },
  { id: 'berbagi-makanan', title: 'Berbagi Makanan', description: 'Bu Nadia menyiapkan makanan untuk anak-anak panti. Bantu membagikan paket makanan.', district: 'orphanage', npc: 'bu-nadia', kind: 'deliver', target: 'Serahkan paket makanan kepada Umar', item: 'food', amount: 1, xp: 120, coins: 60, virtue: 'Peduli Sesama', reflection: 'Berbagi makanan membuat kita belajar…', answers: ['Peduli dan bersyukur', 'Mencari pujian', 'Membandingkan hadiah'], correct: 0, main: true },
  { id: 'teman-sedih', title: 'Teman yang Sedih', description: 'Dani merasa sedih. Dengarkan ceritanya dan ajak Bu Rina membantu.', district: 'school', npc: 'dani', kind: 'talk', target: 'Dengarkan Dani dan berikan dukungan', amount: 1, xp: 100, coins: 50, virtue: 'Peduli Sesama', reflection: 'Saat teman sedih, sebaiknya kamu…', answers: ['Mendengarkan dan mengajak guru membantu', 'Mengejeknya', 'Menjauh tanpa alasan'], correct: 0, main: true },
  { id: 'antre-tertib', title: 'Antre dengan Tertib', description: 'Belajar sabar di kantin sekolah. Ambil nomor dan tunggu giliranmu.', district: 'school', npc: 'bu-rina', kind: 'learn', target: 'Pelajari cara mengantre yang baik', amount: 1, xp: 80, coins: 40, virtue: 'Sabar', reflection: 'Saat antre, yang harus kamu lakukan adalah…', answers: ['Menunggu giliran dengan sabar', 'Menerobos ke depan', 'Mendorong teman'], correct: 0, main: true },
  { id: 'jenguk-teman', title: 'Menjenguk Teman', description: 'Bawa kartu ucapan dan doa kesembuhan untuk teman di rumah sakit.', district: 'hospital', npc: 'dokter-rani', kind: 'deliver', target: 'Serahkan kartu ucapan kepada dokter', item: 'card', amount: 1, xp: 120, coins: 60, virtue: 'Peduli Sesama', reflection: 'Saat menjenguk orang sakit, kita perlu…', answers: ['Berbicara lembut dan menjaga ketenangan', 'Bermain sangat keras', 'Mengajak ramai-ramai'], correct: 0, main: true },
  { id: 'anak-teladan', title: 'Anak Teladan', description: 'Kumpulkan pengalaman kebaikan dan tunjukkan akhlak yang baik di seluruh kota.', district: 'community', npc: 'pak-amin', kind: 'learn', target: 'Selesaikan 5 misi dan refleksikan kebaikanmu', amount: 5, xp: 200, coins: 100, virtue: 'Amanah', reflection: 'Akhlak baik bisa ditunjukkan dengan…', answers: ['Kebaikan kecil setiap hari', 'Membandingkan diri dengan orang lain', 'Hanya saat ada hadiah'], correct: 0, main: true },
];
const extraMain = [
  ['salam-tetangga','Salam untuk Tetangga','pak-budi','home','talk','Sopan Santun','Ucapkan salam kepada tetangga','Mengapa kita mengucapkan salam?','Untuk menyebarkan kedamaian'],
  ['buku-sekolah','Buku untuk Belajar','bu-rina','school','deliver','Amanah','Kembalikan buku pinjaman ke guru','book','Bagaimana menjaga barang pinjaman?','Merawat dan mengembalikannya'],
  ['adab-makan','Adab Makan','ibu-siti','market','learn','Disiplin','Pelajari adab makan bersama Ibu Siti','Apa yang dilakukan sebelum makan?','Mencuci tangan dan membaca basmalah'],
  ['adab-masjid','Adab di Masjid','rahman','mosque','learn','Sopan Santun','Pelajari adab masuk masjid','Bagaimana bersikap di masjid?','Tenang dan menjaga kebersihan'],
  ['bunga-taman','Merawat Bunga','zahra','park','collect','Tanggung Jawab','Rawat bunga di taman','flower','Bagaimana merawat tanaman?','Menyiram dan tidak merusaknya'],
  ['main-bergantian','Bergantian Bermain','dani','school','talk','Sabar','Ajak teman bergantian menggunakan ayunan','Saat bermain bersama, kita perlu…','Bergantian dengan sabar'],
  ['pensil-teman','Berbagi Pensil','bu-rina','school','deliver','Peduli Sesama','Berikan pensil warna kepada teman','pencil','Mengapa berbagi alat tulis itu baik?','Agar teman bisa belajar bersama'],
  ['air-minum','Air untuk Semua','pak-yusuf','park','deliver','Peduli Sesama','Bagikan air minum kepada petugas taman','water','Saat cuaca panas, kita perlu…','Minum air secukupnya'],
  ['jalan-aman','Jalan dengan Aman','pak-amin','community','learn','Disiplin','Pelajari cara menyeberang dengan aman','Di mana sebaiknya menyeberang?','Di zebra cross saat aman'],
  ['cerita-panti','Cerita untuk Teman','umar','orphanage','deliver','Peduli Sesama','Bawakan buku cerita untuk Umar','book','Apa manfaat membaca bersama?','Menambah ilmu dan mempererat persahabatan'],
  ['sepatumu','Merapikan Sepatu','rahman','mosque','learn','Disiplin','Rapikan sepatu di rak masjid','Di mana menaruh sepatu di masjid?','Di rak dengan rapi'],
  ['bantu-guru','Membantu Guru','bu-rina','school','clean','Tanggung Jawab','Bantu merapikan ruang kelas','broom','Bagaimana membantu guru?','Merawat kelas dan mendengarkan'],
  ['jaga-amanah','Menjaga Amanah','ibu-siti','market','deliver','Amanah','Antarkan barang pesanan tepat kepada pemiliknya','groceries','Apa arti amanah?','Menjaga titipan dengan baik'],
  ['sapa-dokter','Sapa dengan Sopan','dokter-rani','hospital','talk','Sopan Santun','Sapa Dokter Rani dengan sopan','Saat berbicara dengan orang dewasa, kita…','Menggunakan kata yang baik'],
  ['kebun-sekolah','Kebun Sekolah','aisyah','school','collect','Tanggung Jawab','Bantu merawat tanaman di kebun sekolah','flower','Tanaman perlu dirawat agar…','Tumbuh sehat dan indah'],
  ['bantu-belanja','Belanja Bersama','pak-budi','market','deliver','Amanah','Bantu membawa belanjaan pulang','groceries','Saat berbelanja, kita perlu…','Membayar dan mengantre'],
  ['terima-kasih','Kata Terima Kasih','ibu-siti','market','talk','Sopan Santun','Ucapkan terima kasih setelah dibantu','Apa yang diucapkan setelah mendapat bantuan?','Terima kasih'],
  ['hemat-air','Hemat Air','rahman','mosque','learn','Tanggung Jawab','Belajar menggunakan air secukupnya','Bagaimana memakai air dengan baik?','Secukupnya dan menutup keran'],
  ['buku-perpustakaan','Petualangan Perpustakaan','bu-rina','school','collect','Disiplin','Temukan buku dan kembalikan ke raknya','book','Bagaimana menjaga buku perpustakaan?','Membaca dengan tangan bersih'],
  ['sahabat-teladan','Sahabat Teladan','pak-rahman','mosque','learn','Amanah','Ceritakan pelajaran kebaikanmu kepada Pak Rahman','Apa yang membuatmu terus belajar?','Melakukan kebaikan setiap hari'],
];
for (const row of extraMain) {
  const [id,title,npc,district,kind,virtue,target,...rest] = row;
  const item = rest.length === 3 ? rest[0] : undefined;
  const question = rest[rest.length - 2], answer = rest[rest.length - 1];
  main.push({ id, title, description: `${target}. ${virtue} adalah kebiasaan baik yang bisa kita latih bersama.`, district, npc: npc === 'pak-rahman' ? 'rahman' : npc, kind: kind as Mission['kind'], target, item, amount: 1, xp: 90, coins: 45, virtue, reflection: question, answers: [answer, 'Mementingkan diri sendiri', 'Tidak peduli'], correct: 0, main: true });
}
const sideSeeds = [
  ['Petualang Pagi','pak-amin','community','learn','Disiplin','Pelajari rute jalan yang aman','Apa yang perlu dilakukan sebelum menyeberang?','Melihat ke kiri dan kanan'],
  ['Daun yang Berguguran','pak-yusuf','park','clean','Menjaga Kebersihan','Kumpulkan daun kering di taman','Mengapa daun kering perlu dikumpulkan?','Agar jalan bersih dan aman'],
  ['Teman Sepeda','dani','park','talk','Sopan Santun','Ajak Dani bersepeda dengan tertib','Bagaimana bersepeda di taman?','Pelan dan memberi jalan'],
  ['Buah Pilihan','ibu-siti','market','deliver','Amanah','Antarkan buah kepada tetangga','food','Bagaimana membawa barang orang lain?','Dengan hati-hati'],
  ['Cerita Pagi','bu-rina','school','collect','Tanggung Jawab','Ambil buku cerita di perpustakaan','book','Bagaimana memperlakukan buku?','Tidak melipat halamannya'],
  ['Bunga untuk Ibu','zahra','park','collect','Peduli Sesama','Rawat bunga sebagai hadiah untuk ibu','flower','Bagaimana menunjukkan sayang kepada ibu?','Membantu dan berbicara lembut'],
  ['Air Wudu','rahman','mosque','learn','Tanggung Jawab','Pelajari menggunakan air wudu secukupnya','Bagaimana saat menggunakan air wudu?','Secukupnya dan tidak boros'],
  ['Kartu Semangat','dokter-rani','hospital','deliver','Peduli Sesama','Bawakan kartu semangat ke rumah sakit','card','Apa yang bisa menyemangati teman sakit?','Doa dan kata-kata baik'],
  ['Teman Membaca','umar','orphanage','deliver','Peduli Sesama','Pinjamkan buku cerita kepada Umar','book','Bagaimana berbagi buku?','Meminjamkan dengan ikhlas'],
  ['Kebersihan Kelas','bu-rina','school','clean','Menjaga Kebersihan','Rapikan sampah di dekat kelas','broom','Kelas bersih membuat kita…','Nyaman belajar'],
  ['Sepatu yang Rapi','rahman','mosque','learn','Disiplin','Susun sepatu di rak masjid','Di mana sepatu disimpan?','Di rak dengan rapi'],
  ['Giliran Ayunan','zahra','park','talk','Sabar','Ajak teman bergantian bermain ayunan','Saat ayunan ramai, kita harus…','Menunggu giliran'],
  ['Pesan untuk Nenek','pak-budi','home','deliver','Peduli Sesama','Antarkan kartu untuk nenek tetangga','card','Apa yang membuat orang tua senang?','Kunjungan dan kata-kata baik'],
  ['Pensil Hilang','aisyah','school','collect','Jujur','Temukan pensil milik Aisyah','pencil','Jika menemukan pensil teman, kita…','Mengembalikannya'],
  ['Toko yang Jujur','ibu-siti','market','learn','Jujur','Pelajari membayar sesuai harga','Saat membayar, kita harus…','Membayar sesuai harga'],
  ['Merawat Ikan','pak-yusuf','park','deliver','Tanggung Jawab','Bawa makanan ikan ke kolam taman','food','Bagaimana memberi makan ikan?','Secukupnya dan tidak berlebihan'],
  ['Buku Pinjaman','umar','orphanage','deliver','Amanah','Kembalikan buku pinjaman Umar','book','Barang pinjaman harus…','Dijaga dan dikembalikan'],
  ['Sapa Pagi','pak-amin','community','talk','Sopan Santun','Sapa petugas keamanan di pagi hari','Mengapa menyapa orang itu baik?','Menunjukkan rasa hormat'],
  ['Kantong Belanja','pak-budi','home','deliver','Peduli Sesama','Bantu membawa belanjaan tetangga','groceries','Bagaimana membantu tetangga?','Menawarkan bantuan dengan sopan'],
  ['Kelas yang Nyaman','dani','school','clean','Tanggung Jawab','Rapikan area kelas bersama Dani','broom','Kelas yang rapi membuat…','Semua nyaman belajar'],
  ['Doa Sebelum Makan','ibu-siti','market','learn','Disiplin','Belajar membaca basmalah sebelum makan','Sebelum makan, kita membaca…','Basmalah'],
  ['Teman Baru di Panti','bu-nadia','orphanage','talk','Peduli Sesama','Kenalkan diri kepada anak baru di panti','Bagaimana menyambut teman baru?','Menyapa dan mengajaknya bermain'],
  ['Air untuk Petugas','pak-yusuf','park','deliver','Peduli Sesama','Berikan air minum kepada petugas taman','water','Saat teman kehausan, kita bisa…','Menawarkan air minum'],
  ['Mencari Buku Sains','bu-rina','school','collect','Tanggung Jawab','Temukan buku sains di perpustakaan','book','Bagaimana mencari buku di perpustakaan?','Mencari dengan tenang'],
  ['Kebersihan Wudu','rahman','mosque','clean','Menjaga Kebersihan','Bersihkan area tempat wudu','broom','Mengapa area wudu harus bersih?','Agar aman dan nyaman'],
  ['Jalan untuk Semua','pak-amin','community','learn','Peduli Sesama','Pelajari memberi jalan kepada orang lain','Saat jalan sempit, kita perlu…','Memberi jalan dan bersabar'],
  ['Buah untuk Teman','aisyah','school','deliver','Peduli Sesama','Bagikan buah kepada teman sekolah','food','Bagaimana berbagi dengan adil?','Membagi secara merata'],
  ['Kartu untuk Guru','bu-rina','school','deliver','Sopan Santun','Berikan kartu terima kasih kepada guru','card','Bagaimana menghargai guru?','Mendengarkan dan berterima kasih'],
  ['Bunga di Halaman','pak-budi','home','collect','Tanggung Jawab','Bantu merawat bunga halaman tetangga','flower','Tanaman harus disiram…','Secukupnya setiap hari'],
  ['Menunggu Dokter','dokter-rani','hospital','learn','Sabar','Belajar menunggu giliran di rumah sakit','Saat menunggu dokter, kita…','Duduk tenang dan sabar'],
  ['Kotak Amal','bu-nadia','orphanage','deliver','Peduli Sesama','Antarkan paket bantuan ke panti','groceries','Mengapa membantu panti itu baik?','Karena saling peduli'],
  ['Papan Pengumuman','pak-amin','community','learn','Disiplin','Baca aturan kegiatan masyarakat','Aturan dibuat agar…','Semua merasa aman dan nyaman'],
  ['Teman yang Menangis','dani','school','talk','Peduli Sesama','Dengarkan cerita Dani yang sedih','Saat teman menangis, kita…','Mendengarkan dan menemani'],
  ['Kertas di Lapangan','pak-yusuf','park','clean','Menjaga Kebersihan','Kumpulkan kertas di lapangan','trash','Sampah kertas dibuang ke…','Tempat sampah yang sesuai'],
  ['Belanja Tepat','ibu-siti','market','learn','Amanah','Belajar memeriksa belanjaan','Apa yang dilakukan setelah belanja?','Memeriksa barang dan uang kembalian'],
  ['Cerita Sebelum Tidur','umar','orphanage','collect','Tanggung Jawab','Cari buku cerita untuk dibaca bersama','book','Membaca bersama membuat…','Kita belajar dan dekat dengan teman'],
  ['Kebun Hijau','aisyah','school','collect','Tanggung Jawab','Rawat tanaman di kebun sekolah','flower','Bagaimana menjaga kebun?','Tidak menginjak tanaman'],
  ['Salam di Masjid','rahman','mosque','talk','Sopan Santun','Sapa pengunjung masjid dengan salam','Salam yang baik adalah…','Assalamu’alaikum'],
  ['Air yang Cukup','pak-budi','home','learn','Tanggung Jawab','Pelajari menghemat air di rumah','Saat menyikat gigi, kita…','Menutup keran jika tidak dipakai'],
  ['Makanan Sehat','dokter-rani','hospital','deliver','Peduli Sesama','Bawa buah sehat untuk teman sakit','food','Makanan sehat membantu…','Tubuh tumbuh kuat'],
  ['Bermain Adil','zahra','park','talk','Jujur','Ajak bermain dengan aturan yang adil','Saat bermain, kita harus…','Jujur dan mengikuti aturan'],
  ['Perpustakaan Tenang','bu-rina','school','learn','Sopan Santun','Pelajari menjaga ketenangan perpustakaan','Di perpustakaan, kita…','Berbicara pelan'],
  ['Bantuan untuk Nenek','pak-budi','home','deliver','Peduli Sesama','Antarkan belanjaan untuk nenek','groceries','Saat membantu orang tua, kita…','Sabar dan sopan'],
  ['Tempat Sampah Terpilah','pak-yusuf','park','clean','Menjaga Kebersihan','Pisahkan sampah di taman','trash','Sampah harus dipisahkan agar…','Mudah didaur ulang'],
  ['Terima Kasih Pedagang','ibu-siti','market','talk','Sopan Santun','Ucapkan terima kasih setelah belanja','Setelah dibantu pedagang, kita…','Mengucapkan terima kasih'],
  ['Buku untuk Semua','bu-nadia','orphanage','deliver','Peduli Sesama','Sumbangkan buku cerita ke panti','book','Berbagi buku membuat…','Lebih banyak teman bisa belajar'],
  ['Merapikan Mainan','zahra','park','clean','Tanggung Jawab','Rapikan area bermain setelah selesai','broom','Setelah bermain, mainan…','Dirapikan kembali'],
  ['Mendengar Guru','bu-rina','school','learn','Disiplin','Dengarkan penjelasan guru dengan baik','Saat guru menjelaskan, kita…','Mendengarkan dengan tenang'],
  ['Kebaikan Tanpa Hadiah','pak-amin','community','talk','Amanah','Ceritakan kebaikan yang kamu lakukan','Mengapa melakukan kebaikan?','Karena itu hal yang baik'],
  ['Sahabat Lingkungan','pak-yusuf','park','clean','Menjaga Kebersihan','Bersihkan taman untuk semua pengunjung','trash','Taman adalah milik…','Semua orang yang perlu dijaga bersama'],
];
const side:Mission[]=sideSeeds.map((seed,i)=>{const [title,npc,district,kind,virtue,target,...rest]=seed;const item=rest.length===3?rest[0]:undefined;return {id:`side-${i+1}`,title,npc,district,kind:kind as Mission['kind'],virtue,target,description:`${target}. ${['Ayo mulai dari kebaikan kecil hari ini.','Kebaikan terasa lebih indah jika dilakukan bersama.','Gunakan waktu luangmu untuk membantu orang lain.','Setiap langkah baikmu berarti bagi lingkungan.','Berlatihlah menjadi sahabat yang bisa dipercaya.'][i%5]}`,item,amount:kind==='clean'?3:1,xp:50+(i%4)*10,coins:25+(i%4)*5,reflection:rest[rest.length-2],answers:[rest[rest.length-1],'Mengabaikan orang lain','Menunggu orang lain melakukan'],correct:0,main:false};});
export const MISSIONS = [...main, ...side];
export const DISABLED_MISSIONS=new Set<string>();
export const VIRTUES = ['Jujur', 'Amanah', 'Sopan Santun', 'Tanggung Jawab', 'Peduli Sesama', 'Disiplin', 'Sabar', 'Menjaga Kebersihan'];
export const getMission = (id: string) => MISSIONS.find(m => m.id === id) || MISSIONS[0];
export const getNPC = (id: string) => NPCS.find(n => n.id === id) || NPCS[0];
const GENDERED_MISSION_NPCS: Record<string, { male: string; female: string }> = { 'teman-baru': { male: 'arif', female: 'aisyah' } };
export function missionNpcId(mission: Mission, gender: 'male' | 'female' = 'male') { return GENDERED_MISSION_NPCS[mission.id]?.[gender] ?? mission.npc; }
export const getLocation = (id: string) => LOCATIONS.find(l => l.id === id) || LOCATIONS[0];
export const DISTRICT_NAMES: Record<string,string> = { mosque: 'Distrik Masjid', school: 'Distrik Sekolah', market: 'Distrik Pasar', park: 'Taman Kebaikan', home: 'Perumahan Harmoni', hospital: 'Distrik Sosial', orphanage: 'Kampung Peduli', community: 'Pusat Kota' };
