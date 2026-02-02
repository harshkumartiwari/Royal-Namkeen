// 1. DATA: List of all products
const products = [
            { id: 0, name: "Special Mixture", price: 180, img: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcST5w_b7vO31IZQGK0OXsrJ3cNq1SVN7TpQgCUk-T_aoMeJIYuV" },
            { id: 1, name: "Bhujia Sev", price: 120, img: "https://mirchi.com/os/cdn/content/images/ratan%20special%20mixture%20pack%20of%202%20ratan%20sev%20bhandar_medium_0503087.webp"},
            { id: 2, name: "Ratlami Sev", price: 140, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRyZLfSjURLEgqgMl2TOdCKyCfe1NNLupMuw&s" },
            { id: 3, name: "Chana Dal", price: 150, img: "https://img-global.cpcdn.com/recipes/1656c610107b7bac/680x781cq80/%E0%A4%9A%E0%A4%A8-%E0%A4%A6%E0%A4%B2-%E0%A4%A8%E0%A4%AE%E0%A4%95%E0%A4%A8-chana-dal-namkeen-recipe-in-hindi-%E0%A4%B0%E0%A4%B8%E0%A4%AA-%E0%A4%AE%E0%A4%96%E0%A4%AF-%E0%A4%A4%E0%A4%B8%E0%A4%B5%E0%A4%B0.jpg" },
            { id: 4, name: "Moong Dal", price: 160, img: "https://ritikart.com/cdn/shop/files/preview_images/e24e0c3071e04aa496283cc2fd8bf982.thumbnail.0000000000_1024x.jpg?v=1727679540" },
            { id: 5, name: "Aloo Bhujia", price: 130, img: "https://bazaar5.com/image/cache/catalog/pro/product/apiData/BZ5100451_0-320x320.jpg" }, // Used close match
            { id: 6, name: "Peanut Masala", price: 150, img: "https://www.sharmispassions.com/wp-content/uploads/2020/07/MasalaPeanuts5-500x500.jpg" },
            { id: 7, name: "Corn Mixture", price: 140, img: "https://gramiyum.in/wp-content/uploads/2023/06/South-Indian-Mixturure-1.jpg" },
            { id: 8, name: "Navratan Mix", price: 180, img: "https://5.imimg.com/data5/SELLER/Default/2023/4/301037191/CT/TL/VD/75356960/navratan-mixture-namkeen.jpg" },
            { id: 9, name: "Khatta Meetha", price: 150, img: "https://2.wlimg.com/product_images/bc-full/2024/7/13418542/khatta-meetha-mixture-namkeen-1721814574-7534682.jpeg" },
            { id: 10, name: "Tikha Sev", price: 140, img: "https://www.shreemithai.com/cdn/shop/files/masala-sev-9390037.jpg?v=1762531717" },
            { id: 11, name: "Plain Sev", price: 120, img: "https://rukminim2.flixcart.com/image/416/416/l4ssfww0/snack-savourie/r/5/0/namkeen-sev-for-bhel-chaat-and-sevpuri-non-spicy-900gx2-1800g-original-imagfm9gazddehae.jpeg?q=70&crop=false" },
            { id: 12, name: "Masala Chana", price: 130, img: "https://rukminim2.flixcart.com/image/416/416/xif0q/snack-savourie/p/i/n/900-masala-chana-namkeen-snacks-chatpata-masala-chana-bhuna-original-imahjjuhzzncgcfy.jpeg?q=70&crop=false" },
            { id: 13, name: "Spicy Mixture", price: 160, img: "https://www.funfoodfrolic.com/wp-content/uploads/2022/07/Peanut-Chaat-1.jpg" },
            { id: 14, name: "Diet Mixture", price: 140, img: "https://chandravilas.com/wp-content/uploads/2022/09/khattametha-font1.jpg" }
        ];

// State for Card Input Quantities
const cardQuantities = Array(products.length).fill(1); // Default quantity 1

// State for Cart
let cart = {}; // Object to store cart items

// 2. INIT: Render Products Automatically
function init() {
    const container = document.getElementById("productContainer");
    let html = "";

    products.forEach((p, index) => {
        html += `
            <div class="card">
                <img src="${p.img}" alt="${p.name}">
                <h3>${p.name}</h3>
                <p class="price">₹${p.price}</p>
                
                <div class="quantity">
                    <button onclick="changeCardQty(${index}, -1)">-</button>
                    <span id="qty-display-${index}">1</span>
                    <button onclick="changeCardQty(${index}, 1)">+</button>
                </div>

                <button class="add-btn" onclick="addToCart(${index})">
                    <i class="fas fa-shopping-bag"></i> Add to Cart
                </button>
            </div>
        `;
    });
    container.innerHTML = html;
}

// 3. LOGIC: Handle Quantity on Cards
function changeCardQty(index, value) {
    cardQuantities[index] += value;
    if (cardQuantities[index] < 1) cardQuantities[index] = 1; // Min limit 1
    document.getElementById(`qty-display-${index}`).innerText = cardQuantities[index];
}

// 4. LOGIC: Add to Cart
function addToCart(index) {
    const product = products[index];
    const qtyToAdd = cardQuantities[index];

    if (cart[product.name]) {
        cart[product.name].qty += qtyToAdd;
    } else {
        cart[product.name] = { ...product, qty: qtyToAdd };
    }

    // Reset card quantity back to 1
    cardQuantities[index] = 1;
    document.getElementById(`qty-display-${index}`).innerText = 1;

    updateCartUI();
    showToast(`Added ${qtyToAdd} x ${product.name} to Cart!`);
    
    // Auto open cart for better UX (Optional)
    // document.getElementById("miniCart").classList.add("show");
}

// 5. LOGIC: Remove from Cart
function removeFromCart(itemName) {
    delete cart[itemName];
    updateCartUI();
}

// 6. UI: Update Cart Visuals (Optimized)
function updateCartUI() {
    const cartItemsEl = document.getElementById("cartItems");
    const cartCountEl = document.getElementById("cartCount");
    const totalPriceEl = document.getElementById("totalPrice");

    let totalItems = 0;
    let totalPrice = 0;
    let cartHTML = "";

    const items = Object.values(cart);

    if (items.length === 0) {
        cartItemsEl.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
        cartCountEl.innerText = 0;
        totalPriceEl.innerText = "₹0";
        return;
    }

    items.forEach(item => {
        totalItems += item.qty;
        totalPrice += item.qty * item.price;

        cartHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    <small>${item.qty} x ₹${item.price}</small>
                </div>
                <div style="display:flex; align-items:center;">
                    <span style="font-weight:bold; margin-right:10px;">₹${item.qty * item.price}</span>
                    <i class="fas fa-trash remove-btn" onclick="removeFromCart('${item.name}')"></i>
                </div>
            </div>
        `;
    });

    cartItemsEl.innerHTML = cartHTML;
    cartCountEl.innerText = totalItems;
    totalPriceEl.innerText = "₹" + totalPrice;
}

// 7. UTILS: Toggle Cart & Toast
function toggleMiniCart() {
    document.getElementById("miniCart").classList.toggle("show");
}

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.innerText = message;
    toast.className = "show";
    setTimeout(() => { toast.className = toast.className.replace("show", ""); }, 3000);
}

// Run Init
init();