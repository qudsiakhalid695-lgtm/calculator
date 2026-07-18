let page = document.getElementById('demo');
page.innerHTML = 'Hello World'; //to modifyy this ids inner content(heloo)'\
page.style.color ='pink';
page.style.background = 'black';
// let res = document.getElementsByTagName('p');
let res = document.getElementById('demo1');
res.textContent = 'Hello G';//just read content
let one = document.getElementById('pic');
one.src = 'off.jpg';//to change source 
document.getElementById('img1').setAttribute('src', 'simp.jpg');
document.querySelector('input').setAttribute('placeholder','Enter the name');
let para = document.createElement('p'); //just to create new tags
para.textContent = 'HIIII';
document.body.append(para);
 document.getElementById('btn').onclick = function(){
    alert('hiiii');
}
let her = document.getElementById('id01');
her.innerHTML = 'Qudsia Khalid';
let a = document.getElementById('demo2');
a.innerHTML = 'Abdullah';
a.style.color = 'green';
let two = document.getElementById('demo3');
two.innerHTML = 'Date : ' + Date();
let the = document.createElement('class');
the.innerText = 'This is awesome!';
document.body.append(the);
document.write('Awwww');
document.getElementById('demo2').style.fontSize = '40px';
function myclr(){
    document.getElementById('her').style.color = 'orange';
}
function hidee(){
    document.getElementById('hide').style.visibility = 'hidden';
}
function showw(){
    document.getElementById('hide').style.visibility = 'visible';
}