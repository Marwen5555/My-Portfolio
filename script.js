let burger = document.querySelector('.burger');
let mobileNav = document.querySelector('.mobileNav');
let links = document.querySelectorAll('a');
let infoSections = document.querySelectorAll('.projects .info');
let header = document.querySelector('header');
let body = document.querySelector('body');

burger.addEventListener('click', function () {
  mobileNav.classList.toggle('classlistNav');
  body.classList.toggle('ClBodyNav');
});

let lune = document.querySelector('.moon');
let changeIcon = document.querySelector('.moon i');
let changeImage = document.querySelector('.landing .image img');
let arrowTop = document.querySelector('.arrow-top');
let ankerlinksProjects = document.querySelectorAll('.projects a');
let ankerlinkLanding = document.querySelector('.landing .contact');
let btnSub = document.querySelector('footer .btn-sub');
let sliderButtons = document.querySelectorAll('.projects button');
let popup = document.querySelector('.popup');
let btn_cancel = document.querySelector('.cancel');
let skills_boxs = document.querySelectorAll('.skills .container>*');

// ✅ Preload dark and light images
const darkImage = new Image();
darkImage.src = "Images/profilPicture.png";

const lightImage = new Image();
lightImage.src = "Images/profile-pic.png";

lune.addEventListener('click', function () {
  body.classList.toggle('classlistDarkMode');

  const isDark = body.classList.contains('classlistDarkMode');

  links.forEach(function (ele) {
    ele.classList.toggle('ankerLinks');
  });
  header.classList.toggle('headerColor');
  infoSections.forEach(function (ele) {
    ele.classList.toggle('classlistInfo');
  });
  mobileNav.classList.toggle('classlistNavMobile');
  arrowTop.classList.toggle('classlistArrow');
  ankerlinksProjects.forEach(function (ele) {
    ele.classList.toggle('ClasslistBg-ankerLink');
  });
  sliderButtons.forEach(function (ele) {
    ele.classList.toggle('classlistsliderButtons');
  });

  popup.classList.toggle('classlisBgPopup');
  ankerlinkLanding.classList.toggle('ClasslistBg-ankerLink');
  btnSub.classList.toggle('ClasslistBg-ankerLink');
  btn_cancel.classList.toggle('classlistBtnCancel');

  skills_boxs.forEach(function (ele) {
    ele.classList.toggle('classlistArrow');
  });

  // ✅ Update image and icon based on dark mode state
  changeImage.src = isDark ? "Images/profilPicture.png" : "Images/profile-pic.png";
  changeIcon.className = isDark ? 'fa-regular fa-sun' : 'fa-regular fa-moon';
});

window.addEventListener('scroll', function () {
  if (window.scrollY > 400) {
    arrowTop.style.display = 'flex';
  } else {
    arrowTop.style.display = 'none';
  }
});

let mobileLinks = document.querySelectorAll('.mobileNav a');
mobileLinks.forEach(function (ele) {
  ele.onclick = function () {
    mobileNav.classList.remove('classlistNav');
    body.classList.remove('ClBodyNav');
  };
});

// ---------------------
// Carousel Scripting
// ---------------------
let currentIndex = 0;
let projects = document.querySelectorAll('.projects .project-item');
let totalProjects = projects.length;
let container = document.querySelector('.projects .container');
let indicatorsContainer = document.querySelector('.carousel-indicators');

// Touch/swipe variables
let startX = 0;
let currentX = 0;
let isDragging = false;

// Initialize carousel
function initCarousel() {
  createIndicators();
  updateCarousel();
}

// Create indicators
function createIndicators() {
  indicatorsContainer.innerHTML = '';
  for (let i = 0; i < totalProjects; i++) {
    const indicator = document.createElement('div');
    indicator.className = 'indicator';
    if (i === 0) indicator.classList.add('active');
    indicator.addEventListener('click', () => {
      currentIndex = i;
      updateCarousel();
    });
    indicatorsContainer.appendChild(indicator);
  }
}

// Update carousel position
function updateCarousel() {
  const offset = -currentIndex * 100;
  container.style.transform = `translateX(${offset}%)`;
  
  // Update active indicator
  document.querySelectorAll('.carousel-indicators .indicator').forEach((indicator, index) => {
    indicator.classList.toggle('active', index === currentIndex);
  });
}

// Move carousel with buttons
function moveCarousel(step) {
  currentIndex = (currentIndex + step + totalProjects) % totalProjects;
  updateCarousel();
}

// Touch/swipe functionality
container.addEventListener('touchstart', handleTouchStart, { passive: false });
container.addEventListener('touchmove', handleTouchMove, { passive: false });
container.addEventListener('touchend', handleTouchEnd);

container.addEventListener('mousedown', handleMouseDown);
container.addEventListener('mousemove', handleMouseMove);
container.addEventListener('mouseup', handleMouseUp);
container.addEventListener('mouseleave', handleMouseUp);

function handleTouchStart(e) {
  startX = e.touches[0].clientX;
  currentX = startX;
  isDragging = true;
  container.style.cursor = 'grabbing';
  container.style.transition = 'none';
}

function handleTouchMove(e) {
  if (!isDragging) return;
  e.preventDefault();
  
  currentX = e.touches[0].clientX;
  const diff = currentX - startX;
  const sensitivity = 0.5; // Adjust swipe sensitivity
  
  // Calculate temporary transform during swipe
  const baseOffset = -currentIndex * 100;
  const swipeOffset = (diff / container.offsetWidth) * 100 * sensitivity;
  container.style.transform = `translateX(calc(${baseOffset}% + ${swipeOffset}%))`;
}

