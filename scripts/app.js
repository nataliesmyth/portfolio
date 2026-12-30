const contactEl = document.getElementById('contact');
const navListEl = document.querySelector('.nav-list');

window.onload = function() {
  console.log('onload!')
}

contactEl.addEventListener('submit', e => {
  e.preventDefault();
  let inputEl = contactEl.querySelector('input');
  let errorEl = inputEl.parentElement.lastElementChild;
  console.log(errorEl)
  errorEl.classList.remove('hidden');
});

// footer: update year automatically
document.getElementById("copyright-year").innerHTML = `${new Date().getFullYear()}`;
