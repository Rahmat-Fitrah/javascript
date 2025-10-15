function hitungTarif(umur, tinggi) {
  let tarifDasar = 0;
  let tarifTambahan = 0;
  let pesan = "";

  if (umur < 1) {
    return "Umur di bawah 1 th Dilarang masuk";
  }

  else if (umur < 3) {
    tarifDasar = 30000;
    if (tinggi > 70) {
      tarifTambahan = 10000;
    }
  }

  else if (umur < 7) {
    tarifDasar = 40000;
    if (tinggi > 120) {
      tarifTambahan = 15000;
    }
  }

  else if (umur < 10) {
    tarifDasar = 50000;
    if (tinggi > 150) {
      tarifTambahan = 20000;
    }
  }

  else {
    tarifDasar = 80000;
  }

  const totalTarif = tarifDasar + tarifTambahan;

  const totalTarifFormatted = totalTarif.toLocaleString('id-ID', {
    style: 'currency',
    currency: 'IDR'
  });

  pesan = `Tarif untuk anak umur ${umur} tahun dengan tinggi ${tinggi} cm adalah ${totalTarifFormatted}. (Tarif Dasar : ${tarifDasar} + Tambahan: ${tarifTambahan})`;
  
  return pesan;
}

// --- Contoh Penggunaan Program ---
console.log("========================================================================================================");
console.log("-------------------------------------------- Contoh Kasus-----------------------------------------------");
console.log("========================================================================================================");

console.log(hitungTarif(0.5, 60)); 

console.log(hitungTarif(2, 65)); 

console.log(hitungTarif(2, 75)); 
