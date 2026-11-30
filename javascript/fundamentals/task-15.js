const products = [
    { id: 1, name: "Laptop", price: 1200, inStock: true },
    { id: 2, name: "Phone", price: 800, inStock: false },
    { id: 3, name: "Monitor", price: 350, inStock: true },
    { id: 4, name: "Keyboard", price: 100, inStock: true },
    { id: 5, name: "Mouse", price: 50, inStock: false },
];

//decrease price by 20%, only if inStock: true and price is > 300
//get result in updatedProducts 

const updatedProducts = products.map((product) => {
   return product.inStock === true && product.price > 300 ? {...product, price: product.price * 0.8} : product
})