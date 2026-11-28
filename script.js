// 1. Floating 6s and 7s in the background
const bg = document.getElementById('bg');
for (let i = 0; i < 14; i++) {
  const s = document.createElement('span');
  s.textContent = i % 2 ? '7' : '6';
  s.style.left = Math.random() * 95 + '%';
  s.style.top = Math.random() * 90 + '%';
  s.style.fontSize = 40 + Math.random() * 60 + 'px';
  s.style.animationDelay = -Math.random() * 9 + 's';
  bg.appendChild(s);
}

// 2. The six / seven button: alternates text each click
const six = document.getElementById('six');
let count = 0;
six.addEventListener('click', () => {
  count++;
  six.textContent = (count % 2 ? 'SIX… ' : 'SEVEN!! ') + '(x' + count + ')';
});

// 3. Lightbox: click a gallery photo to see it big, click again to close
const lightbox = document.getElementById('lightbox');
const bigImg = lightbox.querySelector('img');
document.querySelectorAll('figure img').forEach(img => {
  img.addEventListener('click', () => {
    bigImg.src = img.src;
    bigImg.alt = img.alt;
    lightbox.hidden = false;
  });
});
lightbox.addEventListener('click', () => { lightbox.hidden = true; });
