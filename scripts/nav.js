const body = document.body;
console.log(body)
const header = document.querySelector("header");
const main = document.querySelector("main");
const headerHeight = document.querySelector("header").offsetHeight;
main.style.top = headerHeight + "px";
let lastScroll = 0;
window.addEventListener("scroll", () => {
  let currentScroll = window.pageYOffset;
  if (currentScroll - lastScroll > 0) {
    header.classList.add("scroll-down");
    header.classList.remove("scroll-up");
  } else {
    // scrolled up -- header show
    header.classList.add("scroll-up");
    header.classList.remove("scroll-down");
  }
  lastScroll = currentScroll;
});

// mobile navigation
const nav = document.querySelector('.primary-navigation');
const navToggle = document.querySelector('.mobile-nav-toggle');
// const closeNavBtn = document.querySelector('.close-nav-btn');
let navLink = document.querySelectorAll('.nav-link');
// console.log(navLink)

navToggle.addEventListener('click', () => { 

    const visibility = nav.getAttribute("data-visible");
    if (visibility === 'false') {
        nav.setAttribute('data-visible', true);
        navToggle.setAttribute('aria-expanded', true);
        closeNavBtn.classList.remove('hidden')
    } else {
        nav.setAttribute('data-visible', false)
        navToggle.setAttribute('aria-expanded', false);
    }
    // console.log(navToggle.getAttribute('aria-expanded'))
});

for (let i = 0; i < navLink.length; i++) {
    console.log(navLink[i])
    navLink[i].addEventListener('click', () => {
        nav.setAttribute('data-visible', false);
        navToggle.setAttribute('aria-expanded', false);
    })
}

