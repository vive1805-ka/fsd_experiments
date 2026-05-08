const mongoose = require("mongoose");
const readline = require("readline");

// ---------------- CONNECT MONGODB ----------------
mongoose.connect("mongodb://127.0.0.1:27017/productDB")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// ---------------- SCHEMA ----------------
const productSchema = new mongoose.Schema({
    name: String,
    price: Number,
    category: String,
    stock: Number
});

const Product = mongoose.model("Product", productSchema);

// ---------------- INPUT SYSTEM ----------------
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// ---------------- CREATE PRODUCT ----------------
function addProduct() {
    rl.question("Enter name: ", (name) => {
        rl.question("Enter price: ", (price) => {
            rl.question("Enter category: ", (category) => {
                rl.question("Enter stock: ", async (stock) => {

                    const product = new Product({
                        name,
                        price,
                        category,
                        stock
                    });

                    await product.save();
                    console.log("Product Added Successfully");
                    menu();
                });
            });
        });
    });
}

// ---------------- READ PRODUCTS ----------------
async function viewProducts() {
    const products = await Product.find();
    console.log(products);
    menu();
}

// ---------------- UPDATE PRODUCT ----------------
async function updateProduct() {
    rl.question("Enter Product ID: ", async (id) => {
        await Product.findByIdAndUpdate(id, { price: 999 });
        console.log("Product Updated");
        menu();
    });
}

// ---------------- DELETE PRODUCT ----------------
async function deleteProduct() {
    rl.question("Enter Product ID: ", async (id) => {
        await Product.findByIdAndDelete(id);
        console.log("Product Deleted");
        menu();
    });
}

// ---------------- MENU ----------------
function menu() {
    console.log("\n1. Add Product");
    console.log("2. View Products");
    console.log("3. Update Product");
    console.log("4. Delete Product");
    console.log("5. Exit");

    rl.question("Choose option: ", (choice) => {
        if (choice == 1) addProduct();
        else if (choice == 2) viewProducts();
        else if (choice == 3) updateProduct();
        else if (choice == 4) deleteProduct();
        else rl.close();
    });
}

// Start app
menu();
