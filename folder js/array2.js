let fruits =[
    ["Apple", 10000],
    ["Wartermelon", 15000],
    ["Banana", 7000],
    ["Orange", 12000],

];

console.log(`${fruits[2][1]}`)
for (let b = 0; b < fruits.length; b++){
    for (let k =0; k < fruits.length; k++) {
        console.log(fruits[b][k]);
    }
}

for (let buah of fruits){
    console.log(`Nama: ${buah[0]}, Harga: ${buah[1]}`);
}