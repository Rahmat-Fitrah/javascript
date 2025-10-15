var motoGP =[
    {
        circuit: 'Losail',
        location: 'Qatar',
        winner: {
            firstName: 'Andrea',
            lastName: 'Dovizioso',
            country: 'Italy'
        }
    },
    {
        circuit: 'Autodromo',
        location: 'Argentine',
        winner: {
            firstName: 'Cal',
            lastName: 'Crutchlow',
            country: 'UK'
        }
    },
     {
        circuit: 'De Jerez',
        location: 'Spain',
        winner: {
            firstName: 'valentino',
            lastName: 'Rosi',
            country: 'Italy'
        }
    },
    {
        circuit: 'Mugello',
        location: 'Italy',
        winner: {
            firstName: 'Adrea',
            lastName: 'Dovizioso',
            country: 'Italy'
        }
    },
];

let groupedData = motoGP.reduce((acc, race) => {
    let country = race.winner.country; //Mengambil negara asal pemenang
    let winnerName = `${race.winner.firstName} ${race.winner.lastName}`; //Menggabungkan nama depan dan nama belakang
    let winLocation = `${race.circuit}, ${race.location}`; //Menggabungkan nama sirkuit dan lokasi sirkuit 

    if (!acc[country]) { //Mengecek apakah propeti udah ada kalau tidak ada benilai true
        acc[country] = {  //menjadi objek baru
            winningCircuits: [],
            totalWin: 0
        };
    }

    acc[country].winningCircuits.push({
        name: winnerName,
        winLocation: winLocation
    });

    acc[country].totalWin += 1;

    return acc;
}, {});

console.dir(groupedData, { depth: null });