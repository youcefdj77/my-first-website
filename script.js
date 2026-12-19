const menuData = [
    {
        id: 1,
        name: "برغر اللحم المشوي الكلاسيكي",
        category: "burgers",
        price: 850,
        time: "15 دقيقة",
        cal: "720 سعرة",
        desc: "قطعة لحم بقري طازجة مشوية على اللهب مع جبن الشيدر الذائب، طماطم، خس، وصلصة المطعم السرية.",
        image: "https://unsplash.com"
    },
    {
        id: 2,
        name: "بيتزا مارغريتا الإيطالية",
        category: "pizza",
        price: 900,
        time: "20 دقيقة",
        cal: "850 سعرة",
        desc: "عجينة مخمرة 24 ساعة مخبوزة على الحطب مع صلصة الطماطم الإيطالية وجبن الموزاريلا الطازج.",
        image: "images/pizz.jpeg" alt="بيتزا مارغريتا الايطالية"
    },
    {
        id: 3,
        name: "مشويات مشكلة على الفحم",
        category: "grills",
        price: 1600,
        time: "30 دقيقة",
        cal: "950 سعرة",
        desc: "تشكيلة ملكية من الكباب وقطع اللحم المتبلة بالأعشاب تقدم مع أرز مبهر وخضار مشوية.",
        image: "https://unsplash.com"
    },
    {
        id: 4,
        name: "كيكة الشوكولاتة السائلة",
        category: "desserts",
        price: 550,
        time: "10 دقائق",
        cal: "480 سعرة",
        desc: "حلوى الشوكولاتة البلجيكية الدافئة المحشوة بالكريمة الغنية تقدم مع آيس كريم الفانيليا.",
        image: "https://unsplash.com"
    },
    {
        id: 5,
        name: "برغر الدجاج المقرمش",
        category: "burgers",
        price: 750,
        time: "15 دقيقة",
        cal: "640 سعرة",
        desc: "صدر دجاج مقرمش متبل بالتوابل الخاصة مع شرائح المخلل والمايونيز المدخن.",
        image: "https://unsplash.com"
    },
    {
        id: 6,
        name: "بيتزا البيبروني الحارة",
        category: "pizza",
        price: 1100,
        time: "20 دقيقة",
        cal: "920 سعرة",
        desc: "شرائح البيبروني البقري المدخن مع طبقة وفيرة من الجبن الذائب والفلفل الحار.",
        image: "https://unsplash.com"
    }
];

const menuGrid = document.getElementById('menu-grid');
let cart = [];
let favorites = [];

// 1. عرض بطاقات الطعام التفاعلية
function displayMenu(items) {
    menuGrid.innerHTML = items.map(item => {
        const isFav = favorites.includes(item.id) ? '❤️' : '🤍';
        return `
        <div class="food-card">
            <div class="img-wrapper" onclick="openModal(${item.id})">
                <img src="${item.image}" alt="${item.name}" class="food-img">
                <button class="fav-btn" onclick="event.stopPropagation(); toggleFav(${item.id})">${isFav}</button>
            </div>
            <div class="food-info">
                <div class="food-header">
                    <h3>${item.name}</h3>
                    <span class="price">${item.price} دج</span>
                </div>
                <p class="food-desc">${item.desc.substring(0, 65)}...</p>
                <div class="card-actions">
                    <button class="details-btn" onclick="openModal(${item.id})">التفاصيل</button>
                    <button class="add-to-cart" onclick="addToCart(${item.id})">+ أضف للسلة</button>
                </div>
            </div>
        </div>
    `}).join('');
}

// 2. زر المفضلة التفاعلي
window.toggleFav = function(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(favId => favId !== id);
        showToast("تمت الإزالة من المفضلة");
    } else {
        favorites.push(id);
        showToast("تمت الإضافة إلى المفضلة ❤️");
    }
    displayMenu(menuData);
};

// 3. النافذة المنبثقة عند النقر على الصورة أو زر التفاصيل
const modal = document.getElementById('food-modal');
let currentModalItem = null;

window.openModal = function(id) {
    const item = menuData.find(p => p.id === id);
    currentModalItem = item;
    document.getElementById('modal-img').src = item.image;
    document.getElementById('modal-title').textContent = item.name;
    document.getElementById('modal-price').textContent = `${item.price} دج`;
    document.getElementById('modal-desc').textContent = item.desc;
    document.getElementById('modal-time').textContent = `⏱️ ${item.time}`;
    document.getElementById('modal-cal').textContent = `🔥 ${item.cal}`;
    modal.classList.add('show');
};

document.getElementById('close-modal').addEventListener('click', () => modal.classList.remove('show'));
modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('show'); });

document.getElementById('modal-add-btn').addEventListener('click', () => {
    if (currentModalItem) {
        addToCart(currentModalItem.id);
        modal.classList.remove('show');
    }
});

// 4. البحث الفوري والفلترة
document.getElementById('search-input').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = menuData.filter(item => item.name.toLowerCase().includes(term));
    displayMenu(filtered);
});

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.getAttribute('data-category');
        displayMenu(cat === 'all' ? menuData : menuData.filter(i => i.category === cat));
    });
});

// 5. السلة الذكية بالكميات (+ و -)
const cartSidebar = document.getElementById('cart-sidebar');
document.getElementById('cart-btn').addEventListener('click', () => cartSidebar.classList.add('open'));
document.getElementById('close-cart').addEventListener('click', () => cartSidebar.classList.remove('open'));

window.addToCart = function(id) {
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        const product = menuData.find(item => item.id === id);
        cart.push({ ...product, qty: 1 });
    }
    updateCartUI();
    showToast("تمت إضافة الطبق للسلة 🛒");
};

window.changeQty = function(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }
    updateCartUI();
};

function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cart-count').textContent = totalCount;

    document.getElementById('cart-items').innerHTML = cart.map(item => `
        <li>
            <div>
                <strong>${item.name}</strong><br>
                <small>${item.price * item.qty} دج</small>
            </div>
            <div class="qty-controls">
                <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                <span>${item.qty}</span>
                <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
            </div>
        </li>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    document.getElementById('cart-total').textContent = `${total} دج`;
}

// 6. إرسال الفاتورة مباشرة إلى واتساب
document.getElementById('whatsapp-btn').addEventListener('click', () => {
    if (cart.length === 0) return showToast("السلة فارغة حالياً!");
    
    let message = "مرحباً، أود طلب الوجبات التالية:\n\n";
    cart.forEach(item => {
        message += `- ${item.name} (الكمية: ${item.qty}) = ${item.price * item.qty} دج\n`;
    });
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    message += `\nالمجموع الكلي: ${total} دج`;

    // ضع رقم هاتفك مكان الأصفار بصيغة دولية (مثال للجزائر: 213550000000)
    const phone = "213550000000";
    window.open(`https://wa.me{phone}?text=${encodeURIComponent(message)}`, '_blank');
});

// إشعار Toast والوضع الليلي
function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

document.getElementById('theme-toggle').addEventListener('click', () => {
    document.body.classList.toggle('dark');
});

displayMenu(menuData);