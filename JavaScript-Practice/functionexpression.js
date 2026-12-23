const userEmail = "ram@gmail.com";
const userPassword = "ram123";

const welcomeuser = function(email, password) {
        if (email === ""){
            return "Please enter your email";
        }
        if (password === ""){
            return "Please enter your password";
        }
        if (email === userEmail && password === userPassword){
            return "Welcome to the application";
        }
        else{
            return "Invalid email or password";
        }
}

const result = welcomeuser("ram@gmail.com", "ram123");
console.log(result);

const add = function(a,b){
    return a+b;
}
const D=add(10,20);
console.log(D);