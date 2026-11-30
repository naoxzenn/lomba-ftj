import { a as object, i as literal, n as array, o as string, r as discriminatedUnion, t as _enum } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/chat-types-f3C4LUZt.js
var images = {
	palace: "/images/solo-palace.webp",
	batik: "/images/solo-batik.webp",
	dancer: "/images/solo-dancer.webp"
};
var CATEGORIES = [
	"Semua",
	"Situs Bersejarah",
	"Eksotis & Budaya",
	"Ikon Kota & Edukasi",
	"Ruang Terbuka Hijau"
];
var heritageItems = [
	{
		id: "keraton",
		number: "01",
		title: "Keraton Kasunanan Surakarta",
		subtitle: "Di jantung kota, keagungan tetap bertahta.",
		name: "Keraton Kasunanan Surakarta",
		category: "Situs Bersejarah",
		tag: "ISTANA & WARISAN",
		district: "Pasar Kliwon",
		location: "Baluwarti, Pasar Kliwon",
		address: "Jl. Kamandungan, Baluwarti, Kec. Pasar Kliwon, Kota Surakarta, Jawa Tengah 57144",
		openingHours: "Senin - Kamis & Sabtu - Minggu 09.00 - 14.00 WIB (Jumat tutup; verifikasi agenda internal keraton)",
		year: "1745",
		mapUrl: "https://maps.google.com/?q=Keraton+Kasunanan+Surakarta",
		lat: -7.5742,
		lng: 110.8277,
		image: images.palace,
		summary: "Pusat peradaban Jawa dan dinasti Mataram Islam yang didirikan oleh Susuhunan Pakubuwono II.",
		description: "Di balik tembok keraton, kisah sebuah kota terus hidup.",
		story: "Didirikan oleh Pakubuwono II pada 1745 setelah perpindahan dari Kartasura, Keraton Kasunanan menjadi pusat tradisi, etika, dan kebudayaan Jawa di Surakarta. Tata ruang pelataran, Sasana Sewaka, Panggung Songgobuwono, dan deretan pusaka keraton menyimpan jejak panjang peradaban Mataram Islam yang tetap dijaga oleh keluarga keraton dan abdi dalem.",
		details: "Didirikan oleh Pakubuwono II pada 1745, Keraton Kasunanan menjadi pusat tradisi dan kebudayaan Jawa di Surakarta. Tata ruang, pendopo, dan pusaka keraton menyimpan jejak perjalanan panjang dinasti Mataram. Jelajahi kawasan Baluwarti dan rasakan kehidupan yang tumbuh di sekeliling istana. Akses ke bagian dalam mengikuti ketentuan pengelola dan agenda keraton."
	},
	{
		id: "mangkunegaran",
		number: "02",
		title: "Pura Mangkunegaran",
		subtitle: "Keanggunan pendopo, tempat seni dan tradisi bertemu.",
		name: "Pura Mangkunegaran",
		category: "Situs Bersejarah",
		tag: "ARSITEKTUR & TRADISI",
		district: "Banjarsari",
		location: "Keprabon, Banjarsari",
		address: "Jl. Ronggowarsito No.83, Keprabon, Kec. Banjarsari, Kota Surakarta, Jawa Tengah 57131",
		openingHours: "Setiap hari 08.30 - 14.30 WIB (verifikasi jadwal kunjungan resmi)",
		year: "1757",
		mapUrl: "https://maps.google.com/?q=Pura+Mangkunegaran+Surakarta",
		lat: -7.5673,
		lng: 110.8225,
		summary: "Istana kadipaten agung dengan Pendopo Ageng kayu jati terbesar tanpa paku.",
		description: "Keanggunan pendopo, tempat seni dan tradisi bertemu.",
		story: "Pura Mangkunegaran didirikan oleh Raden Mas Said (Pangeran Sambernyawa) setelah Perjanjian Salatiga tahun 1757. Istana ini memadukan keagungan arsitektur joglo Jawa dengan sentuhan Art Deco Eropa pada Pracima Tuin. Pendopo Ageng menjadi pusat pelestarian tari bedhaya, gamelan Kyai Kanyut Mesem, dan naskah kuno perpustakaan Rekso Pustoko.",
		details: "Pura Mangkunegaran merupakan kediaman keluarga Mangkunegaran yang didirikan pada 1757. Pendopo Ageng dengan arsitektur joglo, koleksi benda bersejarah, dan tradisi tari istana memperlihatkan kekayaan budaya Jawa. Kunjungan ke area tertentu mengikuti pendampingan dan aturan pengelola."
	},
	{
		id: "vastenburg",
		number: "03",
		title: "Benteng Vastenburg",
		subtitle: "Lapisan sejarah di tengah denyut kota masa kini.",
		name: "Benteng Vastenburg",
		category: "Situs Bersejarah",
		tag: "JEJAK KOLONIAL",
		district: "Pasar Kliwon",
		location: "Kedung Lumbu, Pasar Kliwon",
		address: "Jl. Mayor Sunaryo, Kedung Lumbu, Kec. Pasar Kliwon, Kota Surakarta, Jawa Tengah 57113",
		openingHours: "Area publik luar 24 jam (pemanfaatan pelataran acara mengikuti jadwal dinas kebudayaan)",
		year: "Abad ke-18 (1745)",
		mapUrl: "https://maps.google.com/?q=Benteng+Vastenburg+Surakarta",
		lat: -7.5703,
		lng: 110.829,
		summary: "Benteng pertahanan militer Belanda era Gubernur Jenderal Baron van Imhoff.",
		description: "Lapisan sejarah di tengah denyut kota masa kini.",
		story: "Benteng Vastenburg didirikan mulai tahun 1745 atas perintah Gubernur Jenderal Baron van Imhoff untuk mengawasi kekuasaan keraton. Memiliki dinding bata kokoh dengan bastion sudut, benteng ini kini menjadi ruang publik terbuka untuk festival seni tahunan seperti Solo International Performing Arts (SIPA) dan perhelatan budaya kontemporer.",
		details: "Benteng Vastenburg merupakan peninggalan kolonial di pusat Surakarta. Gerbang dan dinding pertahanannya menjadi saksi hubungan antara kekuasaan kolonial, keraton, dan masyarakat kota. Kawasan sekitarnya kini terhubung dengan kehidupan publik dan berbagai kegiatan budaya."
	},
	{
		id: "museum",
		number: "04",
		title: "Museum Radya Pustaka",
		subtitle: "Naskah, arca, dan pusaka yang menjaga ingatan Solo.",
		name: "Museum Radya Pustaka",
		category: "Situs Bersejarah",
		tag: "PUSAKA & PENGETAHUAN",
		district: "Laweyan",
		location: "Sriwedari, Laweyan",
		address: "Jl. Slamet Riyadi No.275, Sriwedari, Kec. Laweyan, Kota Surakarta, Jawa Tengah 57141",
		openingHours: "Selasa - Minggu 09.00 - 15.00 WIB (Senin tutup; verifikasi pengelola museum)",
		year: "1890",
		mapUrl: "https://maps.google.com/?q=Museum+Radya+Pustaka+Surakarta",
		lat: -7.566,
		lng: 110.8162,
		summary: "Museum tertua di Indonesia yang menyimpan koleksi naskah kuno, wayang, dan arca perunggu.",
		description: "Naskah, arca, dan pusaka yang menjaga ingatan Solo.",
		story: "Didirikan pada 28 Oktober 1890 oleh KRA Sosrodiningrat IV, Radya Pustaka memegang predikat museum tertua di Nusantara. Di dalamnya tersimpan manuskrip sastra Jawa karya pujangga Ranggawarsita, arca batu Candi Hindu-Buddha, canthik perahu Rajamala, dan aneka pusaka kerajaan yang menjadi rujukan peneliti kebudayaan dunia.",
		details: "Didirikan pada 1890, Radya Pustaka adalah salah satu museum tertua di Indonesia. Koleksinya mencakup manuskrip Jawa, wayang, arca, dan benda tradisional. Sebuah ruang untuk memahami Solo melalui pengetahuan, karya seni, dan warisan tertulisnya."
	},
	{
		id: "laweyan",
		number: "05",
		title: "Kampung Batik Laweyan",
		subtitle: "Setiap gores canting menyimpan cerita lintas generasi.",
		name: "Kampung Batik Laweyan",
		category: "Eksotis & Budaya",
		tag: "KAMPUNG & KRIYA",
		district: "Laweyan",
		location: "Laweyan, Surakarta",
		address: "Jl. Dr. Rajiman No.521, Laweyan, Kec. Laweyan, Kota Surakarta, Jawa Tengah 57148",
		openingHours: "Sentra galeri & workshop 08.00 - 20.00 WIB (kawasan lorong terbuka setiap saat)",
		year: "Tradisi abad ke-14",
		mapUrl: "https://maps.google.com/?q=Kampung+Batik+Laweyan+Surakarta",
		lat: -7.572,
		lng: 110.7975,
		image: images.batik,
		summary: "Kampung saudagar batik legendaris dengan arsitektur perpaduan Jawa, Eropa, dan Tionghoa.",
		description: "Setiap gores canting menyimpan cerita lintas generasi.",
		story: "Laweyan telah menjadi pusat kriya kapas dan sandang sejak era Kyai Ageng Henis pada abad ke-16. Lorong sempit berdinding tinggi (beteng) menyembunyikan rumah megah saudagar batik masa lalu dengan arsitektur Indisch. Di sini pengunjung dapat melihat langsung proses membatik canting malam hingga pewarnaan alami di bengkel tradisi.",
		details: "Lorong-lorong Laweyan mempertemukan rumah saudagar, bengkel batik, dan kehidupan kampung yang khas. Tradisi batik tumbuh bersama jaringan perdagangan dan keluarga perajin. Temukan proses membatik, berbincang dengan pembuatnya, dan nikmati detail arsitektur di sepanjang jalan kampung."
	},
	{
		id: "kauman",
		number: "06",
		title: "Kawasan Kauman",
		subtitle: "Lorong kecil, rumah tua, dan kehangatan yang tak berubah.",
		name: "Kawasan Kauman",
		category: "Eksotis & Budaya",
		tag: "LORONG & KEHIDUPAN",
		district: "Pasar Kliwon",
		location: "Kauman, Pasar Kliwon",
		address: "Jl. Trisula, Kauman, Kec. Pasar Kliwon, Kota Surakarta, Jawa Tengah 57112",
		openingHours: "Sentra butik batik 09.00 - 18.00 WIB (kawasan perkampungan terbuka setiap hari)",
		year: "Warisan era Mataram",
		mapUrl: "https://maps.google.com/?q=Kampung+Batik+Kauman+Surakarta",
		lat: -7.5731,
		lng: 110.8248,
		summary: "Pemukiman santri dan abdi dalem pembuat batik halus pakem Keraton Kasunanan.",
		description: "Lorong kecil, rumah tua, dan kehangatan yang tak berubah.",
		story: "Kawasan Kauman berdekatan langsung dengan Masjid Agung Keraton Surakarta. Pada masa lampau, warganya yang terdiri dari ulama dan abdi dalem pamethakan memproduksi batik bermotif klasik yang digunakan kerabat istana. Karakter batiknya menonjolkan kerapian teknik canting halus dengan dominasi warna sogan gelap yang anggun.",
		details: "Kampung Kauman berada dekat Masjid Agung dan Keraton Kasunanan. Kawasan ini dikenal melalui warisan batik, rumah bersejarah, serta kehidupan masyarakat yang erat dengan tradisi keraton. Berjalan kaki menjadi cara yang menyenangkan untuk mengenali detailnya."
	},
	{
		id: "batik",
		number: "07",
		title: "Batik Klasik Solo",
		subtitle: "Parang, kawung, dan sogan: bahasa yang ditulis di atas kain.",
		name: "Batik Klasik Solo",
		category: "Eksotis & Budaya",
		tag: "MOTIF & MAKNA",
		district: "Laweyan & Pasar Kliwon",
		location: "Laweyan & Kauman",
		address: "Sentra Batik Laweyan & Kauman, Kota Surakarta, Jawa Tengah",
		openingHours: "Galeri kriya batik 09.00 - 17.00 WIB (workshop batik tulis reservasi via sanggar)",
		year: "Warisan Kemanusiaan UNESCO",
		mapUrl: "https://maps.google.com/?q=Sentra+Batik+Klasik+Surakarta",
		lat: -7.5721,
		lng: 110.7985,
		image: images.batik,
		summary: "Filsafat visual Jawa bernuansa sogan keemasan yang sarat doa dan simbol keteraturan hidup.",
		description: "Parang, kawung, dan sogan: bahasa yang ditulis di atas kain.",
		story: "Batik klasik Surakarta diakui dunia melalui kekhasan warna sogan cokelat tanah dan latar krem kekuningan. Setiap motif memuat filosofi mendalam: Parang Rusak melambangkan tekad tak kenal menyerah, Sido Asih menyiratkan kasih sayang timbal balik, dan Truntum mengajarkan cinta yang mekar kembali setelah masa duka.",
		details: "Batik klasik Solo dikenal dengan warna sogan dan motif penuh makna. Parang, kawung, dan sidomukti hadir sebagai bahasa visual tentang harapan, keseimbangan, dan kehidupan. Teknik batik tulis memerlukan ketelitian, kesabaran, dan pengetahuan yang diwariskan antargenerasi."
	},
	{
		id: "seni",
		number: "08",
		title: "Seni Pertunjukan & Karawitan",
		subtitle: "Gerak yang bercerita. Bunyi yang menyentuh jiwa.",
		name: "Seni Pertunjukan & Karawitan",
		category: "Eksotis & Budaya",
		tag: "GERAK & BUNYI",
		district: "Jebres & Banjarsari",
		location: "Surakarta",
		address: "ISI Surakarta, Jl. Ki Hadjar Dewantara No.19, Kentingan, Kec. Jebres, Kota Surakarta, Jawa Tengah 57126",
		openingHours: "Mengikuti jadwal pementasan sanggar, kampus seni, dan perhelatan malam budaya",
		year: "Tradisi lestari",
		mapUrl: "https://maps.google.com/?q=Institut+Seni+Indonesia+Surakarta",
		lat: -7.5564,
		lng: 110.8484,
		image: images.dancer,
		summary: "Irama gamelan laras pelog-slendro, tari bedhaya istana, dan wayang orang Sriwedari.",
		description: "Gerak yang bercerita. Bunyi yang menyentuh jiwa.",
		story: "Seni pertunjukan di Surakarta merupakan puncak kehalusan budi rasa orang Jawa. Mulai dari pementasan Wayang Orang Sriwedari yang telah dipentaskan lebih dari seratus tahun, tari klasik Bedhaya Ketawang yang sakral di keraton, hingga eksplorasi karawitan kontemporer di kampus seni ISI Surakarta.",
		details: "Tari klasik, wayang, dan karawitan membentuk denyut kebudayaan Surakarta. Suara gamelan serta gerak penari menyatukan ketelitian, rasa, dan filosofi Jawa. Tradisi ini terus hidup di keraton, sanggar, ruang pendidikan, dan panggung masyarakat. Jadwal pertunjukan mengikuti agenda masing-masing tempat."
	},
	{
		id: "sheikh-zayed",
		number: "09",
		title: "Masjid Raya Sheikh Zayed",
		subtitle: "Simbol persahabatan bangsa dan kemegahan arsitektur Islam modern.",
		name: "Masjid Raya Sheikh Zayed",
		category: "Ikon Kota & Edukasi",
		tag: "IKON & RELIGI",
		district: "Banjarsari",
		location: "Gilingan, Banjarsari",
		address: "Jl. Ahmad Yani No.128, Gilingan, Kec. Banjarsari, Kota Surakarta, Jawa Tengah 57134",
		openingHours: "Setiap hari 04.00 - 21.00 WIB (verifikasi saat waktu salat berjamaah)",
		year: "2022",
		mapUrl: "https://maps.google.com/?q=Masjid+Raya+Sheikh+Zayed+Solo",
		lat: -7.5563,
		lng: 110.8176,
		summary: "Replika megah Sheikh Zayed Grand Mosque Abu Dhabi dengan sentuhan motif batik Solo.",
		description: "Kemegahan marmer putih dan kubah agung di jantung Solo utara.",
		story: "Masjid Raya Sheikh Zayed Surakarta merupakan hadiah kenegaraan dari Presiden Uni Emirat Arab Sheikh Mohamed bin Zayed Al Nahyan kepada Indonesia. Bangunan megah berkapasitas ribuan jemaah ini dihiasi marmer Italia, kubah bertingkat, serta ornamen motif batik kawung pada lantai marmer dan karpet saf, menjadikannya ikon arsitektur religi terkemuka di Jawa Tengah.",
		details: "Masjid Raya Sheikh Zayed Surakarta diresmikan pada November 2022 sebagai miniatur dari Sheikh Zayed Grand Mosque Abu Dhabi. Bangunan ini memiliki 4 menara setinggi 75 meter dan kubah utama yang anggun. Terbuka untuk umum bagi jamaah ibadah dan wisatawan religi dengan memperhatikan adab berpakaian sopan dan tertib."
	},
	{
		id: "manahan",
		number: "10",
		title: "Stadion Manahan",
		subtitle: "Pusat kebugaran publik, gelanggang olahraga, dan pentas berstandar internasional.",
		name: "Stadion Manahan",
		category: "Ikon Kota & Edukasi",
		tag: "OLAHRAGA & GAYA HIDUP",
		district: "Banjarsari",
		location: "Manahan, Banjarsari",
		address: "Jl. Adi Sucipto No.1, Manahan, Kec. Banjarsari, Kota Surakarta, Jawa Tengah 57139",
		openingHours: "Jogging track luar setiap hari 05.30 - 21.00 WIB (area stadion utama saat laga resmi)",
		year: "1998 (Revitalisasi 2020)",
		mapUrl: "https://maps.google.com/?q=Stadion+Manahan+Surakarta",
		lat: -7.5548,
		lng: 110.8086,
		summary: "Gelanggang olahraga megah berstandar FIFA dengan lintasan lari publik dan kawasan hijau.",
		description: "Denyut gaya hidup sehat warga Solo dari subuh hingga senja.",
		story: "Diresmikan pertama kali pada tahun 1998 dan selesai direvitalisasi berstandar FIFA pada 2020, Stadion Manahan dijuluki sebagai Gelora Bung Karno mini. Kompleks seluas 17 hektare ini menjadi ruang interaksi sosial warga untuk jogging, bersepeda, senam, hingga penyelenggaraan turnamen Piala Dunia U-17.",
		details: "Kawasan Stadion Manahan menyediakan jogging track berkanopi, lapangan tenis, kolam renang, dan velodrome. Area luarnya menjadi ruang terbuka favorit warga Surakarta untuk berolahraga pagi dan sore hari."
	},
	{
		id: "tahir-museum",
		number: "11",
		title: "Tahir Solo Museum",
		subtitle: "Ruang kurasi modern sains, kesehatan, dan pameran interaktif kota.",
		name: "Tahir Solo Museum",
		category: "Ikon Kota & Edukasi",
		tag: "EDUKASI & SAINS",
		district: "Jebres",
		location: "Kentingan, Jebres",
		address: "Kawasan Kentingan, Kec. Jebres, Kota Surakarta, Jawa Tengah 57126",
		openingHours: "Selasa - Minggu 09.00 - 16.00 WIB (verifikasi operasional museum dan reservasi)",
		year: "2023",
		mapUrl: "https://maps.google.com/?q=Tahir+Solo+Museum+Surakarta",
		lat: -7.5565,
		lng: 110.8481,
		summary: "Destinasi edukasi sains dan teknologi medis modern di timur Surakarta.",
		description: "Pusat pengetahuan interaktif yang memperluas cakrawala generasi muda.",
		story: "Tahir Solo Museum memperkaya lanskap museum di Surakarta dengan fokus edukasi kesehatan, sains manusia, dan perkembangan peradaban modern. Berdampingan dengan kawasan akademis Jebres, museum ini dirancang ramah keluarga dan pelajar dengan instalasi multimedia terintegrasi.",
		details: "Museum edukasi ini melengkapi ekosistem cagar budaya Solo melalui pendekatan pembelajaran sains interaktif. Pengunjung dapat mengeksplorasi pameran anatomi tubuh, teknologi kedokteran, serta sejarah kontribusi tokoh-tokoh kesehatan bangsa."
	},
	{
		id: "techno-park",
		number: "12",
		title: "Solo Techno Park",
		subtitle: "Kawasan inovasi digital, vokasi teknologi, dan inkubasi wirausaha kreatif.",
		name: "Solo Techno Park",
		category: "Ikon Kota & Edukasi",
		tag: "INOVASI & TEKNOLOGI",
		district: "Jebres",
		location: "Kentingan, Jebres",
		address: "Jl. Ki Hadjar Dewantara No.19 R, Kentingan, Kec. Jebres, Kota Surakarta, Jawa Tengah 57126",
		openingHours: "Senin - Jumat 08.00 - 17.00 WIB (coworking & event space sesuai jadwal kegiatan)",
		year: "2009 (Revitalisasi 2023)",
		mapUrl: "https://maps.google.com/?q=Solo+Techno+Park",
		lat: -7.5558,
		lng: 110.8488,
		summary: "Sentra sains dan teknologi terpadu yang memadukan talenta digital, industri, dan startup.",
		description: "Jantung transformasi talenta digital dan masa depan industri kreatif Surakarta.",
		story: "Solo Techno Park (STP) bertransformasi menjadi hub teknologi dan pusat inkubasi talenta digital di Jawa Tengah. Dilengkapi fasilitas Oil & Gas Academy, Cyber Security Center, Game & Animation Studio, dan kolaborasi dengan raksasa teknologi global, STP membuktikan Solo terus melangkah maju tanpa melupakan jati diri budayanya.",
		details: "Berdiri di area strategis Jebres seluas puluhan hektare, STP menyediakan ruang kerja bersama (coworking space), aula pameran teknologi, inkubator startup rintisan, serta balai latihan keterampilan industri manufaktur modern."
	},
	{
		id: "balekambang",
		number: "13",
		title: "Taman Balekambang",
		subtitle: "Taman botani bersejarah peninggalan Mangkunegaran dengan skywalk hijau.",
		name: "Taman Balekambang",
		category: "Ruang Terbuka Hijau",
		tag: "TAMAN & BOTANI",
		district: "Banjarsari",
		location: "Manahan, Banjarsari",
		address: "Jl. Balekambang No.1, Manahan, Kec. Banjarsari, Kota Surakarta, Jawa Tengah 57139",
		openingHours: "Setiap hari 06.00 - 17.00 WIB (verifikasi kuota reservasi akhir pekan)",
		year: "1921 (Revitalisasi 2024)",
		mapUrl: "https://maps.google.com/?q=Taman+Balekambang+Surakarta",
		lat: -7.5527,
		lng: 110.808,
		summary: "Taman rimbun era KGPAA Mangkunegara VII dengan pepohonan berusia ratusan tahun dan danau buatan.",
		description: "Oase hijau pangeran Mataram yang bertransformasi menjadi ruang ekologi modern.",
		story: "Dibangun pada tahun 1921 oleh KGPAA Mangkunegara VII sebagai wujud cinta kepada kedua putrinya, Partini dan Partinah (Partini Tuin dan Partinah Bosch). Taman seluas hampir 10 hektare ini memiliki koleksi pohon langka beringin putih, rusa jinak yang berkeliaran bebas, kolam perahu, dan kini dilengkapi skywalk kanopi kayu berkelas dunia.",
		details: "Taman Balekambang memadukan konservasi hutan kota, danau buatan, dan gedung kesenian pertunjukan kethoprak. Suasananya yang teduh menjadikannya tempat ideal untuk beristirahat, piknik keluarga, dan menghirup udara segar di tengah kota."
	},
	{
		id: "sriwedari",
		number: "14",
		title: "Taman Sriwedari",
		subtitle: "Kawasan hiburan rakyat, ruang publik legendaris, dan panggung kesenian tradisi.",
		name: "Taman Sriwedari",
		category: "Ruang Terbuka Hijau",
		tag: "TAMAN & SENI RAKYAT",
		district: "Laweyan",
		location: "Sriwedari, Laweyan",
		address: "Jl. Slamet Riyadi No.275, Sriwedari, Kec. Laweyan, Kota Surakarta, Jawa Tengah 57141",
		openingHours: "Ruang luar 24 jam (gedung wayang orang mengikuti jam pertunjukan malam)",
		year: "1899",
		mapUrl: "https://maps.google.com/?q=Taman+Sriwedari+Surakarta",
		lat: -7.5661,
		lng: 110.8163,
		summary: "Taman rekreasi legendaris era Pakubuwono X dengan Gedung Wayang Orang Sriwedari.",
		description: "Halaman sejarah kebudayaan dan ruang temu warga di koridor Slamet Riyadi.",
		story: "Taman Sriwedari dibangun oleh Pakubuwono X pada tahun 1899 dengan mengambil inspirasi dari cerita taman surga Kebun Sriwedari. Dahulu menjadi lokasi penyelenggaraan Pekan Olahraga Nasional (PON) pertama pada 1948. Taman ini menyatukan pepohonan rindang dengan denyut kesenian rakyat Wayang Orang Sriwedari yang legendaris.",
		details: "Terletak di poros utama kota Surakarta, Sriwedari menyajikan ruang terbuka yang luas diapit oleh Museum Radya Pustaka dan Gedung Wayang Orang. Menjadi tempat santai warga kota untuk menikmati sore di bawah naungan pohon peneduh."
	},
	{
		id: "cerdas-jebres",
		number: "15",
		title: "Taman Cerdas Jebres",
		subtitle: "Taman tematik ramah anak dengan patung tokoh pewayangan dan ruang literasi.",
		name: "Taman Cerdas Jebres",
		category: "Ruang Terbuka Hijau",
		tag: "TAMAN & RAMAH ANAK",
		district: "Jebres",
		location: "Jebres, Surakarta",
		address: "Jl. Ki Hajar Dewantara RT 02 / RW 25, Jebres, Kec. Jebres, Kota Surakarta, Jawa Tengah 57126",
		openingHours: "Setiap hari 07.00 - 21.00 WIB (gratis untuk masyarakat umum)",
		year: "2014",
		mapUrl: "https://maps.google.com/?q=Taman+Cerdas+Jebres+Surakarta",
		lat: -7.556,
		lng: 110.8498,
		summary: "Taman edukasi publik dengan patung pewayangan raksasa, perpustakaan, dan arena bermain.",
		description: "Ruang terbuka hijau interaktif sarat nilai edukasi budaya untuk anak dan keluarga.",
		story: "Taman Cerdas Jebres menghadirkan konsep ruang terbuka hijau ramah anak dengan dekorasi relief sejarah serta patung tokoh pewayangan Nusantara seperti Bima, Gatotkaca, dan para punakawan. Di dalamnya terdapat perpustakaan mini, gedung serbaguna, dan taman bermain terbuka yang asri.",
		details: "Terletak di dekat kawasan universitas UNS, taman ini ramai dikunjungi keluarga untuk berolahraga ringan, membaca buku di gazebo taman, dan mengenalkan karakter wayang Jawa kepada generasi muda dalam suasana rekreasi santai."
	},
	{
		id: "tirtonadi",
		number: "16",
		title: "Taman Tirtonadi",
		subtitle: "Ruang hijau tepian kali Pepe dengan bendungan karet dan jembatan kaca ikonik.",
		name: "Taman Tirtonadi",
		category: "Ruang Terbuka Hijau",
		tag: "TAMAN & SUNGAI",
		district: "Banjarsari",
		location: "Gilingan, Banjarsari",
		address: "Jl. Ahmad Yani, Gilingan, Kec. Banjarsari, Kota Surakarta, Jawa Tengah 57134",
		openingHours: "Setiap hari 06.00 - 22.00 WIB (verifikasi lampu hias malam dan jembatan kaca)",
		year: "2019",
		mapUrl: "https://maps.google.com/?q=Taman+Bendung+Tirtonadi+Solo",
		lat: -7.5566,
		lng: 110.8202,
		summary: "Taman rekreasi air dan ruang terbuka hijau di titik pertemuan Kali Gajah Putih dan Kali Pepe.",
		description: "Kawasan tepian air kota yang sejuk dengan lanskap jembatan pejalan kaki modern.",
		story: "Taman Bendung Tirtonadi merupakan hasil restorasi daerah aliran sungai Kali Pepe di seberang Terminal Tirtonadi. Mengintegrasikan fungsi pengendali banjir dengan ruang rekreasi publik, taman ini memiliki dermaga perahu hias, jembatan kaca melintang sungai, dan pedestrian asri yang indah untuk jalan santai saat senja.",
		details: "Kawasan taman tepi sungai ini menghadirkan angin sejuk dengan tata lampu estetik di malam hari. Titik favorit warga untuk menikmati panorama sungai kota Solo yang bersih, berfoto di jembatan kaca, dan bersantai menikmati senja."
	}
];
function filterHeritage(category) {
	return category === "Semua" ? heritageItems : heritageItems.filter((item) => item.category === category);
}
var openingTimings = {
	zoom: 950,
	bloom: 450,
	reveal: 1e3,
	complete: 1750
};
var SearchModeSchema = _enum([
	"knowledge",
	"search",
	"mixed"
]);
var RecommendationSchema = object({
	/** Nama tempat / kegiatan */
	name: string(),
	/** Deskripsi singkat satu–dua kalimat */
	description: string(),
	/** Lokasi jika tersedia */
	location: string().optional(),
	/** Kategori: Situs Bersejarah, Eksotis & Budaya, Kuliner, Hiburan, dsb. */
	category: string(),
	/** URL sumber web jika dari Search Grounding */
	sourceUrl: string().url().optional(),
	/**
	* ID yang cocok dengan heritageItems dari heritage.ts.
	* Hanya diisi jika tempat ini PERSIS sama dengan salah satu item editorial.
	*/
	heritageId: _enum([
		"keraton",
		"mangkunegaran",
		"vastenburg",
		"museum",
		"laweyan",
		"kauman",
		"batik",
		"seni"
	]).optional()
});
var SourceSchema = object({
	title: string(),
	url: string().url()
});
var SvaraResponseSchema = object({
	/** Narasi jawaban utama chatbot */
	message: string(),
	/** Mode pencarian yang digunakan */
	mode: SearchModeSchema,
	/** Daftar rekomendasi tempat / aktivitas (opsional) */
	recommendations: array(RecommendationSchema).default([]),
	/** Sumber dari Google Search Grounding (opsional) */
	sources: array(SourceSchema).default([])
});
/** Satu item riwayat percakapan (hanya disimpan sementara di client) */
var MessageHistoryItemSchema = object({
	role: _enum(["user", "model"]),
	text: string()
});
var AskSvaraRequestSchema = object({
	/** Pesan terbaru dari pengguna */
	message: string().min(1, "Pesan tidak boleh kosong").max(500, "Pesan terlalu panjang — maksimal 500 karakter"),
	/** Riwayat percakapan sebelumnya, disimpan sementara di client */
	history: array(MessageHistoryItemSchema).max(20).default([])
});
discriminatedUnion("ok", [object({
	ok: literal(true),
	data: SvaraResponseSchema
}), object({
	ok: literal(false),
	error: string()
})]);
//#endregion
export { filterHeritage as a, openingTimings as c, SvaraResponseSchema as i, CATEGORIES as n, heritageItems as o, RecommendationSchema as r, images as s, AskSvaraRequestSchema as t };
