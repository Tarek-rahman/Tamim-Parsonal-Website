const sliderWrapper = document.getElementById('sliderWrapper');

const sliderIndicators = document.getElementById('sliderIndicators');

const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');


const sliderImg = [
  './images/slider1.jpeg',
  './images/slider2.jpeg',
  './images/slider3.jpeg',
  './images/slider4.jpeg',
  './images/slider5.jpeg',
  './images/slider6.jpeg',
];

function initializeSlider() {
  let curentIndex = 0;
  sliderImg.forEach((image, index) => {
    const img = document.createElement('img');
    img.src = image;
    img.alt = `image ${index + 1}`;
    sliderWrapper.appendChild(img);

    const indicator = document.createElement('div');
    indicator.className = `indicator ${index === 0 ? 'active' : ''}`;
    indicator.addEventListener('click', () => goToSlide(index));
    sliderIndicators.appendChild(indicator);
  });

// go the specific slide
  const goToSlide = (index) => {
    curentIndex = index;
    updateSlider();
  }

  // update slider function
  function updateSlider() {
    sliderWrapper.style.transform = `translateX(-${curentIndex * 100}%)`;
    document.querySelectorAll('.indicator').forEach((indicator, index) => {
      indicator.classList.toggle('active', index === curentIndex);
    })
  }

  const nextSlide = () => {
    curentIndex = (curentIndex + 1) % sliderImg.length;
    updateSlider();
  }
  nextBtn.addEventListener('click', nextSlide);

  const prevSlide = () => {
    if (curentIndex == 0) {
      curentIndex = sliderImg.length;
    }
    curentIndex = (curentIndex - 1) % sliderImg.length;
    updateSlider();
  }
  prevBtn.addEventListener('click', prevSlide);

  let autoSlider = setInterval(nextSlide, 3000);

  sliderWrapper.addEventListener('mouseenter', () => {
    clearInterval(autoSlider);
  });
  sliderWrapper.addEventListener('mouseleave', () => {
   autoSlider = setInterval(nextSlide, 3000);
  });

}
document.addEventListener('DOMContentLoaded', () => {
  initializeSlider();
})