let h=6;
while(h<32){
    console.log("h value " +h);
    h=h+6;
}
let numbers_1_to_10=[1,2,3,4,5,6,7,8,9,10];
console.log(numbers_1_to_10[1]);
numbers_1_to_10[1]=100;
console.log(numbers_1_to_10[1]);
console.log(numbers_1_to_10.length);
alert(numbers_1_to_10.length);
console.log(numbers_1_to_10);
numbers_1_to_10.push(11);
console.log(numbers_1_to_10);
numbers_1_to_10.pop();
console.log(numbers_1_to_10);
numbers_1_to_10.splice(4,3);
console.log(numbers_1_to_10.includes(5));
console.log(numbers_1_to_10.indexOf(4));