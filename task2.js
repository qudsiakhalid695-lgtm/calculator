let marks = 75;
let result = document.getElementById('demo');
if(marks >=80){
result.innerHTML = 'Excellent';
}
else if(marks <=79 || marks >= 50){
    result.innerHTML = 'Pass';
}
else{
    result.innerHTML = 'Fail';
}

//2nd
let array = [100,250,50,300];
let sum = 0;
for (let arr of array){
    sum = sum + arr;
}
console.log(sum);

//3rd
let user = {
    title : 'it ends with us',
    author : 'Johnes',
    pages : 390
}
console.log(user.author);
user.pages = 400;
user.price = 600;
console.log(user);

//4th
let num = 7;
let res = " ";
for(let i = 1; i <=10; i++){
    res += `7 * ${i} = ${num * i}\n`;
}
console.log(res);

//5th 
let password = 'abc123';
if(password.length >= 8){
    console.log('Strong password');
}
else{
    console.log('weak password');
}


//6th
let colors = ['red', 'blue','green','black'];
for(i = 3; i>=0; i--){
    console.log(colors[i]);
}

//7th
let numbers = [12,5,18,925,30];
for(let num of numbers){
    if(num > 10){
        console.log(num);
    }
}