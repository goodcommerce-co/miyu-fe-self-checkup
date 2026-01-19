window.App = window.App || {};

App.data = [
	{
		id: 1,
		type: "mood",
		label: "aku dan moodku",
		card: "images/kartu-mood.png",
		test: [
			{
				image: "images/mood-1.png",
				text: "Mood keseharianku terasa stabil",
			},
			{
				image: "images/mood-2.png",
				text: "Aku cenderung menyadari emosi apa yang sedang ku alami",
			},
			{
				image: "images/mood-3.png",
				text: "Aku menyadari perubahan emosiku",
			},
			{
				image: "images/mood-4.png",
				text: "Aku memahami alasan emosi yang intens itu muncul",
			},
			{
				image: "images/mood-5.png",
				text: "Cenderung merasa tenang menghadapi apa yang terjadi di sekitarku",
			},
		],
		result: [
			{
				name: "zona genting",
				start_range: 5,
				end_range: 10,
				image: "images/mood-genting.png",
				card: "images/kartu-genting.png",
				badge: "images/badge-genting.png",
				description: `
					Pada skor ini, kamu nampaknya:<br>
					- Merasa mood mudah berubah atau tidak stabil<br>
					- Kesulitan mengenali apa yang sedang kamu rasakan<br>
					- Jarang menyadari perubahan emosi sebelum emosi itu menjadi intens<br>
					- Kurang memahami pemicu emosi kuat yang muncul<br>
					- Cenderung sulit merasa tenang ketika menghadapi situasi sehari-hari<br>
					<br>
					Kondisi ini dapat membuat hari terasa berat atau melelahkan.<br>
					Ini bukan kelemahan, tetapi sinyal bahwa emosimu membutuhkan dukungan dan ruang aman untuk diproses.<br>
					<br>
					Kamu tidak harus memikul semuanya sendiri. Berbicara dengan profesional kesehatan mental dapat:<br>
					- Membantu memahami pola emosimu<br>
					- Menemukan akar emosinya<br>
					- Membangun strategi regulasi yang lebih nyaman<br>
					- Memberi tempat aman untuk mengekspresikan apa yang kamu rasakan<br>
					Mencari bantuan bukan tanda bahwa kamu gagal tapi tanda bahwa kamu peduli pada dirimu sendiri.
				`,
			},
			{
				name: "zona ambang",
				start_range: 11,
				end_range: 17,
				image: "images/mood-ambang.png",
				card: "images/kartu-ambang.png",
				badge: "images/badge-ambang.png",
				description: `
					Pada rentang ini, kamu nampak:<br>
					- Kadang stabil, kadang mudah terdampak kondisi sekitar<br>
					- Bisa mengenali emosi tetapi tidak selalu tahu penyebabnya<br>
					- Menyadari perubahan emosimu namun belum konsisten<br>
					- Memahami beberapa emosi intens tapi kadang bingung<br>
					- Tidak selalu merasa tenang menghadapi situasi sehari-hari<br>
					<br>
					Ini kondisi yang normal, terutama jika kamu sedang mengalami tekanan pekerjaan, perubahan hidup, kelelahan, atau dinamika hubungan<br>
					<br>
					Kesimpulannya,<br>
					Zona ini mengajakmu untuk memperlambat langkah dan memberi ruang bagi diri sendiri.<br>
					Cobalah mengenali pola mood harian, memberi jeda sebelum merespons sesuatu, journaling ringan, atau berbicara dengan seseorang yang kamu percaya.<br>
					<br>
					Kamu tidak “buruk", kamu hanya sedang butuh lebih banyak ruang untuk memproses emosi
				`,
			},
			{
				name: "zona aman",
				start_range: 18,
				end_range: 25,
				image: "images/mood-aman.png",
				card: "images/kartu-aman.png",
				badge: "images/badge-aman.png",
				description: `
					Skor di rentang ini menunjukkan bahwa kamu:<br>
					- Memiliki mood yang cukup stabil dalam keseharian<br>
					- Mampu mengenali apa yang kamu rasakan<br>
					- Menyadari perubahan emosi secara halus<br>
					- Mampu memahami alasan munculnya emosi yang kuat<br>
					- Cenderung tenang menghadapi situasi sekitar<br>
					<br>
					Ini menandakan kesadaran emosional (emotional awareness) dan regulasi emosi yang baik. Kamu bukan hanya “merasakan emosi”, tetapi juga “mengerti dan memprosesnya” dengan cara yang sehat.<br>
					<br>
					Kesimpulannya,<br>
					Kamu memiliki fondasi emosional yang baik. Pertahankan kebiasaan yang membantu kamu tetap stabil, misalnya istirahat cukup, refleksi diri, journaling, berbicara dengan orang yang aman, atau membuat ruang untuk merasakan sebelum merespons
				`,
			},
		],
	},
	{
		id: 2,
		type: "pikiran",
		label: "aku dan pikiranku",
		card: "images/kartu-pikiran.png",
		test: [
			{
				image: "images/pikiran-1.png",
				text: "Pikiranku cenderung terasa penuh",
			},
			{
				image: "images/pikiran-2.png",
				text: "Aku cenderung enggan mengelola fokusku ketika kelelahan",
			},
			{
				image: "images/pikiran-3.png",
				text: "Tekanan dari tugas atau tanggung jawab terasa cukup memengaruhi pikiranku",
			},
			{
				image: "images/pikiran-4.png",
				text: "Aku kesulitan menemukan cara untuk menenangkan diri di tengah kesibukan",
			},
			{
				image: "images/pikiran-5.png",
				text: "Akhir-akhir ini ritme kegiatan terasa menekan",
			},
		],
		result: [
			{
				name: "zona aman",
				start_range: 5,
				end_range: 10,
				image: "images/pikiran-aman.png",
				card: "images/kartu-aman.png",
				badge: "images/badge-aman.png",
				description: `
					Pikiranmu berada dalam kondisi yang relatif ringan dan adaptif.<br>
					- Jarang merasa kepalanya penuh<br>
					- Tidak terlalu terdampak oleh tekanan tugas<br>
					- Masih bisa mengelola fokus meski sedang lelah<br>
					- Memiliki cara yang cukup efektif untuk menenangkan diri<br>
					- Ritme kegiatanmu terasa relatif ringan<br>
					<br>
					Artinya, keseharianmu berada pada level stres yang wajar, dan pikiranmu cukup mampu beristirahat di antara aktivitas.<br>
					<br>
					Kamu memiliki keseimbangan yang baik antara tuntutan dan kapasitas diri. Pertahankan cara-cara yang membantu kamu menjaga fokus, seperti istirahat sejenak, mengelola prioritas, atau menjaga ritme kerja yang tidak terlalu memforsir diri.
				`,
			},
			{
				name: "zona ambang",
				start_range: 11,
				end_range: 17,
				image: "images/pikiran-ambang.png",
				card: "images/kartu-ambang.png",
				badge: "images/badge-ambang.png",
				description: `
					Pikiranmu mulai terasa penuh, dan tekanan harian mulai memengaruhimu lebih dari biasanya. Kamu nampak:<br>
					- Lebih mudah merasa pikiran penuh<br>
					- Kesulitan mengelola fokus terutama ketika lelah<br>
					- Merasakan tekanan dari tanggung jawab sehari-hari<br>
					- Lebih sering merasa sulit menenangkan diri<br>
					- Merasa cukup tertekan dengan ritme kegiatan<br>
					<br>
					Ini sinyal bahwa pikiranmu bekerja lebih keras dari biasanya.<br>
					Belum tentu berbahaya, tetapi perlu kamu perhatikan supaya tidak menumpuk menjadi stres yang lebih berat.<br>
					<br>
					Cobalah mulai memberi jeda di tengah hari, mengatur ulang ekspektasi diri, atau mencari cara yang sesuai bagimu untuk menenangkan diri.<br>
					<br>
					Kamu tidak “lemah”, kamu hanya sedang membawa banyak beban pikiran.
				`,
			},
			{
				name: "zona genting",
				start_range: 18,
				end_range: 25,
				image: "images/pikiran-genting.png",
				card: "images/kartu-genting.png",
				badge: "images/badge-genting.png",
				description: `
					Pikiranmu sedang berada dalam kondisi penuh atau kelelahan, dan tekanan harian terasa berat. Hal ini nampak dari kamu:<br>
					- Hampir selalu merasa pikiran penuh<br>
					- Cenderung kesulitan mempertahankan fokus terutama ketika lelah<br>
					- Sering terdampak oleh tuntutan atau tanggung jawab<br>
					- Cenderung sulit menemukan cara untuk menenangkan diri<br>
					- Ritme hidup terasa menekan<br>
					<br>
					Kondisi ini dapat membuat kamu merasa cepat lelah secara mental, sulit mengambil keputusan karena kurang punya ruang untuk berpikir jernih.<br>
					<br>
					Kesimpulannya,<br>
					Kamu sedang memikul banyak hal, mungkin lebih dari yang terlihat.<br>
					Mencari dukungan dapat membantu kamu mendapatkan perspektif baru, merapikan beban pikiran, dan menemukan cara yang lebih ringan untuk menjalani hari.<br>
					<br>
					Dukungan profesional bisa menjadi tempat aman untuk menata ulang semua tekanan yang kamu bawa dan itu bukan berarti kamu gagal tapi bentuk atau caramu merawat diri.
				`,
			},
		],
	},
	{
		id: 3,
		type: "tubuh",
		label: "aku dan tubuhku",
		card: "images/kartu-tubuh.png",
		test: [
			{
				image: "images/tubuh-1.png",
				text: "Ketersediaan energi harianku cukup stabil",
			},
			{
				image: "images/tubuh-2.png",
				text: "Aku menyadari ketika tubuhku mulai Lelah",
			},
			{
				image: "images/tubuh-3.png",
				text: "Akhir-akhir ini kualitas tidurku cukup baik",
			},
			{
				image: "images/tubuh-4.png",
				text: "Belakangan ini tubuhku terasa nyaman",
			},
			{
				image: "images/tubuh-5.png",
				text: "Aku memberi tubuhku waktu untuk istirahat ketika membutuhkannya",
			},
		],
		result: [
			{
				name: "zona genting",
				start_range: 5,
				end_range: 10,
				image: "images/tubuh-genting.png",
				card: "images/kartu-genting.png",
				badge: "images/badge-genting.png",
				description: `
					Energi harianmu cenderung sedikit, tubuhmu kelelahan dan membutuhkan perhatian khusus. Hal ini ditandai dengan kamu:<br>
					- Merasa energimu tidak stabil atau cenderung rendah<br>
					- Sulit menyadari tanda kelelahan sampai sudah sangat lelah<br>
					- Mengalami kualitas tidur yang kurang baik<br>
					- Sering merasa tubuh tidak nyaman atau tegang<br>
					- Jarang memberi tubuh istirahat yang cukup<br>
					<br>
					Kondisi ini dapat membuatmu cepat lelah, sulit fokus, merasa tertekan, atau lebih sensitif secara emosional.<br>
					Tubuhmu sedang memberi sinyal bahwa ia membutuhkan pemulihan dan dukungan.<br>
					<br>
					Ini waktu yang tepat untuk memberi ruang istirahat lebih dari biasanya, menata ulang rutinitas, memperbaiki pola tidur, dan mengurangi beban yang terlalu menekan tubuh.<br>
					<br>
					Jika kondisi fisik dan energi terus terasa rendah, mencari bantuan profesional kesehatan mental dapat membantumu menemukan akar masalahnya.<br>
					Kamu tidak perlu menunggu sampai “benar-benar tidak kuat” untuk mendapatkan bantuan karena kamu layak merasa nyaman dengan tubuhmu.
				`,
			},
			{
				name: "zona ambang",
				start_range: 11,
				end_range: 17,
				image: "images/tubuh-ambang.png",
				card: "images/kartu-ambang.png",
				badge: "images/badge-ambang.png",
				description: `
					Tubuhmu cukup mampu menyesuaikan diri, tetapi ada beberapa aspek yang mulai memerlukan perhatian lebih.<br>
					- Energimu kadang stabil, kadang turun,<br>
					- Kamu menyadari kelelahan tapi belum selalu meresponsnya,<br>
					- Kualitas tidur mungkin tidak konsisten,<br>
					- Tubuh kadang terasa nyaman, kadang tidak jelas apa yang berubah,<br>
					- Istirahat diberikan, tapi mungkin sering tertunda karena tuntutan.<br>
					<br>
					Ini kondisi yang umum terjadi ketika seseorang sedang banyak aktivitas, mengalami stres ringan–sedang, kurang ritme tidur, atau tidak cukup memberi ruang untuk pemulihan. Tubuhmu minta perhatianmu.<br>
					<br>
					Kamu disarankan untuk sedikit memperlambat ritme aktivitas harianmu dan lebih sering mendengarkan tubuhmu. Lalu cobalah untuk:<br>
					- Tidur lebih teratur<br>
					- Mini break di tengah aktivitas<br>
					- Stretching atau gerakan ringan<br>
					- Mengatur ulang ekspektasi saat tubuh mulai memberi sinyal
				`,
			},
			{
				name: "zona aman",
				start_range: 18,
				end_range: 25,
				image: "images/tubuh-aman.png",
				card: "images/kartu-aman.png",
				badge: "images/badge-aman.png",
				description: `
					Hubunganmu dengan tubuh berada dalam kondisi yang baik, stabil, dan sehat yang ditandai dengan:<br>
					- Memiliki energi harian yang cukup stabil<br>
					- Mudah menyadari tanda-tanda kelelahan<br>
					- Memiliki kualitas tidur yang cukup baik<br>
					- Merasa tubuh nyaman secara umum<br>
					- Memberi tubuh ruang istirahat ketika membutuhkannya<br>
					<br>
					Ini menandakan bahwa kamu terhubung dengan sinyal tubuh dan mampu meresponsnya secara adaptif.<br>
					Kemampuan ini sangat penting untuk mencegah burnout fisik maupun mental.<br>
					<br>
					Kesimpulannya,<br>
					Kamu punya fondasi self-care fisik yang kuat. Pertahankan kebiasaan sehatmu, baik itu tidur cukup, makan teratur, bergerak, atau mendengarkan batas tubuhmu.<br>
					Tubuh dan pikiranmu sedang bekerja selaras.
				`,
			},
		],
	},
	{
		id: 4,
		type: "sosial",
		label: "aku dan sekitarku",
		card: "images/kartu-sosial.png",
		test: [
			{
				image: "images/sosial-1.png",
				text: "Aku menyadari kapan aku butuh untuk terhubung dengan diriku sendiri atau orang lain",
			},
			{
				image: "images/sosial-2.png",
				text: "Aku memiliki orang-orang yang dengannya aku merasa terhubung",
			},
			{
				image: "images/sosial-3.png",
				text: "Aku merasa aman untuk dekat dengan orang lain",
			},
			{
				image: "images/sosial-4.png",
				text: "Aku memiliki orang-orang yang bersedia menemaniku di masa sukar",
			},
			{
				image: "images/sosial-5.png",
				text: "Aku merasa cukup nyaman bercerita dengan orang di sekitarku",
			},
		],
		result: [
			{
				name: "zona genting",
				start_range: 5,
				end_range: 10,
				image: "images/sosial-genting.png",
				card: "images/kartu-genting.png",
				badge: "images/badge-genting.png",
				description: `
					Kamu mungkin sedang merasa tidak terlalu terhubung dengan orang-orang di sekitarmu dan kurang memiliki ruang yang aman untuk berbagi. Terlihat dari kamu:<br>
					- Cenderung sulit mengetahui kapan kamu butuh koneksi<br>
					- Jarang merasa terhubung dengan orang lain<br>
					- Belum merasa aman dekat dengan seseorang<br>
					- Kurang merasa punya dukungan emosional yang siap menemani di masa sulit<br>
					- Kurang nyaman bercerita kepada siapa pun<br>
					<br>
					Kondisi ini bisa membuatmu merasa membawa beban seorang diri atau merasa tidak dimengerti.<br>
					Bukan berarti kamu tidak layak punya hubungan yang hangat, kadang kamu hanya belum bertemu ruang yang cukup aman.<br>
					<br>
					Kamu tidak harus memikul semuanya sendiri. Mencari seseorang yang aman untuk diajak bicara, seperti teman, keluarga, komunitas, atau profesional; bisa menjadi langkah penting untuk membangun kembali rasa terhubung.<br>
					Tidak apa-apa memulai dari langkah kecil.<br>
					<br>
					Kamu layak merasa didukung dan ditemani.
				`,
			},
			{
				name: "zona ambang",
				start_range: 11,
				end_range: 17,
				image: "images/sosial-ambang.png",
				card: "images/kartu-ambang.png",
				badge: "images/badge-ambang.png",
				description: `
					Kamu memiliki beberapa hubungan yang mendukung, tetapi mungkin belum selalu merasa aman atau nyaman untuk terhubung secara emosional. Hal ini nampak dari kamu:<br>
					- Kadang tahu kapan butuh terhubung, tapi kadang menunda<br>
					- Memiliki beberapa orang dekat, tapi tidak selalu merasa cukup<br>
					- Merasa aman dengan sebagian orang, tapi tidak semuanya<br>
					- Memiliki support system, tapi belum merasa bisa sepenuhnya mengandalkan mereka<br>
					- Bisa bercerita, tapi belum tentu sedalam atau sesering yang kamu butuhkan<br>
					<br>
					Ini kondisi yang umum terjadi terutama saat:<br>
					- Hubungan sedang berubah<br>
					- Kamu sedang bekerja pada batasan pribadi, atau<br>
					- Kamu masih belajar percaya dan membuka diri<br>
					<br>
					Ada fondasi sosial yang baik tapi kamu mungkin butuh ruang dan waktu untuk menguatkan rasa aman dalam hubungan. Kamu bisa mulai dengan membangun keterbukaan dengan satu atau dua orang yang kamu percaya.
				`,
			},
			{
				name: "zona aman",
				start_range: 18,
				end_range: 25,
				image: "images/sosial-aman.png",
				card: "images/kartu-aman.png",
				badge: "images/badge-aman.png",
				description: `
					Kamu memiliki hubungan sosial yang sehat, suportif, dan memberi rasa aman. Kamu cenderung:<br>
					- Sadar kapan kamu butuh terhubung dengan diri atau orang lain<br>
					- Memiliki orang-orang yang membuatmu merasa dekat dan dipahami<br>
					- Mampu merasa aman dalam kedekatan<br>
					- Memiliki support system yang hadir di masa sulit<br>
					- Cukup nyaman untuk berbagi cerita<br>
					<br>
					Ini tanda bahwa kamu tidak hanya punya hubungan, tetapi juga terhubung secara emosional yang mana esensial untuk menjaga kesehatan mental jangka panjang.<br>
					<br>
					Hubungan sosialmu adalah sumber kekuatan. Pertahankan kualitas koneksi ini, jaga komunikasi, dan izinkan dirimu menerima dukungan saat membutuhkannya. Kamu dikelilingi oleh hubungan yang berharga.
				`,
			},
		],
	},
	{
		id: 5,
		type: "keterbukaan",
		label: "keterbukaanku pada bantuan",
		card: "images/kartu-keterbukaan.png",
		test: [
			{
				image: "images/keterbukaan-1.png",
				text: "Aku dapat mengidentifikasi apa aku membutuhkan bantuan orang lain atau tidak",
			},
			{
				image: "images/keterbukaan-2.png",
				text: "Aku terbuka untuk meminta bantuan pada orang lain",
			},
			{
				image: "images/keterbukaan-3.png",
				text: "Aku yakin bantuan profesional kesehatan mental itu diperlukan",
			},
			{
				image: "images/keterbukaan-4.png",
				text: "Aku pernah mempertimbangkan mencari bantuan profesional kesehatan mental ketika diperlukan",
			},
			{
				image: "images/keterbukaan-5.png",
				text: "Aku menjadikan bantuan profesional kesehatan mental sebagai opsi menjaga kesehatan mentalku",
			},
		],
		result: [
			{
				name: "zona genting",
				start_range: 5,
				end_range: 10,
				image: "images/keterbukaan-genting.png",
				card: "images/kartu-genting.png",
				badge: "images/badge-genting.png",
				description: `
					Kamu masih merasa sulit untuk meminta bantuan, baik pada orang terdekat maupun profesional kesehatan mental. Hal ini terlihat dari:<br>
					- Kamu sulit mengenali kapan kamu membutuhkan bantuan<br>
					- Kurang terbiasa meminta pertolongan<br>
					- Merasa tidak yakin bahwa bantuan profesional diperlukan<br>
					- Jarang atau tidak pernah mempertimbangkan mencari bantuan<br>
					- Cenderung belum menjadikan profesional sebagai bagian dari opsi perawatan diri<br>
					<br>
					Ini bukan tanda bahwa kamu “tidak mau dibantu”.<br>
					Lebih sering, ini menunjukkan bahwa kamu:<br>
					- Terbiasa mandiri<br>
					- Takut membebani orang<br>
					- Merasa masalahmu tidak cukup penting<br>
					- Pernah memiliki pengalaman buruk<br>
					- Tidak tahu harus mulai dari mana<br>
					<br>
					Semua ini sangat manusiawi.<br>
					<br>
					Jika kamu berada di zona ini, kamu mungkin memikul banyak hal sendirian.<br>
					Tidak apa-apa mengambil langkah kecil untuk melihat apakah ada ruang yang aman untukmub, baik melalui orang yang kamu percaya atau profesional yang terlatih.<br>
					<br>
					Bantuan profesional tidak hanya untuk kondisi berat, mereka ada untuk mendengarkan, memahami, dan menemani.<br>
					Kamu layak mendapatkan dukungan.
				`,
			},
			{
				name: "zona ambang",
				start_range: 11,
				end_range: 17,
				image: "images/keterbukaan-ambang.png",
				card: "images/kartu-ambang.png",
				badge: "images/badge-ambang.png",
				description: `
					Kamu cukup terbuka terhadap bantuan, tetapi masih ada keraguan atau hambatan tertentu yang membuatmu belum konsisten mencari dukungan.<br>
					- Kamu bisa mengidentifikasi kebutuhan bantuan, tetapi tidak selalu menindaklanjutinya<br>
					- Kamu terbuka untuk meminta bantuan, tapi mungkin hanya pada orang tertentu<br>
					- Kamu percaya bantuan profesional berguna, tapi belum merasa yakin itu untukmu<br>
					- Kamu pernah mempertimbangkan bantuan profesional, namun belum mengambil langkah<br>
					- Kamu melihat profesional sebagai opsi, tapi belum menjadi pilihan yang kuat<br>
					<br>
					Ini adalah kondisi in-between, normal dan umum terjadi.<br>
					Biasanya muncul karena:<br>
					- Belum pernah mencoba layanan profesional<br>
					- Merasa masalah belum “cukup berat”<br>
					- Keraguan akan biaya, stigma, atau privasi<br>
					- Terbiasa mengandalkan diri sendiri<br>
					<br>
					Kesimpulannya,<br>
					Kamu berada di titik yang baik untuk mulai mengeksplorasi dukungan lebih jauh. Kamu tidak menolak bantuan, kamu hanya butuh ruang aman untuk mempertimbangkan langkah berikutnya.<br>
					Kamu boleh memulai dengan percakapan ringan atau konsultasi singkat, tidak harus langsung besar atau intens.
				`,
			},
			{
				name: "zona aman",
				start_range: 18,
				end_range: 25,
				image: "images/keterbukaan-aman.png",
				card: "images/kartu-aman.png",
				badge: "images/badge-aman.png",
				description: `
					Kamu memiliki keterbukaan ntuk mencari bantuan, baik dari orang terdekat maupun profesional kesehatan mental. Hal ini nampak dari kamu:<br>
					- Mampu mengenali kapan kamu membutuhkan bantuan<br>
					- Cukup nyaman meminta dukungan<br>
					- Percaya bahwa bantuan profesional itu penting<br>
					- Pernah mempertimbangkan atau bahkan menggunakan layanan profesional<br>
					- Menjadikan profesional sebagai bagian dari strategi menjaga kesehatan mentalmu<br>
					<br>
					Ini adalah indikator kesadaran diri (self-awareness) dan kesiapan menerima dukungan (help-seeking readiness) yang sangat baik.<br>
					Kamu biasanya lebih cepat pulih dari tekanan karena tidak harus menghadapi semuanya sendiri.<br>
					<br>
					Kamu memiliki kedewasaan emosional dan kesadaran diri yang kuat. Saat menghadapi tantangan besar, kamu cenderung mengambil langkah sehat dan adaptif dengan meminta bantuan. Ini adalah bentuk keberanian dan kepedulian pada diri sendiri.
				`,
			},
		],
	},
];

App.scoreKey = {
	mood: "miyu_score_mood",
	pikiran: "miyu_score_pikiran",
	tubuh: "miyu_score_tubuh",
	sosial: "miyu_score_sosial",
	keterbukaan: "miyu_score_keterbukaan",
};

App.testKey = {
	mood: "miyu_test_mood",
	pikiran: "miyu_test_pikiran",
	tubuh: "miyu_test_tubuh",
	sosial: "miyu_test_sosial",
	keterbukaan: "miyu_test_keterbukaan",
};

App.getData = function () {
	return App.data;
};

App.getScoreKey = function (type, fallback = null) {
	return App.scoreKey?.[type] ?? fallback;
};

App.getTestKey = function (type, fallback = null) {
	return App.testKey?.[type] ?? fallback;
};
