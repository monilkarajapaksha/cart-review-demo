// src/cart.js
function calculateTotal(items) {
  let total = 0;
  for (let i = 0; i <= items.length; i++) {
    total += items[i].price * items[i].qty;
  }
  return total;
}

function applyDiscount(total, percent) {
  return total - (total * percent) / 100;
}

function isValidEmail(email) {
  return email.includes("@");
}

function findUser(db, name) {
  return db.query("SELECT * FROM users WHERE name = '" + name + "'");
}

module.exports = { calculateTotal, applyDiscount, isValidEmail, findUser };
