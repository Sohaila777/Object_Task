var products = [
    { proName: "product1", proPrice: 300 },
    { proName: "product2", proPrice: 400 },
    { proName: "product3", proPrice: 500 },
    { proName: "product4", proPrice: 600 }
]

// Read
var showProducts = () => {

    if (products.length > 0) {
        console.clear();

        products.forEach((product, index) => {
            console.log(`${index + 1} => product name: ${product.proName} product price: ${product.proPrice}`);
        })

    } else {
        console.log("No products yet!");
    }
}

// Add
var addProduct = () => {
    products.push({ proName: prompt("enter product name"), proPrice: +prompt("enter product price") });
    showProducts();
}

// Delete
var deleteProduct = () => {
    if (products.length > 0) {
        products.splice(+prompt("enter product to delete") - 1, 1);
        showProducts();
    } else {
        showProducts();
    }
}

// Update
var updateProduct = () => {
    var selectedIndex = +prompt("enter product to update");
    var isProName = confirm("Want to update product name?");
    if (isProName) {
        products[selectedIndex - 1].proName = prompt("enter product new name");
    } else {
        products[selectedIndex - 1].proPrice = +prompt("enter product new price");
    }
    showProducts();

}