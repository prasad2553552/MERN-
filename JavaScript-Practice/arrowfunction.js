const add = (a,b)=>{
    return a+b;

}
const r = add(10,30);
console.log(r);

const squre =(z)=>{
    return z*z;
}
console.log(squre(5))




const checkNumber = (num)=>{
    if(num%2==0){
        return "even";
    }
    else{
        return "odd";
    }
}
console.log(checkNumber(7));
console.log(checkNumber(10));
console.log(checkNumber(16));
console.log(checkNumber(12));


const largeNumber = (x,y)=>{
    if (x>y){
        return x;
    } else {
        return y;
    }
}
console.log(largeNumber(48,20));


const number = [10,20,30,40,50];
const newNumber = number.map((value)=>{
    return value+2;
})
console.log(newNumber);

const sum= (a,b)=> a+b;
console.log(sum(10,20))
