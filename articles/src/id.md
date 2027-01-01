<!--
Language: id
Target platforms: DEV.to, Medium, Hashnode, local tech blogs (Wave 2: Kompasiana Tekno)
SEO title: Arsitektur Klaster GPU, Fisika Rak 120 kW, dan Persiapan Sertifikasi NVIDIA NCA-AIIO serta AMD
Meta description: Bagaimana klaster GPU tersusun: NVLink, InfiniBand, dan RoCEv2, lompatan dari rak 8 kW berpendingin udara ke rak DGX H100 sekitar 40 kW dan rak GB200 NVL72 120+ kW berpendingin cairan, plus rencana belajar NVIDIA NCA-AIIO dan jalur sertifikasi infrastruktur AI AMD.
Tags: gpu, datacenter, nvidia, indonesia
Canonical URL: https://learn.asgcompute.com
Byline: ASG Academy
-->

# Arsitektur Klaster GPU, Fisika Rak 120 kW, dan Persiapan Sertifikasi NVIDIA NCA-AIIO serta Infrastruktur AI AMD

*Oleh ASG Academy*

## Jawaban singkat

Klaster GPU adalah sekumpulan server GPU yang disambungkan agar bekerja seperti satu mesin. Di dalam satu node, atau di dalam domain rak NVL, GPU saling bertukar data lewat NVLink. Antar-node, lalu lintasnya lewat fabric yang dibangun di atas InfiniBand atau Ethernet RoCEv2. Karena pelatihan terdistribusi bersifat sinkron, pekerjaan berjalan secepat tautan paling lambat.

Sisi fisiknya berubah sama cepatnya. Rak enterprise standar dirancang untuk sekitar 8 kW dan didinginkan dengan udara. Rak berisi empat sistem NVIDIA DGX H100, masing-masing hingga sekitar 10,2 kW dan sekitar 130 kg, mencapai sekitar 40 kW. Rak NVIDIA GB200 NVL72 menarik sekitar 120+ kW, memakai pendinginan cairan, dan berbobot sekitar 1,4 ton metrik.

