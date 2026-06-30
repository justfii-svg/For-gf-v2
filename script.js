/* ==========================================
   SCRIPT.JS - Love Website
   Interactivity for Loader, Typing, and Music (Smart Audio)
   ========================================== */

window.addEventListener('DOMContentLoaded', () => {
  
  // 1. LOADER CONTROLLER
  const loader = document.querySelector('.loader');
  setTimeout(() => {
    if (loader) {
      loader.classList.add('fade-out');
    }
  }, 1500);

  // 2. TYPING EFFECT CONTROLLER
  const typingElement = document.querySelector('.typing');
  const words = [
    "I Love You More Than Yesterday 🤍", 
    "Kamu adalah duniaku ✨", 
    "Terima kasih sudah ada di hidupku 🥰"
  ];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    if (!typingElement) return;
    
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      typingElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
      typeSpeed = 2000; 
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length; 
      typeSpeed = 500; 
    }

    setTimeout(typeEffect, typeSpeed);
  }

  setTimeout(typeEffect, 2200);

  // 3. SMART AUDIO CONTROLLER (Anti-Putus Pas Pindah Halaman)
  const musicBtn = document.querySelector('.music-btn');
  const bgMusic = document.getElementById('bgmusic');

  if (musicBtn && bgMusic) {
    // Cek status musik dari memori browser
    const isPlaying = localStorage.getItem('music_playing') === 'true';
    const musicTime = localStorage.getItem('music_time');

    // Lanjutkan lagu dari detik terakhir
    if (musicTime) {
      bgMusic.currentTime = parseFloat(musicTime);
    }

    // Kalau sebelumnya nyala, otomatis putar lagi
    if (isPlaying) {
      bgMusic.play()
        .then(() => {
          musicBtn.innerHTML = "⏸ Stop Music";
          musicBtn.classList.add('playing');
        })
        .catch(() => {
          musicBtn.innerHTML = "🎵 Play Music (Resume)";
        });
    }

    // Simpan detik lagu secara berkala
    bgMusic.addEventListener('timeupdate', () => {
      localStorage.setItem('music_time', bgMusic.currentTime);
    });

    // Tombol on/off manual
    musicBtn.addEventListener('click', () => {
      if (bgMusic.paused) {
        bgMusic.play().then(() => {
          musicBtn.innerHTML = "⏸ Stop Music";
          musicBtn.classList.add('playing');
          localStorage.setItem('music_playing', 'true');
        });
      } else {
        bgMusic.pause();
        musicBtn.innerHTML = "🎵 Play Music";
        musicBtn.classList.remove('playing');
        localStorage.setItem('music_playing', 'false');
      }
    });
  }
});

// Animasi muncul pelan (Fade-in)
window.addEventListener('load', () => {
  const sideInfo = document.querySelector('.side-info');
  sideInfo.style.opacity = '0';
  sideInfo.style.transition = 'opacity 1.5s ease-in';
  
  setTimeout(() => {
    sideInfo.style.opacity = '1';
  }, 500);
});
