let marks = [80,45,90,60,30];

for(let i = 0; i < marks.length ; i++){
    let x = document.getElementById('demo');
    if(marks[i] < 50){
      x.innerHTML += 'Student '+ i + ' is ' +  'fail' + "<br>";
    }
    else{
        x.innerHTML += 'Student '+ i + ' is ' +'pass' + "<br>";
    }
}

//2nd
let cart = [100,250,75,600,300];
    let sum = 0;

for(let val of cart){
     sum = sum + val;
}
    console.log('total bill = ' + sum);
    if(sum > 1000 ){
        console.log('Free dilievry');
    }

    //3rd
    let username = 'admin';
    let password ='12345';
    if (username == 'admin' && password == '12345'){
        console.log('Login successfull');
    }
    else if (username != 'admin'){
        console.log('invalid username');
    }
    else if(password != '12345'){
        console.log('invalid password');
    }
    else{
        console.log('Invalid');
    }

    //4th
    let student = {
        Nmae : 'Qudsia',
        Age : 19,
        SGPA : 3.60,
        Department : 'Software Engineering'
    }
    console.log(`Student Information:\nName : ${student.Nmae} \nAge : ${student.Age} \nSGPA : ${student.SGPA} \nDepartment : ${student.Department}`);


    //5th
    let temp = 38;
    if(temp <10){
        console.log('very cold');
    }
    else if (temp <=20 && temp >=10){
        console.log('cold');
            }
        else if (temp <=30 && temp >=21){
            console.log('Normal');
        }
        else if(temp <=31 && temp >=40){
            console.log('Hot');
        }
        else{
            console.log('very hot');
        }

        //6th
        let secret = 7;
        let guess = 5;
        if(guess > secret){
            console.log('Higher');
        }
        else if(guess < secret){
            console.log('lower');
        }
        else{
            console.log('correct');
        }

        //7th
        let user = {
         Nmae : 'Qudsia',
        Age : 19,
        SGPA : 3.60,
        Department : 'Software Engineering'
    }
    function showProfile(){
                console.log(`Student Information:\nName : ${user.Nmae} \nAge : ${user.Age} \nSGPA : ${user.SGPA} \nDepartment : ${user.Department}\nUniversity : ${user.University}`);

    }
        if(user.SGPA > 3.00){
            console.log('excellent');
        }
        else{
            console.log('needs improvement');
        }
        user.University = 'UOG';
            showProfile();