function handleTouchEnd() {
  if (!isDragging) return;
  
  const diff = currentX - startX;
  const swipeThreshold = 50; // Minimum swipe distance in pixels
  
  if (Math.abs(diff) > swipeThreshold) {
    if (diff > 0) {
      // Swipe right - go to previous
      moveCarousel(-1);
    } else {
      // Swipe left - go to next
      moveCarousel(1);
    }
  } else {
    // Not enough swipe, return to current position
    updateCarousel();
  }
  
  isDragging = false;
  container.style.cursor = 'grab';
  container.style.transition = 'transform 0.3s ease';
}

// Mouse drag functionality
function handleMouseDown(e) {
  startX = e.clientX;
  currentX = startX;
  isDragging = true;
  container.style.cursor = 'grabbing';
  container.style.transition = 'none';
}

function handleMouseMove(e) {
  if (!isDragging) return;
  
  currentX = e.clientX;
  const diff = currentX - startX;
  const sensitivity = 0.5;
  
  // Calculate temporary transform during drag
  const baseOffset = -currentIndex * 100;
  const dragOffset = (diff / container.offsetWidth) * 100 * sensitivity;
  container.style.transform = `translateX(calc(${baseOffset}% + ${dragOffset}%))`;
}

function handleMouseUp() {
  if (!isDragging) return;
  
  const diff = currentX - startX;
  const dragThreshold = 50;
  
  if (Math.abs(diff) > dragThreshold) {
    if (diff > 0) {
      moveCarousel(-1);
    } else {
      moveCarousel(1);
    }
  } else {
    updateCarousel();
  }
  
  isDragging = false;
  container.style.cursor = 'grab';
  container.style.transition = 'transform 0.3s ease';
}

// Auto-advance carousel (optional)
let autoAdvanceInterval;

function startAutoAdvance() {
  autoAdvanceInterval = setInterval(() => {
    moveCarousel(1);
  }, 5000); // Change slide every 5 seconds
}

function stopAutoAdvance() {
  clearInterval(autoAdvanceInterval);
}

// Pause auto-advance on user interaction
container.addEventListener('mouseenter', stopAutoAdvance);
container.addEventListener('touchstart', stopAutoAdvance);
container.addEventListener('mouseleave', startAutoAdvance);

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initCarousel();
  startAutoAdvance();
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
  if (e.key === 'ArrowLeft') {
    moveCarousel(-1);
  } else if (e.key === 'ArrowRight') {
    moveCarousel(1);
  }
});

// ---------------------
// Popup Scripting
// ---------------------

let contact_link = document.querySelector('.landing .contact');
let picProfil = document.querySelector('.pic-Profil');

contact_link.onclick = function (event) {
  event.preventDefault();
  popup.classList.add('classlistPopup');
  body.classList.add('classlistBody');
  picProfil.classList.add('classlistPicProfil');
};

btn_cancel.onclick = function () {
  popup.classList.remove('classlistPopup');
  body.classList.remove('classlistBody');
  picProfil.classList.remove('classlistPicProfil');
};

// ---------------------
// Testimonials Carousel
// ---------------------

let currentIndexx = 0;
const testimonials = document.querySelectorAll('.testimonial-item');
const bullets = document.querySelectorAll('.bullets span');

function showTestimonial(index) {
  testimonials.forEach(testimonial => testimonial.classList.remove('active'));
  testimonials[index].classList.add('active');
  bullets.forEach(bullet => bullet.classList.remove('active'));
  bullets[index].classList.add('active');
}

function startCarousel() {
  setInterval(() => {
    currentIndexx = (currentIndexx + 1) % testimonials.length;
    showTestimonial(currentIndexx);
  }, 3000);
}

showTestimonial(currentIndexx);
startCarousel();

// ---------------------
// Typewriter Effect
// ---------------------

const text = "Front-End Developer";
const typingElement = document.getElementById("typewriter");
let index = 0;

function typeWriter() {
  if (index < text.length) {
    typingElement.textContent += text.charAt(index); // safer than innerHTML
    index++;
    setTimeout(typeWriter, 100);
  }
}

// ---------------------
// Preloader + ScrollReveal Fix
// ---------------------

const MINIMUM_TIME = 2000;
const start = Date.now();

window.addEventListener('load', function () {
  const now = Date.now();
  const elapsed = now - start;
  const remaining = MINIMUM_TIME - elapsed;
  const delay = remaining > 0 ? remaining : 0;

  const preloader = document.getElementById('preloader');
  const content = document.getElementById('main-content');

  setTimeout(() => {
    preloader.classList.add('fade-out');

    setTimeout(() => {
      preloader.style.display = 'none';
      content.style.display = 'block';

      // ⏳ Delay the typewriter effect by 1 second after content is shown
      setTimeout(() => {
        typeWriter();
      }, 1000);

      // ✅ Re-initialize ScrollReveal after content is visible
      ScrollReveal().reveal('.skills .container div', {
        duration: 1000,
        delay: 200,
        origin: 'bottom',
        distance: '100px',
        opacity: 0,
        scale: 0.8,
        interval: 200,
        reset: false
      });

    }, 600); // Preloader fade-out duration
  }, delay);
});


// Add to the ScrollReveal section
ScrollReveal().reveal('.service-card', {
  interval: 100,
  duration: 1000,
  distance: '30px',
  origin: 'bottom',
  easing: 'ease-out',
  delay: 200
});