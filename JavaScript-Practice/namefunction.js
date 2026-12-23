function welcomeUser() {
    console.log("welcome to my shopping website!");

}
function showProducts() {
    console.log(1, "laptop",34000);
    console.log(2, "mobile", 15000);

}
function addCart(){
    console.log("product added to card");
}
 function payment(){
    console.log("payment done successfully");

 }
  function OrderPlaced(){
    console.log("order placed successfully");
  }
   welcomeUser();
   showProducts();
   addCart();
   payment();
   OrderPlaced();




//  function StudentDetails(){
//     let Name = "ram";
//     let Age = 23;
//     let Group = "MCA";
//     let Course = "MERNStack";
//     let City = "Bangalore";
//     console.log (StudentDetails);
//     console.log("NAME: " + Name);
//     console.log("AGE: " + Age);
//     console.log("GROUP: " + Group);
//     console.log("COURSE: " + Course);
//     console.log("CITY: " + City);

//    }
//    StudentDetails()


//    function Calculator(){
//     let a=10;
//     let b=20;
//     let sum = a+b;
//     let sub = a-b;
//     let mul =a*b;
//     let div = a/b
//     console.log("SUM: "+sum);
//     console.log("SUB: "+sub);
//     console.log("MUL: "+mul);
//     console.log("DIV: "+div);

//    }
//    Calculator();

function studentdetails(id,name,age,course){
    console.log("ID:" + id);
    console.log("NAME:" + name);
    console.log("AGE:" + age);
    console.log("COURSE:" + course);
}
function calculator(maths,sience,english){
    let total = maths+sience+english;
    return total;
}

function percentage(total){
    let per = total/6;
    return per;
}

function result(maths,sience,english){
    if (maths>=35 && sience>=35 && english>=35){
        return "PASS";
    }
    else{
        return "FAIL";
    }
}

function displayresult(){
    let id = 101;
    let name ="ram";
    let age = 24;
    let course = "MERN Stack"; 

    let maths = 80;
    let sience = 70;
    let english = 60;

    studentdetails(id,name,age,course);

    let total = calculator(maths,sience,english);
    console.log("TOTAL:" + total);

    let per = percentage(total);
    console.log("PERCENTAGE:" + per);


    let res = result(maths,sience,english);
    console.log("RESULT:" + res);
}

displayresult();


function login(){
    console.log("login successfully");
}
login();
login()

