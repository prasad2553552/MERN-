(function (){
    const appName = "shopping store ";
    const version = "1.0";
    const envirinment = "development";
     console.log("Application started");
     console.log("App Name:",appName);
     console.log("Version:",version);
    
     console.log("Envirinment:",envirinment)
})()



const cart = (function () {

    let totalPrice = 0;

    return {
        addProduct: function (price) {
            totalPrice += price;
            console.log("Product Added:", price);
        },

        getTotal: function () {
            return totalPrice;
        }
    };

})();

// Add products
cart.addProduct(1000);
cart.addProduct(2000);
cart.addProduct(500);

console.log("Total Price:", cart.getTotal());