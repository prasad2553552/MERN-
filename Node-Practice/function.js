var a = 5;
var b = "ram";
var c = [10,20,30];

var sum = function(a,b){
    return a + b;
}
 function f1(add){  // add = sum function(a,b){ return a + b; }  // r = 30
   var r = add(10,20);
   return r;
 }
var r = f1(sum); 
console.log(r);



var x = 5;
var y ="prasad";
var array = [1,2,3]

var sum = function(x,y){
    return x * y;
}
function f1(multiply){
   var p = multiply(10,20);
   return p;
 }
var p = f1(sum);
console.log(p);


function getname(){
    return function(c,d){
        var e = c + d;
        return e;
    }
}
var result = getname(); // result = function(c,d){ var e = c + d; return e; }
var finalResult = result(10,20);
console.log(finalResult);