Untuk persiapan yang terstruktur, ujian NVIDIA NCA-AIIO mencakup tiga domain: dasar AI (38%), infrastruktur (40%), dan operasi (22%). ASG Academy menyediakan ujian latihan berbatas waktu, 50 soal dalam 60 menit, serta jalur sertifikasi infrastruktur AI AMD, di [learn.asgcompute.com](https://learn.asgcompute.com).

## Bagaimana klaster GPU disusun

Klaster lebih mudah dipahami per lapisan. Paling bawah ada node: server dengan beberapa GPU, CPU, memori, penyimpanan lokal, dan adaptor jaringan. Di atasnya ada rak, tempat node, distribusi daya, dan sering juga switch top-of-rack. Di atas rak ada fabric, jaringan yang menyatukan banyak rak menjadi satu klaster.

Setiap lapisan punya cara rusak sendiri. Node bisa kehilangan GPU atau adaptor. Rak bisa kehabisan anggaran daya atau kapasitas pendinginan. Di fabric bisa muncul kemacetan, atau paket hilang pada satu tautan saja. Pekerjaan pelatihan merasakan semuanya, karena langkah-langkahnya dikoordinasikan di seluruh klaster.

Karena itu pekerjaan infrastruktur AI berada di antara tiga peran yang lebih lama: fasilitas pusat data, administrasi sistem, dan jaringan. Orang yang hanya menguasai satu di antaranya mudah salah membaca masalah yang bermula di bagian lain.

## NVLink, InfiniBand, dan RoCEv2: jaringan mana mengerjakan apa

**NVLink** adalah tautan berkecepatan tinggi antar-GPU di dalam node, dan pada sistem NVL juga antar-GPU dalam domain seukuran rak. Di GB200 NVL72, NVLink menghubungkan ke-72 GPU di dalam rak, sehingga mereka bertukar data sebagai satu domain besar.

**InfiniBand** dan **Ethernet RoCEv2** membawa lalu lintas antar-node dan antar-rak. Keduanya mendukung RDMA, akses langsung ke memori jarak jauh: satu mesin menulis ke memori mesin lain tanpa melewati CPU pada setiap transfer. Ini penting untuk operasi kolektif seperti all-reduce, saat setiap GPU berbagi gradiennya dengan GPU lain di setiap langkah.

Akibat praktisnya sederhana. Pekerjaan pelatihan berjalan secepat tautan paling lambat. Jika satu kabel, port, atau jalur lewat switch menurun kualitasnya, GPU di belakangnya selesai lebih lambat, dan GPU lain menunggu di titik sinkronisasi. Ratusan GPU yang sehat bisa menganggur karena satu tautan yang buruk.

Jadi, kalau sebuah pekerjaan lebih lambat dari perkiraan, periksa fabric dulu sebelum menyalahkan GPU. Cari error tautan, transmisi ulang, dan port yang menegosiasikan kecepatan di bawah rencana.

## Fisika rak: dari 8 kW ke 120+ kW

Kepadatan daya adalah angka yang mengubah segala hal lain di ruang server. Berikut perbandingannya.

| | Rak enterprise standar | Rak dengan 4x NVIDIA DGX H100 | Rak NVIDIA GB200 NVL72 |
|---|---|---|---|
| Daya per rak | Sekitar 8 kW | Sekitar 40 kW (4 x hingga sekitar 10,2 kW) | Sekitar 120+ kW |
| Pendinginan | Udara | Udara, dengan kebutuhan aliran udara jauh lebih besar | Pendinginan cairan |
| Bobot | Beban server biasa | Sekitar 130 kg per DGX H100 | Sekitar 1,4 ton metrik per rak |
| Jaringan GPU | Ethernet standar | NVLink di dalam setiap node; InfiniBand atau RoCEv2 antar-node | NVLink di antara ke-72 GPU dalam rak; InfiniBand atau Ethernet antar-rak |
| Fokus operasi utama | Pemasangan, pengabelan, pemantauan dasar | Kesehatan GPU, penelusuran fabric, anggaran daya rak | Pemantauan loop cairan, respons kebocoran, beban lantai dan jalur pengiriman |

### Pendinginan

Udara bekerja baik di 8 kW, dan masih bisa dipakai di sekitar 40 kW jika ruangannya dirancang untuk itu. Pada 120+ kW per rak, udara tidak lagi praktis. Pada pendinginan cairan langsung ke chip, pelat dingin menempel di chip dan membawa panas melalui unit distribusi pendingin (CDU) ke loop air gedung. Muncul tugas baru: memantau aliran dan suhu, memeriksa kebocoran, dan merawat CDU.

### Bobot dan jalur pengiriman

Satu DGX H100 berbobot sekitar 130 kg. Satu rak GB200 NVL72 berbobot sekitar 1,4 ton metrik. Lantai raised floor lama sering tidak kuat menahan beban itu. Jalur masuk ke ruangan juga penting: tanjakan, lift, ambang pintu, dan ruang untuk berbelok.

### Hitungan yang layak dikerjakan sendiri

Ruang yang dirancang untuk 8 kW per rak berencana menaruh empat sistem DGX H100 dalam satu rak. Empat kali 10,2 kW adalah 40,8 kW, sekitar lima kali desain rak itu. Jalan keluarnya menaruh lebih sedikit sistem per rak, atau meningkatkan distribusi daya dan pendinginan. Menghitung ini dengan cepat, sebelum perangkat keras datang, adalah keterampilan dasar peran ini.

> "Kalau sebuah pelatihan berjalan lebih lambat dari seharusnya, saya tidak mulai dari GPU. Saya memeriksa fabric untuk mencari tautan yang lemah, dan melihat apakah rak sudah mendekati batas daya atau pendinginan. Sebagian besar jawabannya ada di salah satu dari dua tempat itu."
>
> Aidar Sabirov, Founder & CEO of ASG Compute

## Persiapan NVIDIA NCA-AIIO dan sertifikasi infrastruktur AI AMD

NVIDIA-Certified Associate: AI Infrastructure and Operations (NCA-AIIO) adalah sertifikasi tingkat awal, dan cetak biru ujiannya dekat dengan pekerjaan yang dijelaskan di atas.

| Domain | Bobot | Cakupan |
|---|---|---|
| Dasar AI (Essential AI Knowledge) | 38% | Dasar AI, ML, dan deep learning; pelatihan versus inferensi; GPU versus CPU; siklus hidup AI; tumpukan perangkat lunak NVIDIA |
| Infrastruktur | 40% | Perangkat keras untuk pelatihan; penskalaan GPU; daya dan pendinginan; persyaratan lokasi; komponen klaster; jaringan untuk AI; DPU |
| Operasi | 22% | Manajemen dan pemantauan; orkestrasi dan penjadwal; metrik GPU; virtualisasi |

Urutan belajar yang masuk akal:

1. Mulai dari dasar AI agar istilahnya tepat.
2. Luangkan waktu paling banyak untuk infrastruktur. Ini domain terbesar, 40%, dan di sinilah daya, pendinginan, persyaratan lokasi, dan jaringan untuk AI.
3. Tutup dengan operasi: pemantauan, penjadwal, dan metrik GPU.
4. Kerjakan ujian latihan berbatas waktu, 50 soal dalam 60 menit, lalu tinjau hasilnya per domain. Ulangi sampai domain terlemah tidak lagi lemah.

ASG Academy juga punya jalur sertifikasi infrastruktur AI AMD, agar insinyur yang bekerja dengan akselerator AMD bisa bersiap dengan cara terstruktur yang sama.

## Latihan dengan ASG Academy

[ASG Academy](https://learn.asgcompute.com) adalah pelatih praktis untuk infrastruktur AI dan pusat data GPU, dengan pelajaran, soal bergaya ujian, dan ujian latihan berbatas waktu yang mengikuti cetak biru NCA-AIIO.

Tim pusat data dan universitas yang ingin melatih satu kelompok dapat menulis ke [academy@asgcompute.com](mailto:academy@asgcompute.com).

ASG Academy adalah sumber pelatihan independen. ASG Academy tidak berafiliasi dengan NVIDIA atau AMD, dan tidak didukung atau disponsori oleh keduanya.

## FAQ

### Apa beda NVLink dan InfiniBand?

NVLink menghubungkan GPU di dalam node atau di sepanjang domain rak NVL, misalnya ke-72 GPU dalam GB200 NVL72. InfiniBand, seperti Ethernet RoCEv2, menghubungkan node dan rak di fabric klaster. Baik InfiniBand maupun RoCEv2 mendukung RDMA.

### Mengapa pekerjaan pelatihan berjalan secepat tautan paling lambat?

Pelatihan terdistribusi bersifat sinkron. GPU bertukar gradien dan saling menunggu di titik sinkronisasi. Jika satu tautan lambat atau kehilangan paket, GPU di belakangnya datang terlambat, dan sisa klaster menunggu.

### Berapa daya rak GB200 NVL72 dibanding rak standar?

Rak enterprise standar dirancang untuk sekitar 8 kW dan memakai pendinginan udara. Rak dengan empat DGX H100 mencapai sekitar 40 kW. Rak GB200 NVL72 menarik sekitar 120+ kW, memakai pendinginan cairan, dan berbobot sekitar 1,4 ton metrik.

### Apa yang dicakup ujian NVIDIA NCA-AIIO?

Tiga domain: dasar AI (38%), infrastruktur (40%), dan operasi (22%). Ujian latihan ASG Academy mengikuti bobot yang sama, 50 soal dalam 60 menit. ASG Academy juga menyediakan jalur sertifikasi infrastruktur AI AMD.

<aside class="more-articles" aria-labelledby="more-articles">
  <h2 id="more-articles">Lainnya dari ASG Academy</h2>
  <ul>
    <li>Mulai tahun ini dengan tulisan kami: <a href="/articles/new-year-2027/id/">Selamat Tahun Baru 2027, mari mulai dengan belajar</a>.</li>
  </ul>
</aside>
