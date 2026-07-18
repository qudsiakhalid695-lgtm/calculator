let student = {
    name : 'Qudsia',
    age : 19,
    sgpa : 3.60
};
student.age = 20;
console.log(student.name); //Dot notation: 1st method
console.log(student['age']); // Another method : bracket notation

let car = {
    brand : 'Toyota',
    color : 'Black',
    price : 5000000
};
console.log(car.color);

let bag = {
    color : 'Pink',
    capacity : 5,
    book : 'Urdu'

};
bag.book = 'Maths'; // to change property value
bag.pocket = 4; // to add new property
console.log(bag.book);
console.log(bag.pocket);

let mobile = {
    brand : 'Samsung',
    price : 30000
};
mobile.color = 'Black';
console.log(mobile);

let person = {
    name : 'Ali',
    age : 17,
    greet : function (){
        console.log('Hello');
    }
};
console.log(person);
person.greet();

let user = {
    name : 'Sara',
    age : 28,
    hello : function(){
        console.log('Welcome ' + user.name);
    }
};
user.hello();

//With parameters
let stu = {
    name : 'Hamza',
    age : '25',
    intro : function(city){
        console.log('He lives in ' + city);
    }
};
stu.intro('Gujranwala');
stu.intro('karachi');

let gurl = {
    name : 'Qudsia',
    introduce : function(course){
        console.log(this.name + ' is studying ' + course);
    }
};
gurl.introduce('Software Engineering');
//return without parameters
let calculator = {
    color : 'Blue',
    add : function(){
        return 5+4;
    }
};
let res = calculator.add();
console.log(res);

 //return with parameters
 let calc = {
    color : 'Blue',
    add : function(a,b){
        return a + b;
    }
 };
 let resu = calc.add(6,4);
 console.log(resu);

 //without parameters
 let per = {
    name : 'Abdullah',
    age : '13',
    greet : function(){
        console.log('hello ' + this.name);
    }
 };
 per.greet();

 //with this return no parameters
 let human = {
    name : 'haroon',
    greet : function(){
        return this.name;
    }
 };
 let resul =  human.greet();
 console.log(resul);

 let user1 = {
    name : 'Ali',
    greet : function(){
        return('Hello ' + this.name);
    }
 };
 let result = user1.greet();
 console.log(result);

 let account = {
    owner : 'Ali',
    balance : 50000,
    showBalance(){
        return this.balance;
    }
 };
 let one = account.showBalance();
 console.log(one);

 //to change property in a function
 let user2 = {
    name : 'Ali',
    age : 20,
    birthday(){
        this.age = this.age + 1;
        this.name = 'Ahmed';
    }
 }
 //Firstly we'll call function then show object peoperty's value 
 user2.birthday();
 console.log( user2.name + ' is now ' + user2.age);

 //now we want to update my account bakance as to increase it 
 let single = {
    name : 'Qudsia',
    amount : 5000,
    add(balance){
        this.amount = this.amount + balance;
    }
 }
 single.add(4000);
 console.log( single.name + ' has ' + single.amount);