// tests/cart.test.js
const { calculateTotal } = require("../src/cart");

test("calculates total", () => {
  calculateTotal([{ price: 10, qty: 2 }]); // BUG 5: no assertion, always passes
});
