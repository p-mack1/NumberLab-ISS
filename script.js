let unitPrice = 19.95;
let quantity = 3;
let priceText = "19.95";
console.log(typeof unitPrice);
console.log(typeof quantity);
console.log(typeof priceText);
console.log(unitPrice * quantity);
console.log(5 + 2);
console.log("5" + "2");
console.log(0.1 + 0.2);
console.log((0.1 + 0.2).toFixed(2));

console.log(Number("19.95"));
console.log(parseInt("19.95", 10));
console.log(parseFloat("7.82"));
console.log(Number("12kg"));
console.log(parseFloat("12kg"));

console.log(Number(""));
console.log(Number.isNaN(Number("hello")));
console.log(Number.isInteger(3.5));
console.log(Number.isInteger(3));
console.log(Number.isFinite(Infinity));

const priceInput = document.getElementById("price");
const quantityInput = document.getElementById("quantity");
const result = document.getElementById("result");
const button = document.getElementById("calculate");

function calculateOrder() {
    const price = Number(priceInput.value);
    const qty = Number(quantityInput.value);
    const subtotal = price * qty;
    result.textContent = subtotal.toFixed(2);
}

button.addEventListener("click", calculateOrder);

const discountInput = document.getElementById("discount");

function calculateOrder() {
    const price = Number(priceInput.value);
    const qty = Number(quantityInput.value);
    const discount = Number(discountInput.value);

    if (discountInput.value.trim() === "" ||
        !Number.isFinite(discount) ||
        discount < 0 || discount > 100) {
        result.textContent = "Enter a discount from 0 to 100.";
        return;
    }

    if (priceInput.value.trim() === "" ||
        quantityInput.value.trim() === "" ||
        !Number.isFinite(price) || price < 0 ||
        !Number.isInteger(qty) || qty <= 0) {
        result.textContent = "Enter a valid price and quantity.";
        return;
    }

    const subtotal = price * qty;
    const savings = subtotal * (discount / 100);
    const total = subtotal - savings;
    result.textContent = `Subtotal: $${subtotal.toFixed(2)} |
    Savings: $${savings.toFixed(2)} |
    Total: $${total.toFixed(2)}`;
}

const sample = 123.456;
console.log(sample.toFixed(2));
console.log(sample.toPrecision(4));
console.log(typeof sample.toString());
console.log(typeof sample.toFixed(2));
console.log(typeof sample);
