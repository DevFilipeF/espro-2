window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    header.style.top = window.scrollY > 50 ? '-100px' : '0';
  
    // Show or hide "back to top" button
    const backToTop = document.getElementById('backToTop');
    if (window.scrollY > 400) {
      backToTop.style.display = 'block';
    } else {
      backToTop.style.display = 'none';
    }
  
    // Scroll reveal effect
    document.querySelectorAll('.reveal').forEach(el => {
      const top = el.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      if (top < windowHeight - 100) {
        el.classList.add('active');
      }
    });
  });
  
  // Back to top button
  document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });