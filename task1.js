let a = document.querySelector('#btn');
a.onclick = function(){
    document.getElementById('demo').innerHTML = 'Welcome Qudsia';
}

//2nd
let age = 16;
if (age >=18){
console.log('you can vote');
}
else {
    console.log('You cant vote');
}

//3rd 
for(let i = 0; i <= 20; i++){
    if(i % 2 == 0){
        console.log(i);
    }
}

//4th 
let fruits = ['banana' ,'orange' , 'apple' , 'grapes'];
// fruits.forEach(function(val){
//     console.log(val);
// })
// for(let i = 0; i <fruits.length; i++){
//     console.log(fruits[i]);
// }
for(let fruit of fruits){
    console.log(fruit);
}

//5th
let person = {
    name : 'Qudsia',
    age : 19,
    city : 'Daska'
}
console.log(person.name);