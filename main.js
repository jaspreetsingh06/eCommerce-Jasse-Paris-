const hamburger = document.querySelector('.hamburger');
const navList = document.querySelector('.nav-list');

hamburger.addEventListener('click', () => {
    navList.classList.toggle('navlist-active');
});



// Add To Cart Counter

const cartButtons = document.querySelectorAll('.addToCart');

let cartCountElement = document.querySelector('.cart-count');


// Create cart count if not present
if (!cartCountElement) {

    const cartIcon = document.querySelector('.fa-shopping-bag').parentElement;

    cartCountElement = document.createElement('span');

    cartCountElement.classList.add('cart-count');

    cartCountElement.innerText = '0';

    cartIcon.appendChild(cartCountElement);
}

let count = 0;

cartButtons.forEach(button => {

    button.addEventListener('click', () => {

        count++;

        cartCountElement.innerText = count;

        button.innerText = 'ADDED';

        button.style.backgroundColor = '#333';

        setTimeout(() => {

            button.innerText = 'ADD TO CART';

            button.style.backgroundColor = '#e6303d';

        }, 1000);

    });

});



// Newsletter Email Validation

const subscribeBtn = document.querySelector('.search button');

const emailInput = document.querySelector('.search input');

subscribeBtn.addEventListener('click', () => {

    const emailValue = emailInput.value.trim();

    if(emailValue === ''){

        alert('Please enter your email');

    }

    else if(!emailValue.includes('@') || !emailValue.includes('.')){

        alert('Please enter a valid email');

    }

    else{

        alert('Subscribed Successfully!');

        emailInput.value = '';

    }

});




// Smooth Scroll for Navbar Links

const navLinks = document.querySelectorAll('.link');

navLinks.forEach(link => {

    link.addEventListener('click', (e) => {

        e.preventDefault();

    });

});




// Product Card Hover Animation

const cards = document.querySelectorAll('.card');

cards.forEach(card => {

    card.addEventListener('mouseenter', () => {

        card.style.transform = 'translateY(-10px)';

    });

    card.addEventListener('mouseleave', () => {

        card.style.transform = 'translateY(0px)';

    });

});




// Scroll Animation

const sections = document.querySelectorAll('.section');

window.addEventListener('scroll', () => {

    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        if(sectionTop < window.innerHeight - 100){

            section.style.opacity = '1';

            section.style.transform = 'translateY(0px)';

        }

    });

});




// Initial Styles for Scroll Animation

sections.forEach(section => {

    section.style.opacity = '0';

    section.style.transform = 'translateY(50px)';

    section.style.transition = 'all 0.6s ease';

});




// Search Icon Click Effect

const searchIcon = document.querySelector('.fa-magnifying-glass');

searchIcon.addEventListener('click', () => {

    alert('Search feature coming soon!');

});