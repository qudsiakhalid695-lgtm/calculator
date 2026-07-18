let a = document.querySelector('#btn1');
let b = document.querySelector('.expression');
let c = document.querySelector('#btn2');
let d = document.querySelector('.result');
let e = document.querySelectorAll('.btn');
let f = document.querySelectorAll('.num-btn,.op-btn');
let h = document.querySelector('.control-btn');
let i = document.querySelector('.control1-btn');
let j = document.querySelector('.res-btn');
d.innerHTML = '';
let isCalculatorON = false;
e.forEach(function(btn){
    btn.disabled = true;
});
//on btn
a.addEventListener('click', function(){
     isCalculatorON = true;
    b.innerHTML = 'Enter expression';
    d.innerHTML = 'result';
    e.forEach(function(btn){
        btn.disabled = false;
    })
})
//off btn
    c.addEventListener('click' , function(event){
        isCalculatorON = false;
        b.innerText = 'Press ON to start';
        d.innerText = '';
            e.forEach(function(btn){
                btn.disabled = true;
            })
        }
       
    )
//show values
f.forEach(function(btn){
    btn.addEventListener('click' ,function(event){
        if( !isCalculatorON ){
            return;
        }
                let g = event.target;
        if(b.innerText == 'Enter expression'){
        b.innerText = g.innerText;
        }
        else{
        b.innerText += g.innerText;
        }
    });
});
//all clear
h.addEventListener('click' , function(event){
    if (!isCalculatorON) {
    return;
}
    b.innerText = 'Enter expression';
    d.innerText = 'result';
})
//delete
i.addEventListener('click', function(event){
    if (!isCalculatorON) {
    return;
}
    b.innerText = b.innerText.slice(0,-1);
})
//equal
j.addEventListener('click' , function(event){
    d.innerText = eval(b.innerText);
})