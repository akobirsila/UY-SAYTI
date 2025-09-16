// Uy-joylar ma'lumotlari
const properties = [
    {
        id: 1,
        title: "Zamonaviy 3 xonali kvartira",
        price: 250000,
        rooms: 3,
        location: "Toshkent",
        area: 85,
        floor: 5,
        description: "Yangi qurilgan, lift bor, markaziy joylashuv, remontlangan.",
        img: "https://avatars.mds.yandex.net/i?id=04d3be69c1f09dd7bcfdedd6dc580aa345fd2898-5869158-images-thumbs&n=13"
    },
    {
        id: 2,
        title: "2 xonali kvartira, 2-qavat",
        price: 180000,
        rooms: 2,
        location: "Namangan",
        area: 65,
        floor: 2,
        description: "Bolalar maydonchasi yonida, gaz, suv, kanalizatsiya bor.",
        img: "https://yandex-images.clstorage.net/i5OuR0232/3f8bdcAm4z-p/6TtAU4FFVMpJuVnaQ4eJ8zCOXkep3zsy-hmYJRnV6tLbHcorhsoGvM5rD5n0KjO81JCope6MTYrpgQLwB1Z7nI0O1OZlNVSbDQn9G-NGiKfxWm8TiE97R2rZnpa-gnjBPHvYieEtd0lLnt-oVYtCj2IxvwAYLVhubjKy54GBnktK-yAwpoW0Ob8KKPizdcomkLzPYCnoCIKsTQ8nLeE7oFwIuUrhbqYY2W49a5N7Q-7RNdyAGR97780AcafzIc75aThBwmfkp-vNGYuqErWqF5FuvEPpC_siz-0_ls3y-MAt2biKk16me5rvvtsTKzJcwucs8LqNSnw_w_K38zE_WohaU-GE13UoHDgYWcK1mUSA_TxjifjrEZ6f7lTv4tgwPKm5e6MN90mrz8-54RlivMKULHAJzzgdTpGBFKIwr5mKOYOiNwXkWR5a6RuhB0t3QW4vMWm6ugI_7J5UPvCbgA27iZqg7UVIyb5deKL7cOwBhd7CaC0ovw3ggiSxAlxJaupRYfbX9cuOSUppMvULdfMsrCIoSknyrtxPJY6DSYPPCEjqsP4Ei2hdn6vwW1K8wMau0-vdC65PwYBH8TJMGGnrEWPnx6UJTkn5GyPVmFeQXG0xuGm5Mj0MbkWd8npw3anJS7CtVPpYLn0bAPtxzjDmj9IaPzrt_7KjpOEz30vJaiNRFTQl-wwJ6MnghJqmo84uIWkJyxLND8-HnnJ58o44WMkTTvT7eD__y2I40u-Rl0-S-m4ZHczyIFShY636aXjw0sb1Vsu-C9noAIbqpfEMLhP5qugx_w_tla5B6tK_CLhY8M_V-_u9P7mj6eEO8sWdM8m-yY1tk6Ek8IJuq7sZ8HH117b63ZpbGLD0ukUwPDwDeSv6453c38btwBmjTxto-oDNN8vIf92oQ3jh_gC0P4HbnpjOLbJQpFIDrrsY-nNjxOV2W81oWLqSpRg0on6-oisKmdE_rv80A"
    },
    {
        id: 3,
        title: "Katta hovli, 4 xona",
        price: 600000,
        rooms: 4,
        location: "Samarqand",
        area: 300,
        floor: 1,
        description: "Hovlida o'rik va olma daraxtlari, garaj, 2 ta hammom.",
        img: "https://avatars.mds.yandex.net/i?id=a6eaaf6ce24fbdf37013cc5122de25e0_l-3706165-images-thumbs&n=13"
    },
    {
        id: 4,
        title: "Ofis binosi, 100 m²",
        price: 400000,
        rooms: "ofis",
        location: "Buxoro",
        area: 100,
        floor: 3,
        description: "Markazda, lift bor, reklama uchun yaxshi joy.",
        img: "https://avatars.mds.yandex.net/i?id=9547dd5373dfaff774d6ac7089492e00571e43f9-9835267-images-thumbs&n=131"
    },
    {
        id: 5,
        title: "1 xonali arzon kvartira",
        price: 90000,
        rooms: 1,
        location: "Toshkent",
        area: 40,
        floor: 4,
        description: "Metro yaqinida, lift yo'q, arzon narxda.",
        img: "https://avatars.mds.yandex.net/i?id=08990a96249bd013a9a9da31d4e045f63c3d3495-12143639-images-thumbs&n=13"
    },
    {
        id: 6,
        title: "5 xonali katta hovli",
        price: 850000,
        rooms: 5,
        location: "Namangan",
        area: 450,
        floor: 2,
        description: "Bog'li, bazaviy maktab yonida, 3 avtomashina uchun joy.",
        img: "https://avatars.mds.yandex.net/i?id=5a44522951f14a6bc2daf35a486349b4b0fcd869-5192743-images-thumbs&n=13"
    }
];

