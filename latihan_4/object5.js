let studentData = {
    name: "Andi",
    javaProgramningScore: 80,
    pythonProgramningSroce: 100,
    javascriptProgramningScore: 80,

    infoStudent: function() {
        return (
            "Name: " + this.name + "\n" +
            "Java Score:" + this.javaProgramningScore + "\n" +
            "Python Score:" + this.pythonProgramningSroce + "\n" +
            "JS Score: " + this.javascriptProgramningScore 
        );
    }
};

studentData.idNumber = "1102020";
console.log(studentData);
delete studentData.idNumber;
console.log(studentData);