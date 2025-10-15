function analisaMafia(nama, umur, tempatTinggal, uangTabungan) {
  let pangkat = null; // Variabel untuk menyimpan pangkat yang dicurigai

  // --- Kriteria Don ---
  const isDonAge = umur > 40;
  const isDonLocation = ['Nevada', 'New York', 'Havana'].includes(tempatTinggal);
  const isDonSavings = uangTabungan > 10000000; // > $10,000,000

  if (isDonAge && isDonLocation && isDonSavings) {
    pangkat = "Don";
  }

  // --- Kriteria Underboss (Hanya cek jika belum teridentifikasi) ---
  if (!pangkat) {
    const isUnderbossAge = umur >= 25 && umur <= 40;
    const isUnderbossLocation = ['New Jersey', 'Manhattan', 'Nevada'].includes(tempatTinggal);
    // Tabungan harus tepat antara $1,000,000 dan $2,000,000 (inklusif)
    const isUnderbossSavings = uangTabungan >= 1000000 && uangTabungan <= 2000000;

    if (isUnderbossAge && isUnderbossLocation && isUnderbossSavings) {
      pangkat = "Underboss";
    }
  }

  // --- Kriteria Capo (Hanya cek jika belum teridentifikasi) ---
  if (!pangkat) {
    const isCapoAge = umur >= 18 && umur <= 24;
    const isCapoLocation = ['California', 'Detroit', 'Boston'].includes(tempatTinggal);
    const isCapoSavings = uangTabungan < 1000000; // < $1,000,000
    
    if (isCapoAge && isCapoLocation && isCapoSavings) {
      pangkat = "Capo";
    }
  }

  // --- Output Program ---
  if (pangkat) {
    // Kasus A: Dicurigai sebagai anggota mafia
    return `${nama} kemungkinan adalah seorang anggota mafia dengan ${pangkat}.`;
  } else {
    // Kasus B: Tidak memenuhi syarat
    // Menggunakan "[Nama] tidak mencurigakan." sebagai pelengkap output yang terpotong.
    return `${nama} tidak mencurigakan.`;
  }
}

console.log("--- Analisis Kasus ---");

console.log(
  analisaMafia("Salvatore", 55, "Havana", 12500000)
);

console.log(
  analisaMafia("Michael", 32, "Manhattan", 1800000)
);