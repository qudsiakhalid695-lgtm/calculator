let person = {
    name : 'Qudsia',
    age : 19,
    skills : ['html','css','sketching'],
    address: {
        city : 'Daska',
        country : 'Pakistan'
    }
}
console.log(person.skills);
console.log(person.address);

let product = {
    name : 'Laptop',
    price : 500000,
    color : ['Black','Silver'],
    seller : {
        name : 'Dell Store',
        rating : 3.8
    }
}
product.color.push('White');
console.log(product.color);
console.log(product.seller.rating);

//destructing
let user = {
    name : 'Qudsia',
    age : 19,
    address : {
        country: 'Pak',
        city : 'Daska'
    }
};
//now to write continuosly (user.) we user desrtucting and the we direcrly access its age withoud repeatdly writing it as it means user.
let {name,agr,address} = user;
console.log(name);
console.log(address.city);

//we have to store multiple objects
class books{
    constructor(names,color,pages){
        this.names = names;
        this.color = color;
        this.pages = pages;
    }
}
let book1 = new books('english', 'blue' , 34);
let book2 = new books('urdu','pink',66);
let {names,color,pages} = book1;
let {names,color,pages} = book2;

console.log(names);
// console.log(names);

