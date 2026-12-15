const slides = Array.from(document.querySelectorAll('.slide'));
const backButton = document.getElementById('backButton');
const nextButton = document.getElementById('nextButton');
const slideCount = document.getElementById('slideCount');
const progressFill = document.getElementById('progressFill');
const customReplyLink = document.getElementById('customReplyLink');
const customReply = document.getElementById('customReply');
let currentSlide = 0;

const whatsappNumber = '628811545817';
const minimumReplyLength = 100;

function whatsappUrl(message) {
  const params = new URLSearchParams({ phone: whatsappNumber, text: message });
  return `https://web.whatsapp.com/send?${params.toString()}`;
}

function updateReplyLinks() {
  const message = customReply.value.trim();
  const isValid = message.length >= minimumReplyLength;

  customReplyLink.href = isValid ? whatsappUrl(message) : '#';
  customReplyLink.classList.toggle('is-disabled', !isValid);
  customReplyLink.setAttribute('aria-disabled', String(!isValid));
  customReplyLink.tabIndex = isValid ? 0 : -1;
}

function showSlide(index) {
  currentSlide = Math.max(0, Math.min(index, slides.length - 1));

  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle('active', slideIndex === currentSlide);
  });

  backButton.disabled = currentSlide === 0;
  nextButton.hidden = currentSlide === slides.length - 1;
  slideCount.innerHTML = `${String(currentSlide + 1).padStart(2, '0')} <span>/</span> ${String(slides.length).padStart(2, '0')}`;
  progressFill.style.width = `${((currentSlide + 1) / slides.length) * 100}%`;
}

backButton.addEventListener('click', () => showSlide(currentSlide - 1));
nextButton.addEventListener('click', () => showSlide(currentSlide + 1));
customReply.addEventListener('input', updateReplyLinks);
customReplyLink.addEventListener('click', (event) => {
  if (customReply.value.trim().length < minimumReplyLength) {
    event.preventDefault();
  }
});

updateReplyLinks();
showSlide(0);