// DOM elementlari
const propertiesContainer = document.getElementById('properties-container');
const applyFiltersBtn = document.getElementById('apply-filters');
const modal = document.getElementById('property-modal');
const closeModalBtn = document.querySelector('.close');
const modalDetailsEl = document.getElementById('modal-details');
const contactBtn = document.getElementById('contact-btn');
const phoneNumberEl = document.getElementById('phone-number');

let currentProperty = null;

// Barcha uy-joylarni chiqarish
function renderProperties(list) {
    propertiesContainer.innerHTML = '';
    list.forEach(property => {
        const propertyEl = document.createElement('div');
        propertyEl.classList.add('property');
        propertyEl.innerHTML = `
            <img src="${property.img}" alt="${property.title}">
            <div class="property-info">
                <h3>${property.title}</h3>
                <p> ${property.location}</p>
                <p> ${property.rooms} xona |  ${property.area} m² | ${property.floor}-qavat</p>
                <p class="price">${property.price.toLocaleString()} ming so'm</p>
                <button class="view-details" data-id="${property.id}">Batafsil</button>
            </div>
        `;
        propertiesContainer.appendChild(propertyEl);
    });

    // Batafsil tugmalari
    document.querySelectorAll('.view-details').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.getAttribute('data-id'));
            showPropertyDetails(id);
        });
    });
}

// Filtrlash
applyFiltersBtn.addEventListener('click', () => {
    const minPrice = parseFloat(document.getElementById('min-price').value) || 0;
    const maxPrice = parseFloat(document.getElementById('max-price').value) || Infinity;
    const rooms = document.getElementById('rooms').value;
    const location = document.getElementById('location').value;

    const filtered = properties.filter(p => {
        const matchPrice = p.price >= minPrice && p.price <= maxPrice;
        const matchRooms = !rooms || p.rooms.toString() === rooms || (rooms === "4+" && typeof p.rooms === 'number' && p.rooms >= 4);
        const matchLocation = !location || p.location === location;
        return matchPrice && matchRooms && matchLocation;
    });

    renderProperties(filtered);
});

// Batafsil modal ochish
function showPropertyDetails(id) {
    currentProperty = properties.find(p => p.id === id);
    if (!currentProperty) return;

    modalDetailsEl.innerHTML = `
        <h2>${currentProperty.title}</h2>
        <img src="${currentProperty.img}" alt="${currentProperty.title}" style="width:100%; border-radius:10px; margin:1rem 0;">
        <p><strong>Joylashuv:</strong> ${currentProperty.location}</p>
        <p><strong> Narxi:</strong> ${currentProperty.price.toLocaleString()} ming so'm</p>
        <p><strong> Xonalar:</strong> ${currentProperty.rooms}</p>
        <p><strong> Maydoni:</strong> ${currentProperty.area} m²</p>
        <p><strong> Qavat:</strong> ${currentProperty.floor}</p>
        <p><strong> Tavsif:</strong> ${currentProperty.description}</p>
    `;

    modal.style.display = 'block';
}

// Modalni yopish
closeModalBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Raqamni ko'rsatish
contactBtn.addEventListener('click', () => {
    phoneNumberEl.style.display = 'block';
    contactBtn.textContent = " Raqam ko'rsatildi";
    contactBtn.disabled = true;
});

// Dastur ishga tushganda
renderProperties(properties);