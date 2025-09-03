
// type interval
let typed2 = new Typed('.text', {
  strings: ['Weeding Photography', 'Food Photography', 'Weeding Photography', 'Macro Photography'],
  typedSpeed: 50,
  backSpeed: 50,
  fadeOut: false,
  loop: true
});

// menu ber click event
const menuClickEvent = () => {
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('.nav');
  const xmarks = document.querySelector('.xmarks');
  menu.addEventListener('click', () => {
    nav.classList.toggle('navber');
  });
  xmarks.addEventListener('click', () => {
    nav.classList.remove('navber');
  });
}
menuClickEvent();


// faq section
const faqBtnClick = () => {
  const faqBox = document.querySelectorAll('.faq_box');
  faqBox.forEach(faqbtn => {
    faqbtn.addEventListener('click', () => {
      faqbtn.classList.toggle('show_ans');
    });
  });
}
faqBtnClick();
