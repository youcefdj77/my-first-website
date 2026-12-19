// قاعدة بيانات الأطباق بالصور
const menuData = [
    {
        id: 1,
        name: "برغر اللحم المشوي الكلاسيكي",
        category: "burgers",
        price: 850,
        desc: "قطعة لحم بقري طازجة مشوية على اللهب مع جبن الشيدر وصلصة خاصة.",
        image: "https://unsplash.com"
    },
    {
        id: 2,
        name: "بيتزا مارغريتا الإيطالية",
        category: "pizza",
        price: 900,
        desc: "عجينة رقيقة مقرمشة مع صلصة الطماطم الطازجة وجبن الموزاريلا والريحان.",
        image: "https://unsplash.com"
    },
    {
        id: 3,
        name: "مشويات مشكلة على الفحم",
        category: "grills",
        price: 1600,
        desc: "تشكيلة فاخرة من الكباب وقطع اللحم المتبلة تقدم مع الخضار المشوية.",
        image: "https://unsplash.com"
    },
    {
        id: 4,
        name: "كيكة الشوكولاتة السائلة",
        category: "desserts",
        price: 550,
        desc: "حلوى الشوكولاتة الدافئة المحشوة بالكريمة الغنية مع رشة كاكاو.",
        image: "https://unsplash.com"
    },
    {
        id: 5,
        name: "برغر الدجاج المقرمش",
        category: "burgers",
        price: 750,
        desc: "صدر دجاج مقرمش متبل بالتوابل الخاصة مع الخس الطازج والمايونيز.",
        image: "https://unsplash.com"
    },
    {
        id: 6,
        name: "بيتزا البيبروني الحارة",
        category: "pizza",
        price: 1100,
        desc: "شرائح البيبروني المدخنة مع طبقة وفيرة من الجبن الذائب والأوريغانو.",
        image: "https://unsplash.com"
    }
];

const menuGrid = document.getElementById('menu-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
let cart = [];

// عرض الأطباق في الصفحة
function displayMenu(items) {
    menuGrid.innerHTML = items.map(item => `
        <div class="food-card">
            <img src="${item.image}" alt="${item.name}" class="food-img">
            <div class="food-info">
                <div class="food-header">
                    <h3>${item.name}</h3>
                    <span class="price">${item.price} دج</span>
                </div>
                <p class="food-desc">${item.desc}</p>
                <button class="add-to-cart" onclick="addToCart(${item.id})">+ أضف إلى السلة</button>
            </div>
        </div>
    `).join('');
}

// تشغيل الفلترة حسب التصنيف
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const category = btn.getAttribute('data-category');
        
        if (category === 'all') {
            displayMenu(menuData);
        } else {
            const filtered = menuData.filter(item => item.category === category);
            displayMenu(filtered);
        }
    });
});

// إدارة سلة الطلبات
const cartSidebar = document.getElementById('cart-sidebar');
const cartBtn = document.getElementById('cart-btn');
const closeCart = document.getElementById('close-cart');
const cartItemsList = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');

cartBtn.addEventListener('click', () => cartSidebar.classList.add('open'));
closeCart.addEventListener('click', () => cartSidebar.classList.remove('open'));

window.addToCart = function(id) {
    const product = menuData.find(item => item.id === id);
    cart.push(product);
    updateCartUI();
    cartSidebar.classList.add('open');
};

window.removeFromCart = function(index) {
    cart.splice(index, 1);
    updateCartUI();
};

function updateCartUI() {
    cartCount.textContent = cart.length;
    cartItemsList.innerHTML = cart.map((item, index) => `
        <li>
            <div>
                <strong>${item.name}</strong><br>
                <small>${item.price} دج</small>
            </div>
            <button onclick="removeFromCart(${index})" style="color:red; background:none; border:none; cursor:pointer;">حذف</button>
        </li>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotal.textContent = `${total} دج`;
}

document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) return alert('السلة فارغة حالياً!');
    alert('تم إرسال طلبك بنجاح! شكراً لتعاملك معنا.');
    cart = [];
    updateCartUI();
    cartSidebar.classList.remove('open');
});

// الوضع الليلي
document.getElementById('theme-toggle').addEventListener('click', () => {
    document.body.classList.toggle('dark');
});

// عرض جميع الأطباق عند فتح الموقع
displayMenu(menuData);