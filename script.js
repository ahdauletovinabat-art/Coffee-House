document.addEventListener("DOMContentLoaded", function () {

    // ПЕРЕКЛЮЧЕНИЕ КАТЕГОРИЙ

    const filterButtons = document.querySelectorAll(".filter-btn");
    const menuCards = document.querySelectorAll(".menu-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", function () {

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            const category = button.dataset.filter;

            menuCards.forEach(card => {

                if (
                    category === "all" ||
                    card.dataset.category === category
                ) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }

            });

        });
    });

    // КОРЗИНА

    let cart = [];

    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");
    const clearButton = document.getElementById("clear-cart");

    // ОТОБРАЖЕНИЕ КОРЗИНЫ

    function renderCart() {

        if (!cartItems || !totalElement) return;

        cartItems.innerHTML = "";

        let total = 0;

        if (cart.length === 0) {
            cartItems.innerHTML = "<p>Корзина пока пустая</p>";
        }

        cart.forEach((item, index) => {

            const itemTotal = item.price * item.quantity;

            total += itemTotal;

            const div = document.createElement("div");
            div.className = "cart-item";

            const name = document.createElement("span");

            name.textContent =
                item.name + " × " + item.quantity;

            const price = document.createElement("span");

            price.textContent =
                itemTotal.toLocaleString("ru-RU") + " ₸";

            const removeButton = document.createElement("button");

            removeButton.textContent = "Удалить";
            removeButton.className = "remove-btn";

            removeButton.addEventListener("click", function () {

                cart.splice(index, 1);

                renderCart();

            });

            div.appendChild(name);
            div.appendChild(price);
            div.appendChild(removeButton);

            cartItems.appendChild(div);

        });

        totalElement.textContent =
            total.toLocaleString("ru-RU");

    }

    // ДОБАВЛЕНИЕ ТОВАРА

    const addButtons = document.querySelectorAll(".add-btn");

    addButtons.forEach(button => {

        button.addEventListener("click", function () {

            const name = button.dataset.name;
            const price = Number(button.dataset.price);

            if (!name || !Number.isFinite(price) || price <= 0) {
                return;
            }

            const existingItem = cart.find(
                item => item.name === name
            );

            if (existingItem) {

                existingItem.quantity++;

            } else {

                cart.push({
                    name: name,
                    price: price,
                    quantity: 1
                });

            }

            renderCart();

        });

    });

    // ОЧИСТКА КОРЗИНЫ

    if (clearButton) {

        clearButton.addEventListener("click", function () {

            cart = [];

            renderCart();

        });

    }

    // ПЕРВОНАЧАЛЬНОЕ ОТОБРАЖЕНИЕ

    renderCart();

});