/*
  DAFTAR MATERI LAB
  ==========================
  Halaman utama dibangun dari daftar ini. Untuk menambah materi PDF atau sample,
  cukup ubah file ini (bisa langsung lewat GitHub: buka file > ikon pensil > Commit).

  Struktur folder yang disarankan per section:
    /<slug>/index.html        lab interaktif
    /<slug>/materi/<file>.pdf materi PDF
    /<slug>/sample/<file>.zip file sample (kecil, < 25 MB per file)

  Setiap section:
    slug      nama folder (huruf kecil, pakai tanda -)
    title     nama section
    status    'ready' (lab sudah ada) atau 'soon' (belum ada)
    summary   satu kalimat untuk kartu
    detail    penjelasan singkat di panel
    facts     angka-angka kecil [nilai, keterangan]
    lab       alamat lab, atau null jika belum ada
    labs      opsional, lab tambahan: [{ label: 'Lembar latihan', href: 'slug/lembar/' }]
    slides    alamat presentasi (presentasi/?d=<slug>), atau null
    pdf       daftar materi PDF:   { name: 'Judul', href: 'slug/materi/file.pdf', size: '2,1 MB' }
    sample    biarkan []. Cukup upload file bernama  sample.zip  ke folder  <slug>/sample/
              di GitHub; tombol Sample di halaman utama otomatis aktif dan langsung
              mengunduh file itu (ukuran terbaca otomatis). Tidak perlu mengubah file ini.
              Opsional: isi daftar manual { name, href, size, note } bila sample lebih dari satu
              atau disimpan di luar (GitHub Release, Google Drive).
    sampleNote  catatan yang muncul saat sample diunduh, mis. 'Password ZIP: infected'
    tools     daftar tools yang perlu diunduh peserta. Tempel link share Google Drive apa adanya
              (mis. https://drive.google.com/file/d/XXXX/view?usp=sharing); halaman akan
              mengubahnya otomatis jadi link unduh langsung. Pastikan akses file di Drive:
              "Siapa saja yang memiliki link". Contoh:
                tools: [
                  { name: 'Autopsy 4.21', href: 'https://drive.google.com/file/d/XXXX/view?usp=sharing', size: '1,1 GB', note: 'Windows 64-bit' }
                ]
              Link folder Drive (drive/folders/...) dibuka di tab baru; peserta klik Download di sana.
              Satu tool: tombol Tools langsung mengunduh. Lebih dari satu: muncul daftar pilihan.
              Biarkan [] bila section tidak butuh tools (tombol Tools nonaktif).
*/
window.LAB_SECTIONS = [
  {
    slug: 'cti-apt-profiling',
    title: 'Cyber Threat Intelligence',
    short: 'CTI',
    status: 'ready',
    summary: 'Membaca laporan APT dan menentukan grup mana yang relevan bagi organisasi.',
    detail: 'Sepuluh profil grup APT dari laporan open source. Untuk setiap grup, peserta memutuskan Related, Partial, atau Unrelated bagi organisasi peserta dan menuliskan alasannya. Ringkasan prioritas terisi otomatis dan bisa diunduh.',
    facts: [['10', 'grup APT'], ['17', 'sumber laporan']],
    lab: 'cti-apt-profiling/',
    slides: 'presentasi/?d=cti-apt-profiling',
    slidesCount: 121,
    pdf: [
      { name: 'Cyber Threat Intelligence (versi presentasi)', href: 'cti-apt-profiling/materi/Cyber-Threat-Intelligence.pdf', size: '1,5 MB · 121 halaman' }
    ],
    sample: [],
    tools: [
      { name: 'Lab for Windows', href: 'https://drive.google.com/drive/folders/1iWCWERwAXtMTfqHTpWtO1zsHGy78R5eU?usp=sharing', note: 'Windows' },
      { name: 'Lab for Mac', href: 'https://drive.google.com/drive/folders/1YOQcpMzFQNO8x4diBKXE42DC6n7GepPf?usp=sharing', note: 'macOS' }
    ]
  },
  {
    slug: 'threat-hunting-lab',
    title: 'Threat Hunting',
    short: 'Threat Hunting',
    status: 'ready',
    summary: 'Mencari jejak penyerang di log firewall, salinan bukti, dan event log Windows.',
    detail: 'Satu kasus di jaringan fiktif Nusantara: log firewall 30 hari, salinan bukti lima host untuk dipindai dengan Loki-RS, dan event log Windows untuk Hayabusa. Peserta menyusun IOC dari laporan APT, memperbaiki aturan Sigma, lalu menulis laporan singkat.',
    facts: [['3', 'alat: Firewall, Loki-RS, Hayabusa'], ['4', 'bagian tugas']],
    lab: 'threat-hunting-lab/',
    slides: 'presentasi/?d=threat-hunting-lab',
    slidesCount: 49,
    pdf: [
      { name: 'Cyber Threat Hunting', href: 'threat-hunting-lab/materi/Threat-Hunting.pdf', size: '5,6 MB · 102 halaman' }
    ],
    sample: [],
    tools: [
      { name: 'Lab for Windows', href: 'https://drive.google.com/drive/folders/1OqZGPqeRRylr3weKtu5WbX8aZptBl9L1?usp=sharing', note: 'Windows' },
      { name: 'Lab for Mac', href: 'https://drive.google.com/drive/folders/14mM_GMTp5n3T6B09K6GVrAWdC-RIDQ6l?usp=sharing', note: 'macOS' }
    ]
  },
  {
    slug: 'malware-analysis',
    title: 'Malware Analysis',
    short: 'Malware Analysis',
    status: 'ready',
    summary: 'Triage, analisis statis, skrip, dinamis, dan jaringan, berurutan sesuai slide.',
    detail: 'Latihan dari Section 3 sampai Section 8: triage dan analisis statis, analisis kode dan skrip, analisis dinamis, analisis jaringan, dan latihan akhir. Setiap pertanyaan punya jawaban pasti yang diperiksa otomatis.',
    facts: [['36', 'latihan'], ['292', 'soal']],
    lab: 'malware-analysis/',
    slides: 'presentasi/?d=malware-analysis',
    slidesCount: 95,
    pdf: [
      { name: 'Malware Analysis: Teori', href: 'malware-analysis/materi/Malware-Analysis-Teori.pdf', size: '1,5 MB · 95 halaman' }
    ],
    sample: [],
    tools: [
      { name: 'Lab for Windows', href: 'https://drive.google.com/drive/folders/1C-ITHIEBuyGD0Oge-pk0M6es0RugUJM2?usp=sharing', note: 'Windows' },
      { name: 'Lab for Mac', href: 'https://drive.google.com/drive/folders/1zWFbkq7zcLDg_tpu_5fm8IXbRbESh0fb?usp=sharing', note: 'macOS' }
    ]
  },
  {
    slug: 'digital-forensic',
    title: 'Digital Forensic',
    short: 'Digital Forensic',
    status: 'ready',
    summary: 'Memeriksa barang bukti perkara fiktif Operasi KABUT GELAP dengan Autopsy.',
    detail: 'Sebelas barang bukti dari satu perkara fiktif, mulai dari flashdisk pelaku phishing, laptop korban BEC, sampai ujian akhir di file server. Setiap barang bukti punya skenario, pertanyaan penyidik, dan tingkat kesulitan.',
    facts: [['11', 'barang bukti'], ['Autopsy', 'alat utama']],
    lab: 'digital-forensic/',
    slides: 'presentasi/?d=digital-forensic',
    slidesCount: 401,
    pdf: [
      { name: 'Digital Forensics', href: 'digital-forensic/materi/Digital-Forensics.pdf', size: '0,9 MB · 83 halaman' }
    ],
    sample: [],
    tools: [
      { name: 'Lab for Windows', href: 'https://drive.google.com/drive/folders/1onViZdwYyjrARuPwpiiKSickYVvxyIqj?usp=sharing', note: 'Windows' }
    ]
  },
  {
    slug: 'phishing-ir',
    title: 'Phishing & Incident Response',
    short: 'Phishing & IR',
    status: 'ready',
    summary: 'Analisis email phishing, triage di SIEM, sampai penanganan insiden dan laporan.',
    detail: 'Satu hari penuh di perusahaan fiktif PT Arunika Samudra Logistik: membaca email mentah dan header, membedah link AiTM dan lampiran ClickFix, mencari di Wazuh, menelusuri login Zimbra dan BEC, memeriksa laptop korban, lalu menahan insiden dan menulis laporan. Lab simulasi berisi tiga mesin; jawaban ditulis di lembar latihan.',
    facts: [['10', 'bab materi'], ['2', 'lab case']],
    lab: 'phishing-ir/',
    labs: [
      { label: 'Lembar latihan', href: 'phishing-ir/lembar/' }
    ],
    slides: 'presentasi/?d=phishing-ir',
    slidesCount: 107,
    pdf: [
      { name: 'Phishing Analysis, Triage & Incident Response', href: 'phishing-ir/materi/Phishing-Triage-IR.pdf', size: '2,3 MB · 127 halaman' }
    ],
    sample: [],
    tools: [
      // { name: 'Nama Tool', href: 'LINK_GOOGLE_DRIVE', size: '', note: '' }
    ]
  }
];
