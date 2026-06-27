// data/data.js
// Seluruh data aplikasi bersumber dari array statis (hardcode) sesuai ketentuan tugas

// ===== A. Data untuk Halaman Ringkasan Mata Kuliah (.map()) =====
export const mataKuliahList = [
  {
    id: 'mk-1',
    nama: 'Pemrograman Mobile',
    kode: 'IF-401',
    sks: 3,
    dosen: 'Dr. Ahmad Fauzi',
  },
  {
    id: 'mk-2',
    nama: 'Basis Data Lanjut',
    kode: 'IF-312',
    sks: 3,
    dosen: 'Dr. Sari Dewi',
  },
  {
    id: 'mk-3',
    nama: 'Kecerdasan Buatan',
    kode: 'IF-405',
    sks: 3,
    dosen: 'Dr. Rizal Hakim',
  },
  {
    id: 'mk-4',
    nama: 'Jaringan Komputer',
    kode: 'IF-308',
    sks: 2,
    dosen: 'Dr. Putri Indah',
  },
  {
    id: 'mk-5',
    nama: 'Rekayasa Perangkat Lunak',
    kode: 'IF-402',
    sks: 3,
    dosen: 'Dr. Hendra Putra',
  },
];

// ===== B. Data untuk Halaman Daftar Pertemuan (FlatList), minimal 10 item =====
export const pertemuanList = [
  {
    id: 'pt-1',
    matkul: 'Pemrograman Mobile',
    pertemuanKe: 1,
    topik: 'Pengenalan React Native',
    tanggal: '4 Sep 2025',
  },
  {
    id: 'pt-2',
    matkul: 'Basis Data Lanjut',
    pertemuanKe: 1,
    topik: 'Review SQL Dasar',
    tanggal: '5 Sep 2025',
  },
  {
    id: 'pt-3',
    matkul: 'Kecerdasan Buatan',
    pertemuanKe: 1,
    topik: 'Intro AI & Machine Learning',
    tanggal: '6 Sep 2025',
  },
  {
    id: 'pt-4',
    matkul: 'Pemrograman Mobile',
    pertemuanKe: 2,
    topik: 'Komponen & Props',
    tanggal: '11 Sep 2025',
  },
  {
    id: 'pt-5',
    matkul: 'Jaringan Komputer',
    pertemuanKe: 1,
    topik: 'Pengenalan Topologi Jaringan',
    tanggal: '12 Sep 2025',
  },
  {
    id: 'pt-6',
    matkul: 'Rekayasa Perangkat Lunak',
    pertemuanKe: 1,
    topik: 'Konsep Dasar SDLC',
    tanggal: '13 Sep 2025',
  },
  {
    id: 'pt-7',
    matkul: 'Basis Data Lanjut',
    pertemuanKe: 2,
    topik: 'Normalisasi Database',
    tanggal: '18 Sep 2025',
  },
  {
    id: 'pt-8',
    matkul: 'Pemrograman Mobile',
    pertemuanKe: 3,
    topik: 'State & Lifecycle',
    tanggal: '18 Sep 2025',
  },
  {
    id: 'pt-9',
    matkul: 'Kecerdasan Buatan',
    pertemuanKe: 2,
    topik: 'Algoritma Searching',
    tanggal: '19 Sep 2025',
  },
  {
    id: 'pt-10',
    matkul: 'Jaringan Komputer',
    pertemuanKe: 2,
    topik: 'IP Addressing & Subnetting',
    tanggal: '19 Sep 2025',
  },
  {
    id: 'pt-11',
    matkul: 'Rekayasa Perangkat Lunak',
    pertemuanKe: 2,
    topik: 'Requirement Engineering',
    tanggal: '20 Sep 2025',
  },
  {
    id: 'pt-12',
    matkul: 'Pemrograman Mobile',
    pertemuanKe: 4,
    topik: 'Handling List & FlatList',
    tanggal: '25 Sep 2025',
  },
];

// ===== C. Data untuk Halaman Jadwal per Hari (SectionList) =====
// Format sesuai kebutuhan SectionList: { title, data: [...] }
export const jadwalPerHari = [
  {
    title: 'Senin',
    data: [
      {
        id: 'sn-1',
        matkul: 'Pemrograman Mobile',
        ruangan: 'A201',
        jamMulai: '08.00',
        jamSelesai: '10.30',
      },
      {
        id: 'sn-2',
        matkul: 'Kecerdasan Buatan',
        ruangan: 'B102',
        jamMulai: '13.00',
        jamSelesai: '15.30',
      },
    ],
  },
  {
    title: 'Selasa',
    data: [
      {
        id: 'sl-1',
        matkul: 'Basis Data Lanjut',
        ruangan: 'C301',
        jamMulai: '09.00',
        jamSelesai: '11.30',
      },
      {
        id: 'sl-2',
        matkul: 'Jaringan Komputer',
        ruangan: 'Lab Jaringan',
        jamMulai: '13.00',
        jamSelesai: '14.40',
      },
    ],
  },
  {
    title: 'Rabu',
    data: [
      {
        id: 'rb-1',
        matkul: 'Rekayasa Perangkat Lunak',
        ruangan: 'A301',
        jamMulai: '10.00',
        jamSelesai: '12.30',
      },
    ],
  },
];
