const header = document.querySelector(".large-screen-header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
        header.classList.add("scrolled");
    }
    else {
        header.classList.remove("scrolled");
    }
});



const tab = document.querySelectorAll(".tab").forEach(tab => {
    tab.addEventListener("click", () => {
        document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
    })
});


function openSideBar() {
    const sideBar = document.querySelector(".menu");
    sideBar.style.display = "flex";

    setTimeout(() => {
        document.addEventListener("click", handleOutsideClick);
    }, 0);
}


function closeSideBar() {
    const sideBar = document.querySelector(".menu");
    sideBar.style.display = "none";
}


function toggleDropdown(id) {
    const field = document.getElementById(id);
    const isOpen = field.classList.contains("open");

    document.querySelectorAll(".dropdown-field").forEach(f => f.classList.remove("open"));
    
    if (!isOpen) field.classList.add("open");
}



// ── SELECT A MENU ITEM ──
function selectType(dropdownId, labelId, el) {
    // Get the text of the clicked item
    const text = el.innerText.trim();

    // Update the trigger label to show the selected value
    document.getElementById(labelId).textContent = text;

    // Close the dropdown
    document.getElementById(dropdownId).classList.remove('open');

    // Remove 'selected' from all items in this menu, then add it to the clicked one
    el.closest('.dropdown-menu').querySelectorAll('.menu-item').forEach(i => i.classList.remove('selected'));
    el.classList.add('selected');
}



document.addEventListener('click', e => {
    if (!e.target.closest('.dropdown-field')) {
        document.querySelectorAll('.dropdown-field').forEach(f => f.classList.remove('open'));
    }
});



// Pagination Code

const swiper = new Swiper('.swiper', {
    direction: 'horizontal',
    loop: true,
    slidesPerView: 1,
    spaceBetween: 15,
    breakpoints: {
        768: {
            slidesPerView: 3,
            spaceBetween: 20,
        }
    },
    autoplay: {                    // ✅ add this
        delay: 3000,               // time between slides in milliseconds (3s)
        disableOnInteraction: false, // keeps autoplay going after user swipes
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
});