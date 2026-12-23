// function calculate(operation, a, b) {
//     return operation(a, b);
// }
// function add(x,y){
//     return x+y;
// }
// console.log(calculate(add,10,20));


// // 
// function getData(callback){
//     console.log("Getting Data...");
//     callback();
// }
// function showMessage(){
//     console.log("Data received successfully");
// }
// getData(showMessage);

// function get(a,b, callback){
//     let result = a+b;
//     callback(result)

// }
// function display(result) {
//     console.log("Addition:", result);

// }
// get(10,20,display)


function sum(c,d, callback){
    let result = c+d;
    callback(result);
}
sum(10, 5, function(result) {
    console.log("Result:", result);
});



function can(name, callback){
    console.log("Hello" + name);
    callback();
}
function message(){
    console.log("Welcome to javaScript");
}

can("ram",message)


function uploadImage(callback) {
    console.log("Uploading Image...");

    callback();
}

uploadImage(function() {
    console.log("Image Uploaded Successfully");
});



const product=[
    {name: "laptop",price:45000},
    {name:"Mouse",price:900},
    {name:"mobile",price:12000},
    {name:"keyboard",price:1300}
];
const result = product.filter((product)=>
{
    return product.price >500;
})
console.log (result)
