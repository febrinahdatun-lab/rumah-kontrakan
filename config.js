const CONFIG = {
  // Google Apps Script Web App URL (leave empty to use the fallback static mapping below)
  // Example: "https://script.google.com/macros/s/.../exec"
  appsScriptUrl: "https://script.google.com/macros/s/AKfycbwzsnqnzn5Nr-tUWTg30WLheVUVKrkLidEO8H7K3TmY0X8iLTDA6vyQ6Yiv-janRsytTg/exec",

  // Fallback static mapping of Google Drive File IDs (retrieved automatically from folder)
  // To update this automatically, please deploy google-apps-script.gs and paste the Web App URL above.
  assets: {
    video: {
      name: "Video Dokumentasi",
      id: "1yCVY31L0v6GWBMhucZ5zj0UJIpymaGCO", // Placeholder folder ID, replace with actual video file ID or use apps script
      embedUrl: "https://drive.google.com/file/d/1yCVY31L0v6GWBMhucZ5zj0UJIpymaGCO/preview"
    },
    photos: [
      { name: "1. Cover.png", id: "1yCVY31L0v6GWBMhucZ5zj0UJIpymaGCO", tag: "Cover" }
      // The rest of the photos will be loaded from the Google Apps Script once configured.
      // Alternatively, insert the file IDs from the new Google Drive folder here manually.
    ]
  },

  // Owner contact details
  owner: {
    name: "Febri Nahdatun",
    photoUrl: "https://drive.google.com/thumbnail?id=1SWtNTC7S035nmC2l7R39w-vGOfdhgtaC&sz=w200",
    whatsapp: "https://api.whatsapp.com/send/?phone=6287888893111&text=Halo%20Pak%20Febri%2C%20saya%20tertarik%20untuk%20menyewa%20kontrakan%20rumah.&type=phone_number&app_absent=0",
    telegram: "https://t.me/fbrnhdtn"
  },

  // House Specifications & Info
  details: {
    tipe: "Kontrakan Rumah",
    harga: {
      bulanan: 700000
    },
    spesifikasi: [
      { label: "Harga Sewa", value: "Rp 700.000/bln (Bisa Nego)", icon: "dollar-sign" },
      { label: "Kamar Mandi", value: "1", icon: "droplet" },
      { label: "Pembagian Ruang", value: "Ruang Sekat 1", icon: "grid" },
      { label: "Akses Jalan", value: "Hanya Masuk Motor", icon: "navigation" },
      { label: "Rekomendasi", value: "Karyawan Sendiri / Mahasiswa", icon: "user" }
    ],
    fasilitas: [
      { name: "Air Sumur", desc: "Air sumur bersih gratis / termasuk fasilitas kontrakan.", icon: "droplet" },
      { name: "Listrik Token 900 Watt", desc: "Sistem listrik prabayar 900 watt, pembayaran mandiri (bayar sendiri).", icon: "zap" },
      { name: "Ruang Sekat 1", desc: "Ruangan sudah disekat sehingga lebih privasi dan nyaman.", icon: "layout" },
      { name: "Kamar Mandi", desc: "Kamar mandi pribadi di dalam.", icon: "home" },
      { name: "Fasilitas Mahasiswa", desc: "Khusus mahasiswa, bisa disediakan kasur, bantal, dan kipas angin (tanpa sprei dan lemari).", icon: "briefcase" }
    ],
    lokasi: {
      alamat: "Gang Apun Rt. 01/09, Jalan Raden Sanim, Kelurahan Tanah Baru, Kecamatan Beji, Kota Depok, Jawa Barat 16426",
      jarakStasiun: "± 15 Menit ke Universitas Indonesia (UI) | ± 10 Menit ke RS Graha Permata Ibu | ± 15-20 Menit ke Stasiun Depok Baru",
      mapsLink: "https://maps.app.goo.gl/search" // Update map link if needed
    }
  }
};
