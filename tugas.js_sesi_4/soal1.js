let studentScore = [
    {
        name : 'Andi',
        score : 90
    },
    {
        name : 'Rudi',
        score : 80
    },
    {
        name : 'Dira',
        score : 100
    },
]

let  studentWithHighestScore = studentScore.reduce((max, current) => {
  return (current.score > max.score) ? current : max;
});

console.log(`Siswa dengan nilai tertinggi adalah : ${studentWithHighestScore.name} dengan nilai ${studentWithHighestScore.score}.`);

console.log(`Nama : ${studentWithHighestScore.name}`);
console.log(`Nilai : ${studentWithHighestScore.score}`);