// like if I have to store 100 objects then i'll use constructor function as it has two parts first it contains a map or a structere then ither part is to crrate objects
function student(name,age,city){ //structure
    this.name = name; // here this refers automatically to upcoming new objects
    this.age = age;
    this.city = city;
    this.intro = function(){
        console.log(this.name +' is ' + this.age + ' years old.' )
    }
}

let st1 = new student('Ali',15,'Karachi'); //here new refers to new upcoming object ointernally it creates same object as we've done before
let st2 = new student('Ahmed', 16, 'Lahore');
st1.intro();
st2.intro();

//2nd
function car(brand){
    this.brand = brand;
    this.start = function(){
        console.log(this.brand + ' is started');
    }
}
let car1 = new car('BMW');
car1.start();

//Modern m,ethod of constructor function to create classes
class students{
    constructor(name,city){
        this.name = name;
        this.city = city;
        this.age = function(a,b){
            console.log(this.name + ' is ' + (a+b) + ' years old.'  )
        }
    }
}
let stu1 = new students('Qudsia' , 'Daska');
let stu2 = new students('Abdullah' , 'Daska');
// console.log(stu1);// to access stu1 object
stu1.age(10,9);
stu2.age(7,6);
