// Seluruh isi portofolio. Sumber: CV.md, README/docs tiap repo, data proyek YIAK, Company Profile YIAK.
export const DATA = {
  email: 'yudistioizza@gmail.com',
  wa: '6285183169033',
  waShow: '+62 851-8316-9033',
  linkedin: 'https://linkedin.com/in/yudistio-izza-al-farisi',
  github: 'https://github.com/Yudistioizza',
  jobs: [
    {
      when: 'Okt 2026 - sekarang', role: 'Application Developer (kontrak)', org: 'PT Mitra Integrasi Informatika, ditempatkan di MIND ID', place: 'Jakarta',
      points: [
        'Upgrade versi PHP dan framework dua website publik perusahaan dengan Docker, pindah ke server baru bersama tim infrastruktur, lengkap dengan laporan CR, UAT, dan deployment.',
        'Mendata versi PHP seluruh aplikasi perusahaan dan menyusun prioritas upgrade.',
        'Mengembangkan fitur Risk Management di EDMS Legal (ELO): metadata, skor matriks risiko otomatis, dan dashboard peta risiko, lalu mendemokannya ke pengguna.',
        'Membangun aplikasi Power Apps dengan form dan koneksi data sesuai kebutuhan pengguna.',
        'Membantu perbaikan bug dan pengecekan SSL aplikasi Mendix, serta UAT InterMIND, GCG, dan ITSM (Jira).'
      ], tech: ['PHP', 'Laravel', 'CodeIgniter', 'Docker', 'ELO', 'Power Apps', 'Mendix']
    },
    {
      when: 'Jun 2026 - Jul 2026', role: 'Freelance Project Manager, Web', org: 'INTEX Indonesia, HIP Land, Limus Biz Estate (grup Hero)', place: 'Bekasi',
      points: [
        'Memimpin pembuatan website INTEX Indonesia dari kebutuhan sampai rilis, 1 bulan.',
        'Memulihkan HIP Land dari gangguan dan membereskan konflik tema serta plugin lama, 1 bulan.',
        'Menyelesaikan perbaikan website Limus Biz Estate, 1 bulan.',
        'Mengelola jadwal tiga proyek dan menulis panduan pengguna untuk serah terima.'
      ], tech: ['WordPress', 'HTML/CSS', 'Requirements', 'Timeline', 'Dokumentasi']
    },
    {
      when: 'Mei 2026 - Sep 2026', role: 'Application Support', org: 'PT Praweda Sarana Informatika, Samudera Indonesia Group', place: 'Jakarta',
      points: [
        'Menyelesaikan 450+ tiket: bug aplikasi, masalah fungsi, dan selisih data di sistem pelayaran dan logistik.',
        'Mendiagnosis dan memperbaiki integritas data langsung lewat query database, sehingga eskalasi berulang berkurang.',
        'Menjadi kontak pertama antara pengguna dan TI, menerjemahkan keluhan menjadi akar masalah teknis.',
        'Menjaga SLA pada volume tiket tinggi.'
      ], tech: ['SQL', 'Troubleshooting', 'Ticketing', 'Root cause analysis']
    },
    {
      when: 'Sep 2024 - Agu 2025', role: 'Application Developer / IT Analyst (magang)', org: 'PT Mineral Industri Indonesia (MIND ID)', place: 'Jakarta',
      points: [
        'Portal Aplikasi. Developer utama sistem tiga lapis dari kebutuhan sampai produksi, 50+ pengguna, waktu mencari aplikasi turun 60%, tim TI mengelola 30+ aplikasi secara mandiri.',
        'Portal Tableau. Merancang dan merilis portal dashboard untuk eksekutif dengan kontrol akses PostgreSQL dan JWT/RBAC, kepuasan eksekutif 95%+.',
        'Ikut membangun website CSIRT berbasis WordPress.'
      ], tech: ['React', 'Node.js', 'Laravel', 'PostgreSQL', 'Tableau API', 'JWT']
    }
  ],
  edu: {
    school: 'Universitas Singaperbangsa Karawang', degree: 'S1 Informatika, lulus Februari 2026', gpa: 'IPK 3,54',
    thesis: 'Skripsi: sistem manajemen rumah kos berbasis web dengan Laravel dan metode Prototyping',
    lead: 'Kepala Divisi Special Event IMASIKA (2023-2024): memimpin 12 orang, 3 acara besar, 3+ sponsor'
  },
  certs: ['Belajar Dasar-Dasar DevOps (Dicoding, 2026)', 'Fundamental of Assistant Web Developer (Digitalent, 2026)', 'Dasar-Dasar Implementasi Kecerdasan Artifisial (Digitalent, 2025)'],
  stack: [
    { name: 'Mesin utama', sub: 'backend', items: { 'Laravel': ['Ruang', 'Kos', 'AppHub', 'InsightHub'], 'PHP': ['Ruang', 'Kos', 'Intex', 'HIP Land'], 'Livewire': ['Ruang', 'Kos'], 'Node.js': ['AppHub'], 'REST API': ['AppHub'] } },
    { name: 'Panel depan', sub: 'frontend', items: { 'React': ['AppHub', 'Situs ini'], 'Tailwind CSS': ['Ruang', 'Kos', 'AppHub'], 'TypeScript': ['Situs ini'], 'Next.js': ['Web YIAK'], 'HTML/CSS': ['Semua'] } },
    { name: 'Gudang data', sub: 'database', items: { 'PostgreSQL': ['Kos', 'Portal MIND ID'], 'MySQL': ['Ruang (didukung)'], 'SQL': ['450+ tiket support'], 'SQLite': ['Ruang', 'AppHub', 'InsightHub'] } },
    { name: 'Sambungan', sub: 'integrasi', items: { 'Microsoft Graph': ['Ruang'], 'Entra ID SSO': ['Ruang'], 'Midtrans': ['Intex'], 'Tableau API': ['Portal Tableau'], 'JWT': ['AppHub', 'Portal Tableau'] } },
    { name: 'Ruang kerja', sub: 'alat dan proses', items: { 'Docker': ['Upgrade PHP'], 'WordPress': ['Intex', 'HIP Land', 'Limus'], 'Power Apps': ['MIND ID'], 'Git': ['Semua'], 'UAT dan CR': ['MIND ID'], 'Ubuntu Server': ['Deploy'] } }
  ],
  projects: {
    ruang: {
      no: '6', title: 'Ruang', sub: 'Booking ruang rapat perusahaan',
      problem: 'Rebutan ruang rapat, jadwal bentrok, dan persetujuan ruang eksekutif lewat chat.',
      built: 'Cari dan pesan ruang dalam hitungan detik, cek bentrok saat mengetik, antrian persetujuan, dan undangan langsung masuk Outlook.',
      proof: ['Aturan booking di satu layanan, dikunci dalam transaksi database', '53 tes otomatis', 'SSO Entra ID, Microsoft Graph, audit log', 'Laporan utilisasi dan ekspor CSV'],
      stack: ['Laravel 12', 'Livewire 3', 'Tailwind 4', 'Microsoft Graph'], img: ['ruang-dasbor', 'ruang-kalender', 'ruang-laporan'],
      code: 'https://github.com/Yudistioizza/booking_meeting_room', year: '2026'
    },
    kos: {
      no: '5', title: 'Kos', sub: 'Manajemen rumah kos',
      problem: 'Kamar, tagihan, dan bukti transfer tercecer di buku dan chat WhatsApp.',
      built: 'Calon penghuni memilih kamar dari denah, penghuni mengunggah bukti bayar, pemilik memverifikasi dan menagih dari satu dasbor.',
      proof: ['Tunggakan dihitung otomatis dari riwayat bayar', 'Kamar dikunci saat dipilih, tidak bisa dobel booking', 'Laporan PDF dan Excel', 'Berawal dari skripsi S1 Informatika'],
      stack: ['Laravel 12', 'Livewire', 'Tailwind 4', 'PostgreSQL'], img: ['kos-kamar', 'kos-beranda', 'kos-ringkasan'],
      code: 'https://github.com/Yudistioizza/skripsi_kos', year: '2026'
    },
    apphub: {
      no: '4', title: 'AppHub', sub: 'Katalog aplikasi perusahaan',
      problem: 'Karyawan tidak tahu aplikasi apa saja yang tersedia dan tautannya tercecer.',
      built: 'Etalase publik dengan pencarian dan filter, REST API, serta back office untuk tim admin.',
      proof: ['Versi asli dipakai 50+ pengguna, 30+ aplikasi', 'Waktu mencari aplikasi turun 60%', 'JWT, Swagger, MFA, dan pembagian role', 'Etalase tetap tampil saat API mati'],
      stack: ['React', 'Node.js', 'Express', 'Laravel 11'], img: ['apphub-publik', 'apphub-konten'],
      code: 'https://github.com/Yudistioizza/portal_aplikasi', year: '2025'
    },
    insight: {
      no: '3', title: 'InsightHub', sub: 'Portal dashboard BI',
      problem: 'Tautan dashboard tersebar, dan semua orang bisa melihat angka yang bukan haknya.',
      built: 'Satu pintu dashboard. Menu dan isi yang terlihat mengikuti role setiap pengguna.',
      proof: ['Sidebar bertingkat dari database, per role', 'Dashboard di iframe sandbox', 'Akun nonaktif otomatis dikeluarkan', '14 tes fitur (Pest)'],
      stack: ['Laravel 12', 'AdminLTE', 'Vite', 'Pest'], img: ['insighthub-logistik', 'insighthub-beranda'],
      code: 'https://github.com/Yudistioizza/portal_dashboard_api', year: '2025'
    }
  },
  clients: [
    { id: 'intex', name: 'Intex Indonesia', kind: 'Toko online resmi', img: 'intex-beranda', url: 'https://intex.id', text: 'Redesign penuh toko online PT Hero Intiputra. Katalog 80+ produk di 20+ kategori, pembayaran Midtrans, ongkir otomatis, dan perawatan setelah rilis.', tech: 'WordPress, WooCommerce, Midtrans', by: 'Yudis dan Alvito' },
    { id: 'hip', name: 'HIP Land', kind: 'Company profile dua bahasa', img: 'hipland-beranda', url: 'https://hipland.co.id', text: 'Katalog 9 properti komersial di Jakarta, Bekasi, Bogor, Tangerang, dan Cilegon, ditambah pengelolaan data Google Maps tiap properti.', tech: 'WordPress, Google Business Profile', by: 'Yudis dan Alvito' },
    { id: 'limus', name: 'Limus Biz Estate', kind: 'Perbaikan website', img: null, url: null, text: 'Perbaikan website unit bisnis grup Hero, selesai dalam satu bulan bersama panduan pengguna.', tech: 'WordPress', by: 'Yudis' }
  ],
  services: ['Company profile', 'Toko online', 'Sistem internal', 'Dashboard', 'Aplikasi mobile', 'Perawatan website']
};
