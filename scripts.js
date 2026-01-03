let index = 0;
const images = document.querySelectorAll('.slideshow img');
const total = images.length;

function showNextImage() {
    images[index].classList.remove('active');
    index = (index + 1) % total;
    images[index].classList.add('active');
}

// troca a cada 3 segundos
setInterval(showNextImage, 3000);
