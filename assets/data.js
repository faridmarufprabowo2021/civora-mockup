/* ==========================================================================
   CIVORA Mockup Dataset (Spec-Compliant, Anti-Ngawur Placeholders)
   Kota Semarang Pilot Demo Data
   ========================================================================== */

window.CIVORA_DATA = {
  EMERGENCY_NUMBER: "[NOMOR DARURAT: diverifikasi Pemkot]",

  AGENCIES: [
    "[NAMA DINAS A]",
    "[NAMA DINAS B]",
    "[NAMA DINAS C]",
    "Komunitas Lapangan"
  ],

  DISTRICTS: [
    "Kec. Tembalang",
    "Kec. Semarang Tengah",
    "Kec. Pedurungan",
    "Kec. Banyumanik",
    "Kec. Candisari"
  ],

  KELURAHAN_BY_DISTRICT: {
    "Kec. Tembalang": [
      "Kel. Bulusan",
      "Kel. Jangli",
      "Kel. Kedungmundu",
      "Kel. Kramas",
      "Kel. Mangunharjo",
      "Kel. Meteseh",
      "Kel. Rowosari",
      "Kel. Sambiroto",
      "Kel. Sendangguwo",
      "Kel. Sendangmulyo",
      "Kel. Tandang",
      "Kel. Tembalang"
    ],
    "Kec. Semarang Tengah": [
      "Kel. Bangunharjo",
      "Kel. Brumbungan",
      "Kel. Gabahan",
      "Kel. Jagalan",
      "Kel. Karangkidul",
      "Kel. Kauman",
      "Kel. Kembangsari",
      "Kel. Kranggan",
      "Kel. Miroto",
      "Kel. Pandansari",
      "Kel. Pekunden",
      "Kel. Pendrikan Kidul",
      "Kel. Pendrikan Lor",
      "Kel. Purwodinatan",
      "Kel. Sekayu"
    ],
    "Kec. Pedurungan": [
      "Kel. Gemah",
      "Kel. Kalicari",
      "Kel. Muktiharjo Kidul",
      "Kel. Palebon",
      "Kel. Pedurungan Kidul",
      "Kel. Pedurungan Lor",
      "Kel. Pedurungan Tengah",
      "Kel. Penggaron Kidul",
      "Kel. Plamongan Sari",
      "Kel. Tlogomulyo",
      "Kel. Tlogosari Kulon",
      "Kel. Tlogosari Wetan"
    ],
    "Kec. Banyumanik": [
      "Kel. Banyumanik",
      "Kel. Gedawang",
      "Kel. Jabungan",
      "Kel. Ngesrep",
      "Kel. Padangsari",
      "Kel. Pedalangan",
      "Kel. Pudakpayung",
      "Kel. Srondol Kulon",
      "Kel. Srondol Wetan",
      "Kel. Sumurboto",
      "Kel. Tinjomoyo"
    ],
    "Kec. Candisari": [
      "Kel. Candi",
      "Kel. Jatingaleh",
      "Kel. Jomblang",
      "Kel. Kaliwiru",
      "Kel. Karanganyar Gunung",
      "Kel. Tegalsari",
      "Kel. Wonotingal"
    ]
  },

  CATEGORIES: [
    { id: "jalan", label: "Jalan & Trotoar", defaultAgency: "[NAMA DINAS A]", color: "#C85A17", pinClass: "civ-pin-jalan" },
    { id: "drainase", label: "Drainase & Saluran", defaultAgency: "[NAMA DINAS B]", color: "#18558E", pinClass: "civ-pin-drainase" },
    { id: "lampu", label: "Lampu Jalan", defaultAgency: "[NAMA DINAS A]", color: "#A8730B", pinClass: "civ-pin-lampu" },
    { id: "lingkungan", label: "Lingkungan & Sampah", defaultAgency: "Komunitas Lapangan", color: "#136F69", pinClass: "civ-pin-lingkungan" },
    { id: "fasilitas", label: "Fasilitas Umum", defaultAgency: "[NAMA DINAS C]", color: "#3E4E5E", pinClass: "civ-pin-fasilitas" }
  ],

  URGENCY_META: {
    kritis: { key: "kritis", label: "Kritis", badgeClass: "badge-ditolak" },
    tinggi: { key: "tinggi", label: "Tinggi", badgeClass: "badge-ditindaklanjuti" },
    normal: { key: "normal", label: "Normal", badgeClass: "badge-diterima" }
  },

  ROLES: {
    guest: {
      id: "guest",
      role: "guest",
      name: "Belum Masuk",
      shortRole: "Tamu",
      avatar: "T",
      description: "Akses terbatas pada halaman beranda publik. Masuk dengan Email, Kata Sandi, dan verifikasi OTP untuk membuka portal."
    },
    warga: {
      id: "warga-1",
      role: "warga",
      name: "Raka Pratama",
      email: "warga@civora.id",
      phoneMasked: "0812-****-4410",
      shortRole: "Warga Pilot",
      avatar: "R",
      wilayah: "Kec. Tembalang",
      description: "Membuat laporan < 60 detik, melacak layanan, ikut musyawarah, menyanggah status Tuntas, dan mengajukan banding 1x pada Ditolak."
    },
    komunitas: {
      id: "komunitas-1",
      role: "komunitas",
      name: "Sari Kusuma",
      email: "komunitas@civora.id",
      phoneMasked: "0813-****-8890",
      shortRole: "Komunitas Lapangan",
      avatar: "S",
      wilayah: "Kec. Tembalang",
      agency: "Komunitas Lapangan",
      description: "Memverifikasi laporan wilayah, menggabungkan duplikat, dan menutup Tuntas khusus laporan yang ditugaskan kepadanya (tidak boleh menutup laporan yang diverifikasi sendiri)."
    },
    petugas: {
      id: "petugas-1",
      role: "petugas",
      name: "Budi Santoso",
      email: "dinas@civora.id",
      phoneMasked: "0811-****-3310",
      shortRole: "Petugas Dinas",
      avatar: "B",
      agency: "[NAMA DINAS A]",
      description: "Menerima tugas terverifikasi, menindaklanjuti, mengalihkan ke dinas lain (maks. 2x sebelum eskalasi Admin), dan mengunggah bukti tuntas."
    },
    admin: {
      id: "admin-1",
      role: "admin",
      name: "Nadia Admin",
      email: "admin@civora.id",
      phoneMasked: "0811-****-0001",
      shortRole: "Admin / Moderator",
      avatar: "N",
      description: "Mengelola eskalasi [BATAS WAKTU], meninjau banding Ditolak, membatalkan verifikasi, memisahkan laporan Digabung, dan memoderasi musyawarah."
    }
  },

  DEMO_ACCOUNTS: [
    {
      id: "warga-1",
      role: "warga",
      roleTag: "Warga Pilot",
      name: "Raka Pratama",
      email: "warga@civora.id",
      password: "Password123!",
      phone: "081234564410",
      phoneMasked: "0812-****-4410",
      wilayah: "Kec. Tembalang",
      avatar: "R",
      desc: "Buat laporan berpeta, ajukan layanan, dukung musyawarah & daftar relawan."
    },
    {
      id: "komunitas-1",
      role: "komunitas",
      roleTag: "Komunitas Lapangan",
      name: "Sari Kusuma",
      email: "komunitas@civora.id",
      password: "Password123!",
      phone: "081322018890",
      phoneMasked: "0813-****-8890",
      wilayah: "Kec. Tembalang",
      agency: "Komunitas Lapangan",
      avatar: "S",
      desc: "Verifikasi lapangan, kelola kerja bakti & tutup tugas komunitas."
    },
    {
      id: "petugas-1",
      role: "petugas",
      roleTag: "Mitra Instansi",
      name: "Budi Santoso",
      email: "dinas@civora.id",
      aliases: ["petugas@civora.id"],
      password: "Password123!",
      phone: "081127003310",
      phoneMasked: "0811-****-3310",
      agency: "[NAMA DINAS A]",
      avatar: "B",
      desc: "Tindaklanjuti laporan terverifikasi, alihkan dinas & unggah bukti tuntas."
    },
    {
      id: "admin-1",
      role: "admin",
      roleTag: "Admin Kota",
      name: "Nadia Admin",
      email: "admin@civora.id",
      password: "Password123!",
      phone: "081127000001",
      phoneMasked: "0811-****-0001",
      avatar: "N",
      desc: "Kelola eskalasi, banding penolakan, unmerge & moderasi lintas modul."
    }
  ],

  STATUS_META: {
    diterima: {
      key: "diterima",
      label: "Diterima",
      group: "utama",
      badgeClass: "badge-diterima",
      pinClass: "civ-pin-action",
      dotClass: "is-orange",
      hint: "Laporan tercatat dan menunggu pemeriksaan awal."
    },
    diverifikasi: {
      key: "diverifikasi",
      label: "Diverifikasi",
      group: "utama",
      badgeClass: "badge-diverifikasi",
      pinClass: "civ-pin-navy",
      dotClass: "",
      hint: "Laporan terverifikasi dan masuk antrean pihak berwenang."
    },
    ditindaklanjuti: {
      key: "ditindaklanjuti",
      label: "Ditindaklanjuti",
      group: "utama",
      badgeClass: "badge-ditindaklanjuti",
      pinClass: "civ-pin-navy",
      dotClass: "is-orange",
      hint: "Petugas sedang melakukan penanganan di lokasi."
    },
    tuntas: {
      key: "tuntas",
      label: "Tuntas",
      group: "utama",
      badgeClass: "badge-tuntas",
      pinClass: "civ-pin-teal",
      dotClass: "is-teal",
      hint: "Penanganan selesai disertai foto bukti terbuka."
    },
    digabung: {
      key: "digabung",
      label: "Digabung",
      group: "pengecualian",
      badgeClass: "badge-digabung",
      pinClass: "civ-pin-muted",
      dotClass: "",
      hint: "Digabung ke laporan induk pada titik yang sama."
    },
    dialihkan: {
      key: "dialihkan",
      label: "Dialihkan",
      group: "pengecualian",
      badgeClass: "badge-dialihkan",
      pinClass: "civ-pin-navy",
      dotClass: "",
      hint: "Dialihkan ke dinas berwenang dan masuk antrean Diverifikasi."
    },
    ditolak: {
      key: "ditolak",
      label: "Ditolak",
      group: "pengecualian",
      badgeClass: "badge-ditolak",
      pinClass: "civ-pin-muted",
      dotClass: "is-danger",
      hint: "Tidak dapat diproses sesuai alasan tertulis. Pelapor dapat mengajukan banding 1x."
    },
    dibuka_kembali: {
      key: "dibuka_kembali",
      label: "Dibuka Kembali",
      group: "pengecualian",
      badgeClass: "badge-dibuka_kembali",
      pinClass: "civ-pin-action",
      dotClass: "is-danger",
      hint: "Sanggahan warga diterima; laporan kembali ke antrean Diverifikasi."
    }
  },

  REPORTS: [
    {
      id: "CVR-001",
      title: "Penumpukan sampah dan saluran mampet di Taman RW 04 Tembalang",
      category: "lingkungan",
      urgency: "tinggi",
      status: "tuntas",
      district: "Kec. Tembalang",
      address: "Taman Warga RW 04, Kel. Bulusan, Kec. Tembalang",
      lat: -7.0528,
      lng: 110.4402,
      createdAt: "2026-12-06 08:15",
      updatedAt: "2026-12-09 15:40",
      description: "Sampah plastik dan ranting menumpuk di sisi barat taman pasca hujan sehingga aliran air terhambat.",
      reporterId: "warga-1",
      reporterPublicLabel: "Pelapor Terverifikasi (Identitas Dilindungi)",
      assignedTo: "[NAMA DINAS A]",
      verifierId: "komunitas-1",
      closerId: "petugas-1",
      followers: 18,
      beforePhoto: "assets/img/impact-before.jpg",
      afterPhoto: "assets/img/impact-after.jpg",
      transferCount: 0,
      isOverdue: false,
      escalatedToAdmin: false,
      mergedInto: null,
      previousStatus: null,
      rejectReason: null,
      appealStatus: "none",
      appealReason: null,
      disputeWindowLabel: "[BATAS SANGGAH]",
      timeline: [
        { at: "2026-12-06 08:15", status: "diterima", actor: "Sistem CIVORA", note: "Laporan masuk dari warga (EXIF foto dibersihkan otomatis)." },
        { at: "2026-12-06 10:20", status: "diverifikasi", actor: "Komunitas Lapangan (RW 04 Tembalang)", note: "Kondisi terkonfirmasi di lapangan, diteruskan ke [NAMA DINAS A]." },
        { at: "2026-12-07 09:05", status: "ditindaklanjuti", actor: "Petugas [NAMA DINAS A]", note: "Tim kebersihan dan pengangkut dikerahkan ke lokasi." },
        { at: "2026-12-09 15:40", status: "tuntas", actor: "Petugas [NAMA DINAS A]", note: "Area taman dan saluran sudah bersih. Foto bukti sesudah dilampirkan." }
      ]
    },
    {
      id: "CVR-002",
      title: "Tiga titik lampu jalan padam di koridor Jl. Pandanaran KM 2",
      category: "lampu",
      urgency: "tinggi",
      status: "ditindaklanjuti",
      district: "Kec. Semarang Tengah",
      address: "Jl. Pandanaran KM 2, Mugassari, Kec. Semarang Tengah",
      lat: -6.9862,
      lng: 110.4158,
      createdAt: "2026-12-04 19:25",
      updatedAt: "2026-12-06 11:10",
      description: "Tiga tiang penerangan jalan padam sejak malam hari sehingga jalur pejalan kaki gelap.",
      reporterId: "warga-2",
      reporterPublicLabel: "Pelapor Terverifikasi (Identitas Dilindungi)",
      assignedTo: "[NAMA DINAS A]",
      verifierId: "admin-1",
      closerId: null,
      followers: 24,
      beforePhoto: "assets/img/report-pju.jpg",
      afterPhoto: null,
      transferCount: 1,
      isOverdue: true,
      escalatedToAdmin: true,
      mergedInto: null,
      previousStatus: null,
      rejectReason: null,
      appealStatus: "none",
      appealReason: null,
      timeline: [
        { at: "2026-12-04 19:25", status: "diterima", actor: "Sistem CIVORA", note: "Laporan masuk pada titik Jl. Pandanaran KM 2." },
        { at: "2026-12-05 08:10", status: "diverifikasi", actor: "Admin / Moderator", note: "Terverifikasi, diteruskan awal ke [NAMA DINAS B]." },
        { at: "2026-12-05 13:30", status: "dialihkan", actor: "Petugas [NAMA DINAS B]", note: "Pengalihan ke-1: jaringan penerangan menjadi kewenangan [NAMA DINAS A]. Status kembali ke Diverifikasi." },
        { at: "2026-12-06 11:10", status: "ditindaklanjuti", actor: "Petugas [NAMA DINAS A]", note: "Pemeriksaan panel listrik sedang dijadwalkan. Melewati [BATAS WAKTU], otomatis ditandai ke Admin." }
      ]
    },
    {
      id: "CVR-003",
      title: "Lubang jalan berbahaya di sisi selatan Simpang Lima",
      category: "jalan",
      urgency: "kritis",
      status: "diverifikasi",
      district: "Kec. Semarang Tengah",
      address: "Kawasan Simpang Lima Sisi Selatan, Kec. Semarang Tengah",
      lat: -6.9904,
      lng: 110.4229,
      createdAt: "2026-12-08 07:45",
      updatedAt: "2026-12-08 11:00",
      description: "Permukaan aspal terkelupas sedalam sekitar 10 cm di jalur kendaraan roda dua.",
      reporterId: "warga-1",
      reporterPublicLabel: "Pelapor Terverifikasi (Identitas Dilindungi)",
      assignedTo: "[NAMA DINAS A]",
      verifierId: "komunitas-1",
      closerId: null,
      followers: 15,
      beforePhoto: "assets/img/prop-mobility.jpg",
      afterPhoto: null,
      transferCount: 0,
      isOverdue: false,
      escalatedToAdmin: false,
      mergedInto: null,
      previousStatus: null,
      rejectReason: null,
      appealStatus: "none",
      appealReason: null,
      timeline: [
        { at: "2026-12-08 07:45", status: "diterima", actor: "Sistem CIVORA", note: "Laporan masuk beserta titik koordinat dan foto." },
        { at: "2026-12-08 11:00", status: "diverifikasi", actor: "Komunitas Lapangan", note: "Foto dan titik lokasi sesuai kondisi lapangan. Masuk antrean [NAMA DINAS A]." }
      ]
    },
    {
      id: "CVR-004",
      title: "Saluran drainase tersumbat sedimen di Jl. Mulawarman Selatan",
      category: "drainase",
      urgency: "kritis",
      status: "diterima",
      district: "Kec. Tembalang",
      address: "Jl. Mulawarman Selatan, Kec. Tembalang",
      lat: -7.0615,
      lng: 110.4325,
      createdAt: "2026-12-07 16:40",
      updatedAt: "2026-12-07 16:40",
      description: "Air hujan meluap ke bahu jalan karena grill saluran tertutup lumpur dan daun kering.",
      reporterId: "warga-3",
      reporterPublicLabel: "Pelapor Terverifikasi (Identitas Dilindungi)",
      assignedTo: "[NAMA DINAS B]",
      verifierId: null,
      closerId: null,
      followers: 9,
      beforePhoto: "assets/img/prop-green.jpg",
      afterPhoto: null,
      transferCount: 0,
      isOverdue: true,
      escalatedToAdmin: true,
      mergedInto: null,
      previousStatus: null,
      rejectReason: null,
      appealStatus: "none",
      appealReason: null,
      timeline: [
        { at: "2026-12-07 16:40", status: "diterima", actor: "Sistem CIVORA", note: "Menunggu verifikasi lapangan. Melewati [BATAS WAKTU] sehingga naik ke antrean Admin." }
      ]
    },
    {
      id: "CVR-005",
      title: "Pembersihan dan penataan area Balai RW 09 Tlogosari Kulon",
      category: "lingkungan",
      urgency: "normal",
      status: "diverifikasi",
      district: "Kec. Pedurungan",
      address: "Balai RW 09, Tlogosari Kulon, Kec. Pedurungan",
      lat: -6.9936,
      lng: 110.4612,
      createdAt: "2026-12-08 14:15",
      updatedAt: "2026-12-09 09:00",
      description: "Semak liar di sisi pagar balai warga menghalangi akses pejalan kaki dan tempat duduk umum.",
      reporterId: "warga-2",
      reporterPublicLabel: "Pelapor Terverifikasi (Identitas Dilindungi)",
      assignedTo: "Komunitas Lapangan",
      verifierId: "admin-1",
      closerId: null,
      followers: 11,
      beforePhoto: "assets/img/prop-community.jpg",
      afterPhoto: null,
      transferCount: 0,
      isOverdue: false,
      escalatedToAdmin: false,
      mergedInto: null,
      previousStatus: null,
      rejectReason: null,
      appealStatus: "none",
      appealReason: null,
      timeline: [
        { at: "2026-12-08 14:15", status: "diterima", actor: "Sistem CIVORA", note: "Laporan masuk dari warga." },
        { at: "2026-12-09 09:00", status: "diverifikasi", actor: "Admin / Moderator", note: "Diverifikasi Admin dan ditugaskan ke Komunitas Lapangan untuk kerja bakti terpantau." }
      ]
    },
    {
      id: "CVR-006",
      title: "Perapian pot tanaman menghalangi trotoar RW 04 Tembalang",
      category: "lingkungan",
      urgency: "normal",
      status: "diverifikasi",
      district: "Kec. Tembalang",
      address: "Jl. Banjarsari Selatan, RW 04, Kec. Tembalang",
      lat: -7.0559,
      lng: 110.4368,
      createdAt: "2026-12-09 08:30",
      updatedAt: "2026-12-09 10:15",
      description: "Beberapa pot beton bergeser ke jalur pedestrian sehingga menyulitkan pengguna kursi roda.",
      reporterId: "warga-3",
      reporterPublicLabel: "Pelapor Terverifikasi (Identitas Dilindungi)",
      assignedTo: "Komunitas Lapangan",
      verifierId: "komunitas-1",
      closerId: null,
      followers: 6,
      beforePhoto: "assets/img/prop-green.jpg",
      afterPhoto: null,
      transferCount: 0,
      isOverdue: false,
      escalatedToAdmin: false,
      mergedInto: null,
      previousStatus: null,
      rejectReason: null,
      appealStatus: "none",
      appealReason: null,
      timeline: [
        { at: "2026-12-09 08:30", status: "diterima", actor: "Sistem CIVORA", note: "Laporan tercatat." },
        { at: "2026-12-09 10:15", status: "diverifikasi", actor: "Komunitas Lapangan (RW 04 Tembalang)", note: "Diverifikasi oleh Komunitas Lapangan. Sesuai aturan, penutupan Tuntas harus dilakukan pihak lain." }
      ]
    },
    {
      id: "CVR-007",
      title: "Aspal rusak di dekat simpang selatan Simpang Lima",
      category: "jalan",
      urgency: "tinggi",
      status: "digabung",
      district: "Kec. Semarang Tengah",
      address: "Simpang Lima Sisi Selatan, Kec. Semarang Tengah",
      lat: -6.9908,
      lng: 110.4233,
      createdAt: "2026-12-08 09:20",
      updatedAt: "2026-12-08 11:30",
      description: "Lubang aspal cukup dalam di sisi selatan bundaran.",
      reporterId: "warga-1",
      reporterPublicLabel: "Pelapor Terverifikasi (Identitas Dilindungi)",
      assignedTo: "[NAMA DINAS A]",
      verifierId: "admin-1",
      closerId: null,
      followers: 3,
      beforePhoto: "assets/img/prop-mobility.jpg",
      afterPhoto: null,
      transferCount: 0,
      isOverdue: false,
      escalatedToAdmin: false,
      mergedInto: "CVR-003",
      previousStatus: "diterima",
      rejectReason: null,
      appealStatus: "none",
      appealReason: null,
      timeline: [
        { at: "2026-12-08 09:20", status: "diterima", actor: "Sistem CIVORA", note: "Laporan masuk." },
        { at: "2026-12-08 11:30", status: "digabung", actor: "Admin / Moderator", note: "Digabung ke laporan induk CVR-003 karena merujuk titik lubang jalan yang sama." }
      ]
    },
    {
      id: "CVR-008",
      title: "Permintaan pengecatan ulang pagar perumahan pribadi",
      category: "fasilitas",
      urgency: "normal",
      status: "ditolak",
      district: "Kec. Banyumanik",
      address: "Kawasan Banyumanik, Kota Semarang",
      lat: -7.0672,
      lng: 110.4152,
      createdAt: "2026-12-07 13:05",
      updatedAt: "2026-12-08 09:45",
      description: "Pagar depan rumah warga perlu dicat ulang karena kusam.",
      reporterId: "warga-1",
      reporterPublicLabel: "Pelapor Terverifikasi (Identitas Dilindungi)",
      assignedTo: "[NAMA DINAS C]",
      verifierId: null,
      closerId: null,
      followers: 1,
      beforePhoto: null,
      afterPhoto: null,
      transferCount: 0,
      isOverdue: false,
      escalatedToAdmin: false,
      mergedInto: null,
      previousStatus: null,
      rejectReason: "Objek laporan termasuk properti pribadi, bukan fasilitas umum yang menjadi kewenangan layanan publik.",
      appealStatus: "none",
      appealReason: null,
      timeline: [
        { at: "2026-12-07 13:05", status: "diterima", actor: "Sistem CIVORA", note: "Laporan masuk." },
        { at: "2026-12-08 09:45", status: "ditolak", actor: "Admin / Moderator", note: "Ditolak: Objek laporan termasuk properti pribadi, bukan fasilitas umum. Pelapor dapat mengajukan banding 1x." }
      ]
    }
  ],

  SERVICES: [
    {
      slug: "sidnok-kependudukan",
      title: "Administrasi Kependudukan Online (Si D'nOK)",
      illustration: "assets/img/svc-admin.jpg",
      type: "formulir_digital",
      typeLabel: "Formulir Digital",
      category: "Kependudukan",
      agency: "Disdukcapil Kota Semarang",
      sla: "1–3 hari kerja (estimasi layanan)",
      fee: "Gratis (tidak dipungut biaya)",
      hours: "Senin – Jumat, 08.00 – 15.00 WIB",
      loketAddress: "Disdukcapil Kota Semarang, Jl. Kanguru Raya No. 3, Kec. Gayamsari",
      lat: -6.9932,
      lng: 110.4496,
      officialUrl: "https://sidnok.semarangkota.go.id/",
      officialLabel: "sidnok.semarangkota.go.id",
      summary: "Pengajuan pembaruan Kartu Keluarga (KK), akta kelahiran/kematian, dan surat pindah domisili secara daring melalui kanal Si D'nOK Disdukcapil Kota Semarang.",
      requirements: [
        "NIK dan nomor KK aktif Kota Semarang (hanya untuk verifikasi internal, tidak tampil publik)",
        "Foto/pindaian dokumen pendukung sesuai jenis permohonan",
        "Nomor HP aktif untuk notifikasi status berkas"
      ]
    },
    {
      slug: "angkut-sampah-dlh",
      title: "Permintaan Angkut Sampah Terpilah & Perapian Pohon",
      illustration: "assets/img/svc-waste.jpg",
      type: "formulir_digital",
      typeLabel: "Formulir Digital",
      category: "Kebersihan & Lingkungan",
      agency: "DLH Kota Semarang",
      sla: "1–2 hari kerja (sesuai jadwal armada)",
      fee: "Sesuai ketentuan retribusi wilayah",
      hours: "Senin – Sabtu, 07.30 – 15.30 WIB",
      loketAddress: "Dinas Lingkungan Hidup Kota Semarang, Jl. Tapak, Tugurejo",
      lat: -6.9815,
      lng: 110.3519,
      officialUrl: "https://dlh.semarangkota.go.id/",
      officialLabel: "dlh.semarangkota.go.id",
      summary: "Permohonan penjadwalan angkut sampah terpilah tingkat RT/RW, pengangkutan sampah residu besar, atau pemangkasan dahan pohon rawan tumbang.",
      requirements: [
        "Titik lokasi pengambilan yang dapat diakses armada pengangkut DLH",
        "Perkiraan jenis & volume sampah atau kondisi pohon",
        "Kontak penanggung jawab lokasi/RT setempat (tidak tampil publik)"
      ]
    },
    {
      slug: "usulan-kerja-bakti",
      title: "Usulan & Koordinasi Kerja Bakti Wilayah (Per Kecamatan/RW)",
      illustration: "assets/img/prop-community.jpg",
      type: "formulir_digital",
      typeLabel: "Formulir Digital",
      category: "Gotong Royong Wilayah",
      agency: "Kecamatan & Kelurahan Kota Semarang",
      sla: "Konfirmasi pengurus wilayah 1–2 hari",
      fee: "Gratis (swadaya & dukungan fasilitas wilayah)",
      hours: "Senin – Jumat, 08.00 – 15.00 WIB",
      loketAddress: "Kantor Kecamatan & Kelurahan Domisili, Kota Semarang",
      lat: -7.0545,
      lng: 110.4425,
      officialUrl: "https://semarangkota.go.id/",
      officialLabel: "semarangkota.go.id",
      summary: "Ajukan usulan kerja bakti pembersihan saluran, taman, atau fasilitas RW agar dijadwalkan khusus di kecamatan Anda (tidak bercampur dengan RT lain se-kota).",
      requirements: [
        "Kecamatan, kelurahan, dan RT/RW lokasi kegiatan",
        "Jenis kegiatan (saluran air, kebersihan taman, fasilitas RW) & perkiraan kebutuhan armada DLH",
        "Kontak koordinator warga setempat untuk verifikasi pengurus wilayah"
      ]
    },
    {
      slug: "mpp-semarang",
      title: "Mal Pelayanan Publik (MPP) & Perizinan Terpadu",
      illustration: "assets/img/svc-hero.jpg",
      type: "katalog_loket",
      typeLabel: "Katalog & Loket",
      category: "Perizinan & Layanan Terpadu",
      agency: "DPMPTSP Kota Semarang",
      sla: "Mengikuti standar layanan tiap gerai",
      fee: "Gratis / sesuai retribusi resmi",
      hours: "Senin – Jumat, 08.00 – 15.00 WIB",
      loketAddress: "Mal Pelayanan Publik (MPP) Kota Semarang, Terminal Mangkang Lt. 2",
      lat: -6.9735,
      lng: 110.3102,
      officialUrl: "https://mpp.semarangkota.go.id/",
      officialLabel: "mpp.semarangkota.go.id",
      summary: "Direktori loket layanan terpadu satu pintu Pemkot Semarang untuk perizinan berusaha, layanan kependudukan, pajak daerah, dan layanan instansi vertikal.",
      requirements: [
        "Membawa KTP-el asli dan dokumen pendukung sesuai jenis gerai",
        "Disarankan mengambil antrean sebelum pukul 14.00 WIB",
        "Cek kelengkapan berkas terlebih dahulu agar tidak bolak-balik"
      ]
    },
    {
      slug: "puskesmas-dinkes",
      title: "Layanan Kesehatan Dasar & Jaringan Puskesmas",
      illustration: "assets/img/svc-health.jpg",
      type: "katalog_loket",
      typeLabel: "Katalog & Loket",
      category: "Kesehatan & Sanitasi",
      agency: "Dinkes Kota Semarang",
      sla: "Pelayanan hari yang sama sesuai antrean",
      fee: "Gratis (BPJS/UHC Semarang) atau tarif retribusi daerah",
      hours: "Senin – Sabtu, 07.30 – 13.00 WIB",
      loketAddress: "Jaringan 38 Puskesmas Kota Semarang (Contoh: Puskesmas Tembalang)",
      lat: -7.0581,
      lng: 110.4384,
      officialUrl: "https://dinkes.semarangkota.go.id/",
      officialLabel: "dinkes.semarangkota.go.id",
      summary: "Panduan pendaftaran pemeriksaan kesehatan dasar, imunisasi, konsultasi gizi, dan layanan sanitasi lingkungan di Puskesmas Kota Semarang.",
      requirements: [
        "KTP-el Kota Semarang atau kartu kepesertaan JKN/BPJS Kesehatan",
        "Mendaftar pada loket pendaftaran Puskesmas sesuai jadwal poli"
      ]
    }
  ],

  DISCUSSIONS: [
    {
      id: "MSW-01",
      title: "Penjadwalan kerja bakti rutin saluran air di Kec. Tembalang menjelang puncak musim hujan",
      district: "Kec. Tembalang",
      linkedReportId: "CVR-004",
      authorLabel: "Warga Terverifikasi (Tembalang)",
      createdAt: "2026-12-08 18:20",
      body: "Beberapa titik saluran di Jl. Mulawarman Selatan cepat tersumbat saat hujan deras. Bagaimana jika RT/RW menyepakati jadwal pembersihan berkala bersama [NAMA DINAS B]?",
      supportCount: 28,
      flagged: false,
      hiddenByModerator: false,
      comments: [
        {
          id: "c-1",
          authorLabel: "Komunitas Lapangan (RW 04 Tembalang)",
          roleBadge: "Komunitas Lapangan",
          at: "2026-12-08 19:10",
          text: "Kami siap mengoordinasikan relawan RT 02 dan RT 04 pada Minggu pagi. Usul titik kumpul di dekat simpang Mulawarman."
        },
        {
          id: "c-2",
          authorLabel: "Petugas [NAMA DINAS A]",
          roleBadge: "Tanggapan Resmi",
          at: "2026-12-09 08:40",
          text: "Terima kasih atas inisiatifnya. Koordinasi pengangkutan sedimen dapat diteruskan ke [NAMA DINAS B] setelah jadwal disepakati."
        }
      ]
    },
    {
      id: "MSW-02",
      title: "Usulan perbaikan titik gelap pejalan kaki di koridor Pandanaran - Simpang Lima",
      district: "Kec. Semarang Tengah",
      linkedReportId: "CVR-002",
      authorLabel: "Warga Terverifikasi (Semarang Tengah)",
      createdAt: "2026-12-07 20:05",
      body: "Selain tiga tiang padam pada laporan CVR-002, ada dua titik penyeberangan yang minim pencahayaan saat malam. Mari kumpulkan lokasi pastinya di sini.",
      supportCount: 34,
      flagged: false,
      hiddenByModerator: false,
      comments: [
        {
          id: "c-3",
          authorLabel: "Warga Terverifikasi",
          roleBadge: "Warga",
          at: "2026-12-08 07:15",
          text: "Setuju, terutama di sisi penyeberangan dekat halte. Penerangan sangat membantu pekerja pulang malam."
        }
      ]
    },
    {
      id: "MSW-03",
      title: "Pemanfaatan ruang terbuka Balai RW 09 Pedurungan untuk kegiatan anak dan lansia",
      district: "Kec. Pedurungan",
      linkedReportId: "CVR-005",
      authorLabel: "Warga Terverifikasi (Pedurungan)",
      createdAt: "2026-12-09 10:00",
      body: "Setelah pembersihan semak di Balai RW 09 selesai, warga mengusulkan penataan bangku dan tanaman peneduh agar area bisa dipakai pagi dan sore.",
      supportCount: 19,
      flagged: false,
      hiddenByModerator: false,
      comments: []
    }
  ],

  INITIAL_SERVICE_TICKETS: [
    {
      id: "LYN-2026-01",
      serviceSlug: "sidnok-kependudukan",
      serviceTitle: "Administrasi Kependudukan Online (Si D'nOK)",
      agency: "Disdukcapil Kota Semarang",
      applicantId: "warga-1",
      status: "Diproses",
      createdAt: "2026-12-08 10:30",
      note: "Berkas pembaruan Kartu Keluarga diterima dan sedang diverifikasi operator Disdukcapil."
    }
  ],

  INITIAL_AUDIT_LOG: [
    { at: "2026-12-09 15:40", actor: "Petugas [NAMA DINAS A]", action: "Menutup CVR-001 sebagai Tuntas dengan foto bukti." },
    { at: "2026-12-08 11:30", actor: "Admin / Moderator", action: "Menggabungkan CVR-007 ke laporan induk CVR-003." },
    { at: "2026-12-08 09:45", actor: "Admin / Moderator", action: "Menolak CVR-008 dengan alasan tertulis (properti pribadi)." }
  ],

  COMMUNITY_EVENTS: [
    {
      id: "EVT-01",
      month: "Des",
      day: "14",
      time: "07.00 WIB",
      title: "Kerja Bakti Pembersihan Saluran Jl. Mulawarman",
      district: "Kec. Tembalang",
      scope: "wilayah",
      scopeLabel: "Skala RW / Kelurahan",
      location: "Simpang Jl. Mulawarman Selatan, RW 04",
      organizer: "Komunitas Lapangan (RW 04 Tembalang)",
      linkedReportId: "CVR-004",
      participants: 16,
      quota: 30,
      photo: "assets/img/prop-green.jpg"
    },
    {
      id: "EVT-02",
      month: "Des",
      day: "18",
      time: "08.00 WIB",
      title: "Penataan Ruang Terbuka & Kebersihan Balai RW 09",
      district: "Kec. Pedurungan",
      scope: "wilayah",
      scopeLabel: "Skala RW / Kelurahan",
      location: "Balai RW 09, Tlogosari Kulon",
      organizer: "Komunitas Lapangan Pedurungan",
      linkedReportId: "CVR-005",
      participants: 12,
      quota: 25,
      photo: "assets/img/prop-community.jpg"
    },
    {
      id: "EVT-03",
      month: "Des",
      day: "21",
      time: "06.30 WIB",
      title: "Gerakan Bersih Koridor Drainase & Pedestrian Pusat Kota",
      district: "Kec. Semarang Tengah",
      scope: "kota",
      scopeLabel: "Skala Kecamatan / Kota",
      location: "Kawasan Simpang Lima – Jl. Pandanaran",
      organizer: "Koordinasi Lintas Kecamatan & Relawan Kota",
      linkedReportId: "CVR-002",
      participants: 44,
      quota: 80,
      photo: "assets/img/prop-mobility.jpg"
    }
  ],

  PUBLIC_PROJECTS: [
    {
      id: "PRJ-01",
      title: "Perbaikan Berkala Penerangan Jalan Koridor Pusat Kota",
      agency: "[NAMA DINAS A]",
      district: "Kec. Semarang Tengah",
      budgetLabel: "[ANGGARAN: diverifikasi Pemkot]",
      scheduleLabel: "Tahap Pelaksanaan",
      progress: 65,
      linkedReportId: "CVR-002",
      photo: "assets/img/report-pju.jpg",
      summary: "Pemeriksaan panel, penggantian lampu padam, dan penataan kabel penerangan di koridor pejalan kaki."
    },
    {
      id: "PRJ-02",
      title: "Normalisasi Saluran Drainase Wilayah Tembalang - Banyumanik",
      agency: "[NAMA DINAS B]",
      district: "Kec. Tembalang",
      budgetLabel: "[ANGGARAN: diverifikasi Pemkot]",
      scheduleLabel: "Tahap Persiapan Lapangan",
      progress: 35,
      linkedReportId: "CVR-004",
      photo: "assets/img/prop-green.jpg",
      summary: "Pengerukan sedimen saluran sekunder dan perbaikan penutup grill untuk mencegah genangan saat hujan deras."
    },
    {
      id: "PRJ-03",
      title: "Pemeliharaan Permukaan Jalan & Keselamatan Simpang Lima",
      agency: "[NAMA DINAS A]",
      district: "Kec. Semarang Tengah",
      budgetLabel: "[ANGGARAN: diverifikasi Pemkot]",
      scheduleLabel: "Survei Teknis Selesai",
      progress: 45,
      linkedReportId: "CVR-003",
      photo: "assets/img/prop-mobility.jpg",
      summary: "Penambalan lubang jalan prioritas keselamatan pengendara dan perapian marka penyeberangan."
    }
  ],

  RBAC_MATRIX: [
    { capability: "Lihat peta, bukti tuntas, layanan, transparansi", guest: "Ya", warga: "Ya", komunitas: "Ya", petugas: "Ya", admin: "Ya" },
    { capability: "Buat laporan baru, ajukan layanan, ikut kerja bakti", guest: "Login", warga: "Ya", komunitas: "Ya", petugas: "Tidak", admin: "Tidak" },
    { capability: "Sanggah Tuntas & ajukan banding 1x (Ditolak)", guest: "Tidak", warga: "Ya", komunitas: "Tidak", petugas: "Tidak", admin: "Tidak" },
    { capability: "Verifikasi awal laporan masuk (bukan laporan sendiri)", guest: "Tidak", warga: "Tidak", komunitas: "Wilayah*", petugas: "Dinas**", admin: "Ya" },
    { capability: "Gabungkan laporan duplikat", guest: "Tidak", warga: "Tidak", komunitas: "Wilayah*", petugas: "Dinas**", admin: "Ya" },
    { capability: "Terbitkan jadwal kerja bakti (terfilter kecamatan/RW)", guest: "Tidak", warga: "Tidak", komunitas: "Wilayah*", petugas: "Tidak", admin: "Skala Kota" },
    { capability: "Tindaklanjuti & alihkan dinas (maks. 2x)", guest: "Tidak", warga: "Tidak", komunitas: "Tidak", petugas: "Ya", admin: "Ya" },
    { capability: "Tutup Tuntas (wajib foto bukti)", guest: "Tidak", warga: "Tidak", komunitas: "Swadaya*", petugas: "Ya", admin: "Tidak" },
    { capability: "Pisahkan (Unmerge), tinjau banding, eskalasi & moderasi", guest: "Tidak", warga: "Tidak", komunitas: "Tidak", petugas: "Tidak", admin: "Ya" }
  ],

  COMMUNITIES: [
    {
      id: "COM-01",
      name: "Penggerak Lingkungan RW 04 Tembalang",
      district: "Kec. Tembalang",
      focus: "Drainase & Ruang Hijau",
      members: 42,
      verifiedReports: 14,
      photo: "assets/img/prop-green.jpg",
      description: "Relawan warga Tembalang yang membantu verifikasi lapangan laporan lingkungan, pembersihan saluran, dan kerja bakti rutin."
    },
    {
      id: "COM-02",
      name: "Forum Warga Peduli Pedestrian Semarang Tengah",
      district: "Kec. Semarang Tengah",
      focus: "Jalan, Trotoar & Penerangan",
      members: 58,
      verifiedReports: 21,
      photo: "assets/img/prop-mobility.jpg",
      description: "Komunitas pemantau keselamatan pejalan kaki dan penerangan koridor pusat kota sekitar Simpang Lima dan Pandanaran."
    },
    {
      id: "COM-03",
      name: "Paguyuban Balai Warga Tlogosari Pedurungan",
      district: "Kec. Pedurungan",
      focus: "Fasilitas Umum & Sanitasi",
      members: 35,
      verifiedReports: 9,
      photo: "assets/img/prop-community.jpg",
      description: "Pengurus kampung dan karang taruna yang mengoordinasikan perawatan taman bermain, balai RW, dan bank sampah."
    }
  ],

  CAMPAIGNS: [
    {
      id: "CMP-01",
      title: "Gerakan Bebas Saluran Tersumbat Musim Hujan Tembalang",
      district: "Kec. Tembalang",
      organizer: "Penggerak Lingkungan RW 04 Tembalang",
      status: "Sedang Berjalan",
      targetLabel: "15 titik saluran",
      progress: 73,
      volunteers: 22,
      quota: 30,
      linkedReportId: "CVR-004",
      photo: "assets/img/svc-waste.jpg",
      summary: "Pemetaan dan pembersihan berkala grill drainase di titik rawan genangan bersama warga dan [NAMA DINAS B]."
    },
    {
      id: "CMP-02",
      title: "Audit Titik Gelap Koridor Pejalan Kaki Pusat Kota",
      district: "Kec. Semarang Tengah",
      organizer: "Forum Warga Peduli Pedestrian Semarang Tengah",
      status: "Terbuka Relawan",
      targetLabel: "10 koridor jalan",
      progress: 50,
      volunteers: 15,
      quota: 25,
      linkedReportId: "CVR-002",
      photo: "assets/img/report-pju.jpg",
      summary: "Pendataan titik lampu padam dan penyeberangan gelap untuk diteruskan secara terstruktur ke [NAMA DINAS A]."
    }
  ]
};
