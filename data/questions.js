const questions = [
  {
    id: "001",
    media: "text",
    question: "Ketentuan yang harus kita taati disebut ....",
    answers: ["Aturan", "Permainan", "Hadiah"],
    correct: 0,
    score: 500
  },
  {
    id: "002",
    media: "text",
    question: "Contoh aturan di rumah adalah ....",
    answers: ["Bermain sepanjang hari", "Merapikan tempat tidur setelah bangun", "Membiarkan rumah berantakan"],
    correct: 1,
    score: 500
  },
  {
    id: "003",
    media: "text",
    question: "Tujuan mematuhi aturan adalah agar hidup menjadi ....",
    answers: ["Berantakan", "Tidak nyaman", "Tertib dan disiplin"],
    correct: 2,
    score: 500
  },
  {
    id: "004",
    media: "text",
    question: "Sebelum berangkat sekolah, kita sebaiknya ....",
    answers: ["Berpamitan kepada orang tua", "Langsung pergi tanpa izin", "Bermain dahulu"],
    correct: 0,
    score: 500
  },
  {
    id: "005",
    media: "text",
    question: "Aturan di sekolah harus ditaati oleh ....",
    answers: ["Guru saja", "Murid saja", "Semua warga sekolah"],
    correct: 2,
    score: 500
  },
  {
    id: "006",
    media: "text",
    question: "Jika melakukan kesalahan, sikap yang baik adalah ....",
    answers: ["Menyalahkan teman", "Mengakui kesalahan dan meminta maaf", "Berpura-pura tidak tahu"],
    correct: 1,
    score: 500
  },
  {
    id: "007",
    media: "text",
    question: "Contoh menjaga kebersihan sekolah adalah ....",
    answers: ["Membuang sampah sembarangan", "Mencoret meja", "Membuang sampah pada tempatnya"],
    correct: 2,
    score: 500
  },
  {
    id: "008",
    media: "text",
    question: "Dasar negara Indonesia adalah ....",
    answers: ["Pancasila", "Bendera Merah Putih", "Garuda"],
    correct: 0,
    score: 500
  },
  {
    id: "009",
    media: "text",
    question: "Lambang negara Indonesia adalah ....",
    answers: ["Burung Merpati", "Burung Garuda", "Burung Elang"],
    correct: 1,
    score: 500
  },
  {
    id: "010",
    media: "text",
    question: "Lambang sila pertama Pancasila adalah ....",
    answers: ["Rantai", "Pohon beringin", "Bintang"],
    correct: 2,
    score: 500
  },
  {
    id: "011",
    media: "text",
    question: "Lambang sila kedua Pancasila adalah ....",
    answers: ["Rantai", "Kepala banteng", "Padi dan kapas"],
    correct: 0,
    score: 500
  },
  {
    id: "012",
    media: "text",
    question: "Lambang sila ketiga Pancasila adalah ....",
    answers: ["Bintang", "Pohon beringin", "Rantai"],
    correct: 1,
    score: 500
  },
  {
    id: "013",
    media: "text",
    question: "Lambang sila keempat Pancasila adalah ....",
    answers: ["Kepala banteng", "Bintang", "Padi dan kapas"],
    correct: 0,
    score: 500
  },
  {
    id: "014",
    media: "text",
    question: "Lambang sila kelima Pancasila adalah ....",
    answers: ["Pohon beringin", "Rantai", "Padi dan kapas"],
    correct: 2,
    score: 500
  },
  {
    id: "015",
    media: "text",
    question: "Bunyi sila kedua Pancasila adalah ....",
    answers: ["Persatuan Indonesia", "Kemanusiaan yang adil dan beradab", "Ketuhanan Yang Maha Esa"],
    correct: 1,
    score: 500
  },
  {
    id: "016",
    media: "text",
    question: "Musyawarah untuk mencapai kesepakatan merupakan contoh sila ke ....",
    answers: ["Dua", "Tiga", "Empat"],
    correct: 2,
    score: 500
  },
  {
    id: "017",
    media: "text",
    question: "Bermain bersama tanpa membeda-bedakan teman mencerminkan sikap ....",
    answers: ["Persatuan", "Permusuhan", "Egois"],
    correct: 0,
    score: 500
  },
  {
    id: "018",
    media: "text",
    question: "Membantu teman yang kesulitan merupakan sikap ....",
    answers: ["Tidak peduli", "Kemanusiaan", "Sombong"],
    correct: 1,
    score: 500
  },
  {
    id: "019",
    media: "text",
    question: "Rajin belajar dan bekerja keras untuk mencapai cita-cita merupakan contoh sikap ....",
    answers: ["Malas", "Tidak bertanggung jawab", "Berusaha dengan sungguh-sungguh"],
    correct: 2,
    score: 500
  },
  {
    id: "020",
    media: "text",
    question: "Pancasila lahir pada tanggal ....",
    answers: ["17 Agustus 1945", "1 Juni 1945", "10 November 1945"],
    correct: 1,
    score: 500
  },
  {
    id: "021",
    media: "text",
    question: "Tokoh yang memperkenalkan nama Pancasila pada tanggal 1 Juni 1945 adalah ....",
    answers: ["Soekarno", "Mohammad Hatta", "Ki Hajar Dewantara"],
    correct: 0,
    score: 500
  },
  {
    id: "022",
    media: "text",
    question: "Kata Panca dalam Pancasila memiliki arti ....",
    answers: ["Tiga", "Empat", "Lima"],
    correct: 2,
    score: 500
  },
  {
    id: "023",
    media: "text",
    question: "Indonesia merdeka pada tanggal ....",
    answers: ["1 Juni 1945", "17 Agustus 1945", "10 November 1945"],
    correct: 1,
    score: 500
  },
  {
    id: "024",
    media: "text",
    question: "Tulisan pada pita yang dicengkeram Garuda Pancasila adalah ....",
    answers: ["Bhinneka Tunggal Ika", "Indonesia Raya", "Merdeka Selamanya"],
    correct: 0,
    score: 500
  },
  {
    id: "025",
    media: "text",
    question: "Arti Bhinneka Tunggal Ika adalah ....",
    answers: ["Semua harus sama", "Berbeda-beda tetapi tetap satu", "Hidup sendiri-sendiri"],
    correct: 1,
    score: 500
  },
  {
    id: "026",
    media: "text",
    question: "Huruf hijaiyah yang hanya memiliki satu bentuk dan tidak dapat disambung dengan huruf lain adalah ....",
    answers: ["Alif", "Ba", "Ta"],
    correct: 0,
    score: 500
  },
  {
    id: "027",
    media: "text",
    question: "Orang yang suka menumpuk harta dalam Surah Al-Humazah diancam akan dimasukkan ke neraka ....",
    answers: ["Saqar", "Hutamah", "Jahim"],
    correct: 1,
    score: 500
  },
  {
    id: "028",
    media: "text",
    question: "Kita diperintahkan menuntut ilmu sejak bayi hingga ....",
    answers: ["Tua", "Sekolah", "Remaja"],
    correct: 0,
    score: 500
  },
  {
    id: "029",
    media: "text",
    question: "Hadis tentang kewajiban menuntut ilmu diriwayatkan oleh ....",
    answers: ["Ibnu Majah", "Imam Bukhari", "Imam Muslim"],
    correct: 0,
    score: 500
  },
  {
    id: "030",
    media: "text",
    question: "Jumlah huruf hijaiyah yang umum dipelajari adalah ....",
    answers: ["26 huruf", "28 huruf", "30 huruf"],
    correct: 1,
    score: 500
  },
  {
    id: "031",
    media: "text",
    question: "Huruf hijaiyah yang tidak dapat disambung dengan huruf sesudahnya adalah ....",
    answers: ["Ba, Ta, dan Tsa", "Jim, Ha, dan Kha", "Alif, Dal, Dzal, Ro, Zai, dan Wau"],
    correct: 2,
    score: 500
  },
  {
    id: "032",
    media: "text",
    question: "Huruf gunnah hanya ada dua, yaitu ....",
    answers: ["Nun dan Mim", "Ba dan Ta", "Lam dan Ra"],
    correct: 0,
    score: 500
  },
  {
    id: "033",
    media: "text",
    question: "Nama lain tanda baca tasydid adalah ....",
    answers: ["Sukun", "Syaddah", "Fathah"],
    correct: 1,
    score: 500
  },
  {
    id: "034",
    media: "text",
    question: "Bacaan gunnah dibaca dengan ditahan selama ....",
    answers: ["Satu harakat", "Dua harakat", "Empat harakat"],
    correct: 1,
    score: 500
  },
  {
    id: "035",
    media: "text",
    question: "Contoh huruf yang dibaca gunnah adalah ....",
    answers: ["Nun bertasydid dan Mim bertasydid", "Ba berharakat fathah dan Ta berharakat fathah", "Lam berharakat fathah dan Ra berharakat fathah"],
    correct: 0,
    score: 500
  },
  {
    id: "036",
    media: "text",
    question: "Huruf terakhir dalam urutan huruf hijaiyah adalah ....",
    answers: ["Ya", "Wau", "Nun"],
    correct: 0,
    score: 500
  },
  {
    id: "037",
    media: "text",
    question: "Gunnah secara bahasa berarti ....",
    answers: ["Dengung", "Panjang", "Pendek"],
    correct: 0,
    score: 500
  },
  {
    id: "038",
    media: "text",
    question: "Hewan besar yang dibawa tentara Abrahah untuk menyerang Ka'bah dalam Surah Al-Fil adalah ....",
    answers: ["Kuda", "Gajah", "Unta"],
    correct: 1,
    score: 500
  },
  {
    id: "039",
    media: "text",
    question: "Dalam Surah Al-'Asr, manusia diingatkan agar tidak menyia-nyiakan ....",
    answers: ["Waktu", "Harta", "Makanan"],
    correct: 0,
    score: 500
  },
  {
    id: "040",
    media: "text",
    question: "Surah Al-Humazah memperingatkan kita agar tidak suka ....",
    answers: ["Menolong teman", "Mengejek dan mencela orang lain", "Berbagi makanan"],
    correct: 1,
    score: 500
  },
  {
    id: "041",
    media: "text",
    question: "Surah At-Takasur melarang kita terlalu sibuk membanggakan ....",
    answers: ["Kekayaan dan banyaknya harta", "Kebaikan orang lain", "Ilmu yang bermanfaat"],
    correct: 0,
    score: 500
  },
  {
    id: "042",
    media: "text",
    question: "Paman Nabi Muhammad yang memusuhi Islam dan disebut dalam Surah Al-Lahab bernama ....",
    answers: ["Abu Thalib", "Abu Lahab", "Hamzah"],
    correct: 1,
    score: 500
  },
  {
    id: "043",
    media: "text",
    question: "Huruf hijaiyah yang termasuk huruf pemutus adalah ....",
    answers: ["Alif, Dal, Dzal, Ro, Zai, dan Wau", "Ba, Ta, Tsa, Jim, dan Ha", "Sin, Syin, Shad, dan Dhad"],
    correct: 0,
    score: 500
  },
  {
    id: "044",
    media: "text",
    question: "Siapakah orang yang paling baik menurut hadis Nabi Muhammad SAW?",
    answers: ["Orang yang paling kaya", "Orang yang belajar Al-Qur'an dan mengajarkannya", "Orang yang paling kuat"],
    correct: 1,
    score: 500
  },
  {
    id: "045",
    media: "text",
    question: "Ketika kita sudah bisa membaca Al-Qur'an dengan baik, sebaiknya kita ....",
    answers: ["Berhenti belajar", "Menyimpan Al-Qur'an saja", "Mengamalkan dan mengajarkannya"],
    correct: 2,
    score: 500
  },
  {
    id: "046",
    media: "text",
    question: "Mempelajari Al-Qur'an artinya kita belajar untuk ....",
    answers: ["Membaca, memahami, dan mengamalkan isinya", "Menghafal tanpa memahami", "Membaca hanya saat ujian"],
    correct: 0,
    score: 500
  },
  {
    id: "047",
    media: "text",
    question: "Sebelum mulai belajar membaca Al-Qur'an, sebaiknya kita membaca ....",
    answers: ["Nyanyian", "Ta'awudz dan basmalah", "Cerita"],
    correct: 1,
    score: 500
  },
  {
    id: "048",
    media: "text",
    question: "Mengapa kita harus rajin belajar Al-Qur'an?",
    answers: ["Agar mendapat hadiah", "Agar terlihat hebat", "Agar mendapat petunjuk dan pahala dari Allah"],
    correct: 2,
    score: 500
  },
  {
    id: "049",
    media: "text",
    question: "Belajar Al-Qur'an paling baik dilakukan sejak kita masih ....",
    answers: ["Kecil", "Dewasa", "Tua"],
    correct: 0,
    score: 500
  },
  {
    id: "050",
    media: "text",
    question: "Kitab suci umat Islam yang harus kita pelajari dan jaga adalah ....",
    answers: ["Injil", "Al-Qur'an", "Taurat"],
    correct: 1,
    score: 500
  }
];