// 1. Put the owner's WhatsApp number here.
//    Use country code + number, with no +, spaces or dashes.
//    Example: 919876543210 (91 is India's code)
//    While testing, use your own number.
const OWNER_NUMBER = "917484880763";

// 2. Select the elements we need from the page
const items = document.querySelectorAll(".item");
const totalEl = document.getElementById("total");
const orderBtn = document.getElementById("order-btn");

// 3. Work out the total price and enable or disable the Order button
function updateTotal() {
    let total = 0;

    items.forEach(function (item) {
        const price = Number(item.dataset.price);
        const count = Number(item.querySelector(".count").textContent);
        total = total + price * count;
    });

    totalEl.textContent = total;
    orderBtn.disabled = total === 0;
}

// 4. Make the + and − buttons work for every item
items.forEach(function (item) {
    const countEl = item.querySelector(".count");

    item.querySelector(".plus").addEventListener("click", function () {
        countEl.textContent = Number(countEl.textContent) + 1;
        updateTotal();
    });

    item.querySelector(".minus").addEventListener("click", function () {
        const current = Number(countEl.textContent);
        if (current > 0) {
            countEl.textContent = current - 1;
            updateTotal();
        }
    });
});

// 5. When Order is clicked, build the message and open WhatsApp
orderBtn.addEventListener("click", function () {
    let message = "Hello Mirchi, I would like to order:\n";

    items.forEach(function (item) {
        const count = Number(item.querySelector(".count").textContent);
        if (count > 0) {
            message = message + count + " x " + item.dataset.name + "\n";
        }
    });

    message = message + "Total: Rs " + totalEl.textContent;

    const url = "https://wa.me/" + OWNER_NUMBER + "?text=" + encodeURIComponent(message);
    window.open(url, "_blank");
});