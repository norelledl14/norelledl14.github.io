const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 }); // trigger when 10% of element is visible

// Observe all elements you want to animate
document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));


