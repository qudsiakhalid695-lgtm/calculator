let aa = document.querySelector('#btn');
aa.onclick = function() {
    alert('Welcome to new users!');
}

//2
let bb = document.querySelector('#btn1');
bb.onclick = function(){
    document.getElementById('demo').innerHTML = ('Welcome Qudsia');
}

let cc = document.querySelector('#btn2');
cc.onclick = () => {
    document.getElementById('demo1').innerHTML = 'I love DOM';
}

let a = document.querySelector('#btn3');
a.onclick = function(){
    document.getElementById('img1').src = 'off.jpg';
}

let x = document.querySelector('#btn4');
x.onclick = function(){
    document.getElementById('demo2').style.backgroundColor = 'pink';
}

let xx = document.querySelector('#btn5');
xx.ondblclick = () => {
    document.getElementById('demo3').style.color = 'red';
}

let yy = document.querySelector('#btn6');
yy.ondblclick = () =>{
    document.getElementById('demo4').style.visibility = 'hidden';
}

let s = document.querySelector('#name');
s.oninput = () =>{
    console.log('typing...');
}

let inputb = document.querySelector('#input');
let outputb = document.querySelector('#output');
inputb.oninput = function(){
    outputb.innerHTML = inputb.value;
}

let n1 = document.querySelector('#name1');
let n2 = document.querySelector('#names');
n1.oninput = function(){
    n2.innerHTML = 'Hello ' + n1.value;
}

let zz = document.getElementById('boz');
let zzz = document.getElementById('boz1');
zz.onchange = function (){
    zzz.innerHTML = zz.value.toUpperCase();
}

let am = document.getElementById('quick');
let amm = document.getElementById('change');
am.onfocus = function(){
    amm.style.backgroundColor = am.value;
}

let res = document.getElementById('myform');
res.onsubmit = function(event) {
        event.preventDefault();
    alert('form submitted');
}