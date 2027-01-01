<!--
Language: id
Suggested slug: kekurangan-insinyur-infrastruktur-ai-2027-nvidia-nca-aiio-amd
SEO title: Mengapa kekurangan insinyur infrastruktur AI akan menjadi hambatan utama pusat data pada 2027
Meta description: Klaster GPU semakin padat dan sulit dioperasikan, sementara jumlah insinyur yang mampu menjalankannya tidak mengimbangi. Mengapa talenta akan menjadi hambatan utama pusat data pada 2027, dan mengapa pasar membutuhkan standar sertifikasi seperti NVIDIA NCA-AIIO dan jalur AMD.
Tags: ai, datacenter, gpu, career
Canonical URL: https://learn.asgcompute.com
Byline: ASG Academy
-->

# Mengapa Kekurangan Insinyur Infrastruktur AI Akan Menjadi Hambatan Utama Pusat Data pada 2027

*Oleh ASG Academy*

## Jawaban singkat

Selama bertahun-tahun, industri AI berdebat soal chip, daya listrik, dan modal. Batasan itu nyata, tetapi setiap GPU yang dikirim tetap harus dipasang, diberi daya, didinginkan, dihubungkan ke jaringan, dan dijaga tetap berjalan oleh manusia. Dan orang yang bisa melakukan itu jumlahnya tidak cukup.

Perangkat keras terus menjadi semakin padat. Rak server enterprise standar dirancang untuk sekitar 8 kW dan didinginkan dengan udara. Rak NVIDIA GB200 NVL72 berpendingin cairan dengan 72 GPU menarik daya 120+ kW dan berbobot sekitar 1,4 ton metrik. Setiap lonjakan kepadatan menuntut lebih banyak dari tim yang menjalankan ruang server.

Pandangan kami: pada 2027, kekurangan insinyur infrastruktur AI kemungkinan akan menjadi hambatan utama pusat data. Dan pasar yang bergantung pada sebuah keahlian membutuhkan cara bersama untuk mendefinisikan dan mengukurnya. Itulah peran standar sertifikasi, baik yang spesifik vendor seperti NVIDIA NCA-AIIO dan jalur infrastruktur AI AMD, maupun yang netral vendor yang dibangun di atas dasar yang sama bagi semua platform.

## Hambatan bergeser dari perangkat keras ke manusia

Untuk sementara waktu, hal paling langka di dunia AI adalah akselerator itu sendiri. Percakapan berkisar pada alokasi, waktu tunggu, dan jadwal pengiriman. Lalu perhatian beralih ke daya listrik: sambungan jaringan listrik, gardu induk, dan megawatt per lokasi. Setelah itu datang modal, dan jumlahnya besar.

Setiap batasan itu bisa diringankan, setidaknya sebagian, dengan uang dan waktu. Perangkat keras bisa dipesan lebih awal. Kontrak listrik bisa ditandatangani. Pendanaan bisa ditutup.

Dengan manusia tidak begitu. Seorang insinyur yang memahami klaster GPU, fasilitas di sekitarnya, dan jaringan yang menghubungkannya butuh bertahun-tahun untuk terbentuk. Pengalaman seperti itu tidak bisa dipesan.

Karena itulah hambatannya bergeser. Semakin banyak kapasitas yang mulai beroperasi, semakin besar faktor pembatasnya berpindah ke siapa yang bisa menyalakannya, menjaganya tetap sehat, dan memperbaikinya saat rusak. Rak bisa tiba dan tetap menunggu tim yang tahu apa yang harus dilakukan dengannya.

> "Industri mengukur kemajuan dalam gigawatt dan GPU, dan saya mengerti alasannya. Tetapi komputasi baru benar-benar ada ketika ada orang yang tahu cara menjalankannya. Saya yakin kekurangan yang akan mendefinisikan era ini adalah talenta: orang-orang yang mampu mengubah perangkat keras yang sudah dikirim menjadi komputasi yang andal dalam skala global. Karena itu pendidikan harus berada di pusat pembicaraan tentang infrastruktur AI, bukan di pinggirannya."
>
> Aidar Sabirov, Founder & CEO of ASG Compute

## Mengapa rak yang lebih padat memperlebar kesenjangan keahlian

