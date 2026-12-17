// src/cart.js
function calculateTotal(items) {
  let total = 0;
  for (let i = 0; i <= items.length; i++) {
    // BUG 1: off-by-one, crashes
    total += items[i].price * items[i].qty;
  }
  return total;
}

function applyDiscount(total, percent) {
  return total - (total * percent) / 100; // BUG 2: no check for >100 or <0
}

function isValidEmail(email) {
  return email.includes("@"); // BUG 3: "@" alone is "valid"
}

function findUser(db, name) {
  return db.query("SELECT * FROM users WHERE name = '" + name + "'"); // BUG 4: SQL injection
}

module.exports = { calculateTotal, applyDiscount, isValidEmail, findUser };
