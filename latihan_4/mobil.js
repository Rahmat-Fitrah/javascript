let mobil = {
    merk: "Toyota",
    tahun: 2020,
    warna: "Merah",
    posisi: "sedang berjalan",
    jalan: function(){
        console.log(` ${this.merk} tahun ${this.tahun} posisi ${this.posisi} `);
    }
};


mobil.merk = "Bugati";
mobil.tahun = 2025;
mobil.posisi = "sedang behenti";
// mengakses projek
console.log(mobil.merk);
console.log(mobil.warna);

//memanggil  method
mobil.jalan();