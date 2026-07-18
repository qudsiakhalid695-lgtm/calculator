let score = 50;
let grade;
if( score <=100 && score >= 80){
    grade = 'A';
}
else if( score <=89 && score >= 70){
    grade = 'B';
}
else if( score <= 69 && score >= 60){
    grade = 'C';
}
else if( score <= 59 && score >= 50){
    grade = 'D';
}
else{
    grade = 'F';
}
document.getElementById('demo').innerHTML = 'Your grade is ' + grade ;