Ruang server berubah dengan cepat:

| | Rak enterprise standar | Rak NVIDIA GB200 NVL72 |
|---|---|---|
| Daya per rak | Sekitar 8 kW | 120+ kW |
| Pendinginan | Udara | Cairan |
| GPU | Server serbaguna | 72 GPU |
| Bobot | Beban server standar | Sekitar 1,4 ton metrik |

Bacalah tabel ini sebagai perubahan pada pekerjaannya, bukan hanya pada peralatannya.

Pada 8 kW, pendinginan udara dan beban lantai biasa sudah cukup. Pada 120+ kW, rak didinginkan dengan cairan, sehingga loop pendingin, pemantauan aliran dan suhu, serta penanganan kebocoran masuk ke operasi harian. Dengan bobot sekitar 1,4 ton metrik, beban lantai dan jalur masuk ke ruang server juga penting.

Jaringannya juga berubah. Di dalam rak NVL72, NVLink menghubungkan ke-72 GPU, sementara antar rak klaster menggunakan InfiniBand atau Ethernet dengan RoCEv2. Pelatihan terdistribusi bersifat sinkron, jadi satu tautan yang menurun kualitasnya bisa membuat banyak GPU yang sehat ikut menunggu.

Secara keseluruhan, peran ini kini mencakup fasilitas, sistem, dan jaringan. Orang yang hanya menguasai salah satunya akan salah membaca masalah yang bermula di bagian lain. Kombinasi itulah yang sulit dicari, dan peta jalan perangkat keras terus menaikkan standarnya.

## Berapa yang dibayar pasar untuk keahlian ini

Gaji menunjukkan seberapa besar pemberi kerja menghargai sebuah keahlian. Data AS dari Levels.fyi, median total kompensasi per Desember 2026:

| Peran | Median total kompensasi (AS) |
|---|---|
| Infrastructure Engineer | $146K |
| Data Center Design Engineer | $180K |
| Site Reliability Engineer (SRE) | $210K |

Total kompensasi mencakup gaji pokok, saham, dan bonus, jadi berbeda dari gaji pokok. Angkanya juga berbeda menurut lokasi, pemberi kerja, dan tingkat senioritas, dan data AS tidak menggambarkan pasar lain.

Peran yang menggabungkan infrastruktur, keandalan, dan pengetahuan pusat data dibayar tinggi, sebuah tanda bahwa pemberi kerja bersaing memperebutkan kelompok orang yang terbatas.

## Mengapa pasar membutuhkan standar sertifikasi

Dalam profesi yang masih muda dan tumbuh cepat, pemberi kerja dan kandidat sering tidak punya bahasa yang sama. Jabatan yang sama bisa berarti hal berbeda di penyedia cloud dan di operator colocation, dan kandidat dengan pengalaman nyata kadang tidak punya cara sederhana untuk menunjukkannya.

Standar sertifikasi membantu mengatasi masalah itu dengan tiga cara.

### Definisi bersama tentang pekerjaannya

Kerangka ujian yang baik menjelaskan apa saja yang sebenarnya dicakup profesi ini. NVIDIA-Certified Associate: AI Infrastructure and Operations (NCA-AIIO) adalah sertifikasi tingkat pemula dengan tiga domain:

| Domain | Bobot |
|---|---|
| AI Basics (dasar-dasar AI) | 38% |
| Infrastructure (infrastruktur) | 40% |
| Operations (operasi) | 22% |

Bahkan bagi yang tidak pernah mengikuti ujiannya, pembagian ini menunjukkan struktur pekerjaannya: sebagian pengetahuan AI, sebagian besar infrastruktur (perangkat keras, penskalaan, daya, pendinginan, persyaratan lokasi, dan jaringan untuk AI), dan sebagian operasi (pemantauan, penjadwal, metrik GPU, dan virtualisasi).

### Sinyal yang bisa dibaca pemberi kerja

Sertifikasi tidak menggantikan pengalaman, tetapi memberi tim rekrutmen titik awal. Bagi yang berpindah karier dari administrasi sistem, jaringan, DevOps, atau fasilitas, sinyal itu bisa sangat berarti.

### Jalur bagi yang belajar

