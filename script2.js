let num = prompt('Enter a num');
if( num % 5 == 0){
    result = num + ' is multiple of 5';
}
else{
    result = num + ' is not multiple of 5';
}
document.getElementById('demo').innerHTML = result;