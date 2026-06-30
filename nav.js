const navEntries = performance.getEntriesByType("navigation");
if (navEntries.length > 0 && navEntries[0].type === "reload") {
  window.location.href = 'index.html';
}

// Register Service Worker for PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('ServiceWorker registration successful with scope: ', registration.scope);
      })
      .catch(err => {
        console.log('ServiceWorker registration failed: ', err);
      });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initPreloader();
  initMatrixRain();
  initPageTransitions();
});

function initNavbar() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-item');
  
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('nav-active');
    });
  }

  // Handle mobile dropdown toggle
  navItems.forEach(item => {
    const mainLink = item.querySelector('.nav-link');
    const dropdown = item.querySelector('.dropdown-menu');
    
    if (mainLink && dropdown) {
      // 1. Prevent click redirection
      mainLink.addEventListener('click', (e) => {
        if (window.innerWidth <= 900) {
          e.preventDefault(); 
          e.stopPropagation();
          item.classList.toggle('active'); 
        }
      });
      // 2. Completely strip the href on mobile to make redirection physically impossible
      if (window.innerWidth <= 900) {
        mainLink.setAttribute('href', 'javascript:void(0)');
      }
    }
  });

  // Highlight active link
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === currentPath) {
      link.classList.add('active');
    }
  });
}

function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.style.opacity = '0';
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 500);
    }, 2000); // Wait 2s for shield drawing animation
  }
}



function initPageTransitions() {
  const links = document.querySelectorAll('a[href]:not([target="_blank"]):not([href^="#"])');
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      // On mobile, if this link is a nav-link with a dropdown, DO NOT redirect - let the dropdown open
      if (window.innerWidth <= 900) {
        const parentItem = this.closest('.nav-item');
        if (parentItem && parentItem.querySelector('.dropdown-menu') && this.classList.contains('nav-link')) {
          return; // Stop here, let the dropdown handler take over
        }
      }
      
      if (this.hostname === window.location.hostname) {
        e.preventDefault();
        const target = this.href;
        document.body.classList.add('fade-out');
        setTimeout(() => {
          window.location.href = target;
        }, 500);
      }
    });
  });
  
  // Remove fade-out class on page show (for back button)
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      document.body.classList.remove('fade-out');
    }
  });
}

function initMatrixRain() {
  const canvas = document.getElementById('matrix-bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const katakana = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレゲゼデベペオォコソトノホモヨョロゴゾドボポヴッン';
  const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const nums = '0123456789';
  const alphabet = katakana + latin + nums;
  
  const fontSize = 16;
  const columns = canvas.width / fontSize;
  
  const drops = [];
  for(let x = 0; x < columns; x++) {
    drops[x] = 1;
  }
  
  function draw() {
    ctx.fillStyle = 'rgba(13, 17, 23, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#00f5ff'; // Cyan matrix
    ctx.font = fontSize + 'px monospace';
    
    for(let i = 0; i < drops.length; i++) {
      const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);
      
      if(drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }
  
  let animId;
  function loop() {
    draw();
    animId = requestAnimationFrame(loop);
  }
  loop();
  
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
  
  window.addEventListener('unload', () => {
    cancelAnimationFrame(animId);
  });
}