Bagi yang baru masuk ke bidang ini, kerangka ujian berfungsi seperti peta: apa yang dipelajari lebih dulu, bagian mana yang paling layak diberi waktu, dan bagaimana memeriksa apakah Anda benar-benar memahaminya.

## Standar spesifik vendor dan netral vendor

Pasar membutuhkan kedua jenis standar.

**Sertifikasi spesifik vendor**, seperti NVIDIA NCA-AIIO dan jalur infrastruktur AI AMD, menguji pengetahuan yang terikat pada ekosistem tertentu: perangkat keras, tumpukan perangkat lunak, dan praktik operasionalnya. Kedalaman itu penting, karena klaster dibangun di atas platform tertentu.

**Standar netral vendor** berfokus pada hal yang sama bagi semua platform: daya dan pendinginan, kepadatan rak, konsep jaringan, pemantauan, dan operasi. Banyak insinyur akan bekerja dengan akselerator dari lebih dari satu vendor sepanjang kariernya, dan dasar-dasar itu ikut bersama mereka.

Jalur vendor memberi kedalaman. Fondasi netral vendor memberi mobilitas. Bersama-sama, keduanya membuat profesi ini lebih mudah dimasuki dan lebih mudah untuk direkrut.

> "Saya ingin generasi insinyur berikutnya punya pintu yang jelas menuju profesi ini, di mana pun mereka tinggal dan dari platform apa pun mereka mulai. Standar membuat itu mungkin. Standar memberi tahu insinyur muda apa yang harus dipelajari, dan menunjukkan kepada industri seperti apa kualitas yang baik. Jika kita ingin komputasi AI tumbuh di seluruh dunia, kita harus berinvestasi pada orang-orang yang akan membangun dan menjalankannya dengan keseriusan yang sama seperti kita berinvestasi pada chip dan daya listrik."
>
> Aidar Sabirov, Founder & CEO of ASG Compute

## Cara bersiap: urutan belajar yang praktis

Urutan sederhana sudah cukup efektif:

1. **Mulai dari dasar-dasar AI.** Kuasai istilahnya: pelatihan vs inferensi, GPU vs CPU, dan siklus hidup AI.
2. **Luangkan waktu paling banyak untuk infrastruktur.** Ini domain terbesar NCA-AIIO dengan bobot 40%, dan mencakup daya, pendinginan, persyaratan lokasi, dan jaringan untuk AI.
3. **Akhiri dengan operasi.** Pemantauan, orkestrasi dan penjadwal, metrik GPU, dan virtualisasi.
4. **Uji diri dalam kondisi ujian.** Latihan berbatas waktu menunjukkan domain mana yang paling lemah. Tinjau per domain dan ulangi.
5. **Tambahkan sudut pandang vendor kedua.** Jika Anda bekerja dengan akselerator AMD, atau berencana melakukannya, pelajari jalur infrastruktur AI AMD berdampingan dengan materi NVIDIA.

## Berlatih bersama ASG Academy

[ASG Academy](https://learn.asgcompute.com) adalah platform latihan praktis untuk infrastruktur AI dan pusat data GPU. Isinya meliputi:

- pelajaran untuk semua 22 topik
- 235 soal latihan
- 112 kartu hafalan
- ujian latihan 50 soal dalam 60 menit, dibagi 19/20/11 untuk tiga domain NCA-AIIO

ASG Academy juga memiliki jalur sertifikasi infrastruktur AI AMD, sehingga insinyur yang bekerja dengan akselerator AMD bisa bersiap dengan cara terstruktur yang sama.

Tim pusat data dan universitas yang ingin melatih satu kelompok dapat menulis ke [academy@asgcompute.com](mailto:academy@asgcompute.com).

ASG Academy adalah sumber pelatihan independen. ASG Academy tidak berafiliasi dengan NVIDIA atau AMD, serta tidak didukung atau disponsori oleh keduanya.

<aside class="more-articles" aria-labelledby="more-articles">
  <h2 id="more-articles">Lainnya dari ASG Academy</h2>
  <ul>
    <li>Mulai tahun ini dengan tulisan kami: <a href="/articles/new-year-2027/id/">Selamat Tahun Baru 2027, mari mulai dengan belajar</a>.</li>
  </ul>
</aside>
