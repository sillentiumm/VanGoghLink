const burger = document.querySelector('#burger')
const burgerOpen = document.querySelector('#burger-open')
const burgerClose = document.querySelector('#burger-close')
const burgerNav = document.querySelector('#burger-nav')

const openClosedBurger = () => {
  if (burger.classList.contains('closed')) {
    burger.classList.remove('closed')
    document.body.classList.add('no-scroll')
  } else {
    burger.classList.add('closed')
    document.body.classList.remove('no-scroll')
  } 
}

burgerOpen.addEventListener('click', function() {
  openClosedBurger()
});

burgerClose.addEventListener('click', function() {
  openClosedBurger()
});

burgerNav.addEventListener('click', function() {
  openClosedBurger()
});