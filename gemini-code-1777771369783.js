/* 
    PROJECT: Red Bucket - Frontend Logic
    FEATURES: Menu Generation, Cart System, Scroll Animations
*/

// 1. Initialize AOS (Animate on Scroll)
document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });
});

// 2. Menu Database (25 Items)
const menuData = [
    // Fried Chicken
    { id: 1, name: 'Classic Chicken', price: 700, cat: 'Chicken', desc: 'Original recipe chicken with 11 secret herbs and spices.', img: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=400&q=80' },
    { id: 2, name: 'Spicy Chicken', price: 750, cat: 'Chicken', desc: 'Hot and spicy marinated chicken, double-breaded for extra crunch.', img: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=400&q=80' },
    { id: 3, name: 'Hot Wings', price: 900, cat: 'Chicken', desc: '6 pieces of spicy wings tossed in signature pepper seasoning.', img: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=400&q=80' },
    { id: 4, name: 'Crispy Strips', price: 850, cat: 'Chicken', desc: 'Boneless tender strips of chicken breast, perfect for dipping.', img: 'https://images.unsplash.com/photo-1562967962-171850106198?auto=format&fit=crop&w=400&q=80' },
    { id: 5, name: 'Chicken Bucket', price: 2200, cat: 'Chicken', desc: '8 pieces of our legendary chicken for the whole family.', img: 'https://images.unsplash.com/photo-1614332287897-cdc485fa562d?auto=format&fit=crop&w=400&q=80' },
    
    // Burgers
    { id: 6, name: 'Zinger Burger', price: 850, cat: 'Burgers', desc: 'The world-famous spicy chicken fillet burger with mayo and lettuce.', img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80' },
    { id: 7, name: 'Double Burger', price: 1200, cat: 'Burgers', desc: 'Two juicy chicken patties layered with molten cheddar cheese.', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80' },
    { id: 8, name: 'Cheese Burger', price: 950, cat: 'Burgers', desc: 'Classic chicken burger with double cheese slices.', img: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=400&q=80' },
    { id: 9, name: 'Spicy Crunch', price: 800, cat: 'Burgers', desc: 'Infused with Sri Lankan chili flakes for a local kick.', img: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=400&q=80' },
    { id: 10, name: 'BBQ Burger', price: 1000, cat: 'Burgers', desc: 'Smoky BBQ sauce drizzled over a flame-grilled chicken fillet.', img: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=400&q=80' },

    // Wraps & Subs
    { id: 11, name: 'Chicken Wrap', price: 800, cat: 'Wraps', desc: 'Crispy strips wrapped in a soft tortilla with fresh garden veggies.', img: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=400&q=80' },
    { id: 12, name: 'Spicy Wrap', price: 850, cat: 'Wraps', desc: 'Spicy strips with jalapenos and our signature dynamite sauce.', img: 'https://images.unsplash.com/photo-1541014741259-df549fa9ba6f?auto=format&fit=crop&w=400&q=80' },
    { id: 13, name: 'Chicken Sub', price: 900, cat: 'Wraps', desc: 'A 6-inch toasted sub filled with crispy chicken chunks.', img: 'https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=400&q=80' },
    { id: 14, name: 'Grilled Roll', price: 950, cat: 'Wraps', desc: 'Healthy herb-marinated grilled chicken rolled in a flatbread.', img: 'https://images.unsplash.com/photo-1512852939750-1305098529bf?auto=format&fit=crop&w=400&q=80' },

    // Sides
    { id: 15, name: 'French Fries', price: 500, cat: 'Sides', desc: 'Golden skin-on fries, salted perfectly.', img: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=400&q=80' },
    { id: 16, name: 'Loaded Fries', price: 750, cat: 'Sides', desc: 'Fries topped with popcorn chicken and spicy cheese sauce.', img: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=400&q=80' },
    { id: 17, name: 'Nuggets (9pc)', price: 700, cat: 'Sides', desc: 'Bite-sized chicken nuggets with honey mustard dip.', img: 'https://images.unsplash.com/photo-1569058242253-92a9c71f9867?auto=format&fit=crop&w=400&q=80' },
    { id: 18, name: 'Cheese Balls', price: 650, cat: 'Sides', desc: 'Melty gooey cheese inside a crispy golden shell.', img: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=400&q=80' },
    { id: 19, name: 'Coleslaw', price: 400, cat: 'Sides', desc: 'Freshly shredded cabbage and carrots in creamy dressing.', img: 'https://images.unsplash.com/photo-1572656631137-7935297eff55?auto=format&fit=crop&w=400&q=80' },
    { id: 20, name: 'Popcorn Chicken', price: 650, cat: 'Chicken', desc: 'Small bites of joy in a convenient snack box.', img: 'https://images.unsplash.com/photo-1639024471283-035188835118?auto=format&fit=crop&w=400&q=80' },

    // Drinks
    { id: 21, name: 'Cola Drink', price: 300, cat: 'Drinks', desc: 'Chilled refreshing classic cola.', img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=400&q=80' },
    { id: 22, name: 'Lemon Drink', price: 350, cat: 'Drinks', desc: 'Zesty sparkling lemon-lime soda.', img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&q=80' },
    { id: 23, name: 'Iced Tea', price: 400, cat: 'Drinks', desc: 'House-made peach infused chilled iced tea.', img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=400&q=80' },
    { id: 24, name: 'Milkshake', price: 600, cat: 'Drinks', desc: 'Rich chocolate fudge milkshake topped with cream.', img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=400&q=80' },
    { id: 25, name: 'Energy Drink', price: 500, cat: 'Drinks', desc: 'Chilled energy booster for the long days.', img: 'https://images.unsplash.com/photo-1622543953490-0b70d38a531e?auto=format&fit=crop&w=400&q=80' }
];

// 3. Inject Menu Items into UI
const menuGrid = document.getElementById('menu-grid');

function renderMenu() {
    menuGrid.innerHTML = menuData.map(item => `
        <div class="bg-white rounded-[32px] p-4 food-card group border border-gray-100" data-aos="fade-up">
            <div class="relative mb-4 overflow-hidden rounded-2xl h-48">
                <img src="${item.img}" class="w-full h-full object-cover" alt="${item.name}">
                <div class="absolute top-2 right-2 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary">
                    ${item.cat}
                </div>
            </div>
            <div class="px-2">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="font-bold text-lg leading-tight">${item.name}</h3>
                    <span class="text-primary font-black">Rs.${item.price}</span>
                </div>
                <p class="text-gray-400 text-xs mb-6 line-clamp-2">${item.desc}</p>
                <button onclick="addToCart('${item.name}', ${item.price})" class="w-full py-3 bg-gray-100 rounded-xl font-bold text-sm hover:bg-primary hover:text-white transition-all duration-300">
                    ADD TO BUCKET
                </button>
            </div>
        </div>
    `).join('');
}

// 4. Cart State Management
let cart = [];
const cartSidebar = document.getElementById('cart-sidebar');
const cartItemsDiv = document.getElementById('cart-items');
const cartTotalSpan = document.getElementById('cart-total');
const cartCountSpan = document.getElementById('cart-count');

function toggleCart() {
    cartSidebar.classList.toggle('translate-x-full');
}

function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ name, price, qty: 1 });
    }
    updateCartUI();
    
    // Quick notification animation on the bag icon
    cartCountSpan.parentElement.classList.add('scale-125', 'text-primary');
    setTimeout(() => {
        cartCountSpan.parentElement.classList.remove('scale-125', 'text-primary');
    }, 200);
}

function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    updateCartUI();
}

function changeQty(name, delta) {
    const item = cart.find(i => i.name === name);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) removeFromCart(name);
    }
    updateCartUI();
}

function updateCartUI() {
    // Render Items
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = `
            <div class="text-center py-20 text-gray-400">
                <i class="fas fa-shopping-basket text-5xl mb-4"></i>
                <p>Your bucket is empty!</p>
            </div>`;
    } else {
        cartItemsDiv.innerHTML = cart.map(item => `
            <div class="flex items-center gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                <div class="flex-1">
                    <h4 class="font-bold text-sm">${item.name}</h4>
                    <p class="text-primary font-black">Rs. ${item.price * item.qty}</p>
                </div>
                <div class="flex items-center gap-3 bg-gray-50 px-3 py-1 rounded-lg border">
                    <button onclick="changeQty('${item.name}', -1)" class="hover:text-primary font-bold">-</button>
                    <span class="font-bold text-sm w-4 text-center">${item.qty}</span>
                    <button onclick="changeQty('${item.name}', 1)" class="hover:text-primary font-bold">+</button>
                </div>
                <button onclick="removeFromCart('${item.name}')" class="text-gray-300 hover:text-red-500">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `).join('');
    }

    // Update Totals
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    
    cartTotalSpan.innerText = `Rs. ${total}`;
    cartCountSpan.innerText = count;
}

// 5. Navbar Interaction
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('py-2', 'shadow-lg');
        nav.classList.remove('py-4');
    } else {
        nav.classList.remove('py-2', 'shadow-lg');
        nav.classList.add('py-4');
    }
});

// Run rendering on load
renderMenu();