let cart = [
  { name: "Pen", price: 10, qty: 2 },
  { name: "Book", price: 50, qty: 1 }
];

let totalAmount = cart.reduce((total, item) => {
  return total + (item.price * item.qty);
}, 0);

console.log("Total Cart Amount:", totalAmount);
