let duyuruGosterildi = false;
    let etkinlikGosterildi = false;
  
    function toggleDuyuru() {
      const extra = document.getElementById("extra-duyuru");
      extra.classList.toggle("hidden");
      duyuruGosterildi = !duyuruGosterildi;
      event.target.textContent = duyuruGosterildi ? "Gizle" : "Tümünü Göster";
    }
  
    function toggleEtkinlik() {
      const extra = document.getElementById("extra-etkinlik");
      extra.classList.toggle("hidden");
      etkinlikGosterildi = !etkinlikGosterildi;
      event.target.textContent = etkinlikGosterildi ? "Gizle" : "Tümünü Göster";
    }

    const counters = document.querySelectorAll('.counter');

const animateCounters = () => {
  counters.forEach(counter => {
    const updateCount = () => {
      const target = +counter.getAttribute('data-target');
      const count = +counter.innerText;
      const increment = target / 100; // hız

      if (count < target) {
        counter.innerText = Math.ceil(count + increment);
        setTimeout(updateCount, 30); // hız ayarı
      } else {
        counter.innerText = target.toLocaleString();
      }
    };

    updateCount();
  });
};

// Sayfa kaydırıldığında başlasın
let started = false;
window.addEventListener('scroll', () => {
  const section = document.querySelector('.counter-box');
  const sectionTop = section.getBoundingClientRect().top;

  if (!started && sectionTop < window.innerHeight - 100) {
    started = true;
    animateCounters();
  }
});