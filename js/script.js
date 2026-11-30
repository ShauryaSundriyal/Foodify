
// Food Items

const foods = [
    {
        id: 1,
        name: "Classic Burger",
        description: "Juicy burger with fresh vegetables and cheese.",
        price: 149,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
    },
    {
        id: 2,
        name: "Margherita Pizza",
        description: "Delicious pizza topped with cheese and tomatoes.",
        price: 249,
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600"
    },
    {
        id: 3,
        name: "Chicken Biryani",
        description: "Aromatic rice cooked with spices and flavour.",
        price: 199,
        image: "https://imgs.search.brave.com/xwXc5qe9oxfpJ8IbRU9Trkt2oLMoPuNYoLwC0pCQWtQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzEyLzY0LzgxLzky/LzM2MF9GXzEyNjQ4/MTkyNjlfYWtGNTdr/dlhyVnNaWFNTU3d1/dzhkSzBEbnB4UFpV/eEsuanBn"
    },
    {
        id: 4,
        name: "French Fries",
        description: "Crispy golden fries with a touch of salt.",
        price: 99,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600"
    },
    {
        id: 5,
        name: "Pasta",
        description: "Creamy pasta with delicious Italian flavours.",
        price: 179,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"
    },
    {
        id: 6,
        name: "Chocolate Dessert",
        description: "A sweet treat for your chocolate cravings.",
        price: 129,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
    }
];

// Display Food Items

const foodContainer = document.getElementById("food-container");

function displayFoods() {

    foodContainer.innerHTML = "";

    const searchText = document.getElementById("search-input").value.toLowerCase();

    const filteredFoods = foods.filter(function(food) {
        return food.name.toLowerCase().includes(searchText);
    });

    filteredFoods.forEach(function(food) {

        foodContainer.innerHTML += `
            <div class="food-card">

                <img src="${food.image}" alt="${food.name}">

                <div class="food-info">

                    <h3>${food.name}</h3>

                    <p>${food.description}</p>

                    <div class="food-bottom">

                        <span class="food-price">
                            ₹${food.price}
                        </span>

                        <button class="add-btn" data-id="${food.id}">
                            Add to Cart
                        </button>

                    </div>

                </div>

            </div>
        `;

    });

}

// Initial display

displayFoods();


// Shopping Cart Counter


// Shopping Cart

let cart = [];

const cartButton = document.getElementById("cart-button");
const cartContainer = document.getElementById("cart-container");
const closeCart = document.getElementById("close-cart");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCountElement = document.getElementById("cart-count");

// Open and close cart

cartButton.addEventListener("click", function() {
    cartContainer.classList.add("active");
});

closeCart.addEventListener("click", function() {
    cartContainer.classList.remove("active");
});

// Add food to cart

foodContainer.addEventListener("click", function(event) {

    if (event.target.classList.contains("add-btn")) {

        const foodId = Number(event.target.dataset.id);

        const existingItem = cart.find(item => item.id === foodId);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            const food = foods.find(item => item.id === foodId);

            cart.push({
                ...food,
                quantity: 1
            });
        }

        updateCart();
    }

});

// Update cart display

function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }

    cart.forEach(function(item) {

        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <div>
                    <h4>${item.name}</h4>
                    <p>₹${item.price * item.quantity}</p>
                </div>

                <div class="quantity-controls">

                    <button onclick="changeQuantity(${item.id}, -1)">−</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">+</button>

                </div>

            </div>
        `;
    });

    cartTotal.textContent = total;
    cartCountElement.textContent = count;
}

// Change item quantity

function changeQuantity(id, change) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    updateCart();
}

// Checkout

document.getElementById("checkout-btn").addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Your order has been placed successfully!");

    cart = [];
    updateCart();

    cartContainer.classList.remove("active");
});
document.getElementById("search-input").addEventListener("input", displayFoods);