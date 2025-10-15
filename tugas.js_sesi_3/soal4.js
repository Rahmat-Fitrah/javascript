function hitungTotalKalori(durasiLari, durasiPushup, durasiPlank) {

  // --- Rumus Pembakaran Kalori per Menit ---
  
  const kaloriPerMenitLari = 60 / 5; // 12kalori Lari permenit
  
  const kaloriPerMenitPushup = 200 / 30; // 6.6666...kalori Push-up permenit
  
  const kaloriPerMenitPlank = 5 / 1; // 5 kalori Plank permenit

  // --- Hitung Total Kalori untuk Setiap Aktivitas ---
  
  // Pastikan durasi yang dimasukkan tidak negatif
  const totalKaloriLari = (durasiLari > 0 ? durasiLari : 0) * kaloriPerMenitLari;
  const totalKaloriPushup = (durasiPushup > 0 ? durasiPushup : 0) * kaloriPerMenitPushup;
  const totalKaloriPlank = (durasiPlank > 0 ? durasiPlank : 0) * kaloriPerMenitPlank;

  // --- Hitung Total Keseluruhan ---
  const totalKaloriDibakar = totalKaloriLari + totalKaloriPushup + totalKaloriPlank;

  // Menggunakan Math.round() agar hasil pembulatan terlihat lebih rapi
  return Math.round(totalKaloriDibakar); 
}

// --- Contoh Penggunaan Program ---

const durasiAktivitas = { //kita tinggal megubah durasi aktifitas yg kita lakukan
  lari: 9,  //menit
  pushup: 70,  //menit
  plank: 5  //menit
};

const total1 = hitungTotalKalori(
  durasiAktivitas.lari,
  durasiAktivitas.pushup,
  durasiAktivitas.plank
);

console.log(`Durasi Aktivitas 1: Lari ${durasiAktivitas.lari}m, Push-up ${durasiAktivitas.pushup}m, Plank ${durasiAktivitas.plank}m`);
console.log(`Total Kalori Dibakar (Aktivitas 1): ${total1} kalori`);