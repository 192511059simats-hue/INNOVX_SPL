/*
 * SCRIPT.JS - INNOVX_SPL Dynamic Landing Page Engine
 * Implements smooth custom animations, cursor particle physics, canvas constellation networks,
 * live stats count, accordion mechanics, project gallery filters, carousel, and a custom quote builder.
 */

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Custom Cursor and Highlight Engine ---
  const cursorOuter = document.querySelector('.custom-cursor');
  const cursorDot = document.querySelector('.custom-cursor-dot');
  const interactiveElements = document.querySelectorAll('a, button, input, select, textarea, .faq-trigger, .filter-btn, .checkbox-label, .file-upload-wrapper, .tech-tab-btn');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let cursorX = mouseX;
  let cursorY = mouseY;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Immediate response for the micro-dot
    if (cursorDot) {
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    }

    // Dynamic mouse spot backdrop glow
    const spotlight = document.querySelector('.mouse-spotlight');
    if (spotlight) {
      spotlight.style.left = `${e.clientX}px`;
      spotlight.style.top = `${e.clientY}px`;
    }
  });

  // Smooth interpolation for the outer cursor ring
  function updateCursorPhysics() {
    const ease = 0.15; // smoothness factor
    cursorX += (mouseX - cursorX) * ease;
    cursorY += (mouseY - cursorY) * ease;

    if (cursorOuter) {
      cursorOuter.style.left = `${cursorX}px`;
      cursorOuter.style.top = `${cursorY}px`;
    }
    requestAnimationFrame(updateCursorPhysics);
  }
  updateCursorPhysics();

  // Scale outer ring on interactive hovers
  interactiveElements.forEach(elem => {
    elem.addEventListener('mouseenter', () => {
      if (cursorOuter) cursorOuter.classList.add('cursor-hover');
    });
    elem.addEventListener('mouseleave', () => {
      if (cursorOuter) cursorOuter.classList.remove('cursor-hover');
    });
  });


  // --- 2. Live Spotlight Hover Effects for Service Cards ---
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--x', `${x}px`);
      card.style.setProperty('--y', `${y}px`);
    });
  });


  // --- 3. Premium Preloader Percentage Tracking ---
  const preloader = document.getElementById('preloader');
  const loaderBar = document.getElementById('loaderBar');
  const percentText = document.getElementById('loaderPercent');

  if (preloader && loaderBar && percentText) {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 8) + 4;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        // Graceful departure transition
        setTimeout(() => {
          preloader.style.opacity = '0';
          preloader.style.transform = 'scale(1.05)';
          setTimeout(() => {
            preloader.style.display = 'none';
          }, 800);
        }, 300);
      }
      loaderBar.style.width = `${progress}%`;
      percentText.innerText = `${progress}%`;
    }, 45);
  }


  // --- 4. Interactive Canvas Constellation Engine (Hero Section) ---
  const particleCanvas = document.getElementById('heroParticles');
  if (particleCanvas) {
    const ctx = particleCanvas.getContext('2d');
    let width = particleCanvas.width = particleCanvas.offsetWidth;
    let height = particleCanvas.height = particleCanvas.offsetHeight;

    const particles = [];
    const maxParticles = window.innerWidth < 768 ? 25 : 60;
    const connectionDist = 100;

    // Handle resizing dynamically
    const resizeObserver = new ResizeObserver(entries => {
      for (let entry of entries) {
        width = particleCanvas.width = entry.contentRect.width;
        height = particleCanvas.height = entry.contentRect.height;
      }
    });
    resizeObserver.observe(particleCanvas.parentElement);

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 2 + 1;
        this.color = Math.random() > 0.5 ? 'rgba(59, 130, 246, 0.4)' : 'rgba(6, 182, 212, 0.4)';
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);

      particles.forEach(p => {
        p.update();
        p.draw();
      });

      // Draw connecting lines with opacity based on distance
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDist) {
            const alpha = (1 - dist / connectionDist) * 0.18;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animateParticles);
    }
    animateParticles();
  }


  // --- 5. Interactive Neural Web Canvas (About Section) ---
  const aboutCanvas = document.getElementById('aboutCanvas');
  if (aboutCanvas) {
    const ctx = aboutCanvas.getContext('2d');
    let w = aboutCanvas.width = aboutCanvas.offsetWidth;
    let h = aboutCanvas.height = aboutCanvas.offsetHeight;

    const nodes = [];
    const maxNodes = 18;
    const shockwaves = [];
    let scannerY = 0;
    let scannerDir = 1;

    let mouse = { x: null, y: null, active: false };
    aboutCanvas.addEventListener('mousemove', (e) => {
      const rect = aboutCanvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    });

    aboutCanvas.addEventListener('mouseleave', () => {
      mouse.active = false;
    });

    aboutCanvas.addEventListener('click', (e) => {
      const rect = aboutCanvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;
      shockwaves.push({
        x: clickX,
        y: clickY,
        r: 0,
        maxR: Math.max(w, h) * 0.45,
        speed: 5,
        alpha: 1
      });

      // Boost node speed and push outward
      nodes.forEach(node => {
        const dx = node.x - clickX;
        const dy = node.y - clickY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          node.pulseSpeed = 0.12;
          node.vx = (dx / dist) * 4.5;
          node.vy = (dy / dist) * 4.5;
        }
      });
    });

    class NeuralNode {
      constructor() {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.ox = this.x;
        this.oy = this.y;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.targetR = Math.random() * 4 + 2;
        this.r = Math.random() * this.targetR;
        this.pulseSpeed = 0.03 + Math.random() * 0.02;
        this.pulseDir = 1;
        this.color = Math.random() > 0.45 ? 'rgba(6, 182, 212, 0.75)' : 'rgba(139, 92, 246, 0.75)';
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        this.vx *= 0.94;
        this.vy *= 0.94;

        // Return home
        const dx = this.ox - this.x;
        const dy = this.oy - this.y;
        this.vx += dx * 0.006;
        this.vy += dy * 0.006;

        // Attract to mouse
        if (mouse.active) {
          const mdx = mouse.x - this.x;
          const mdy = mouse.y - this.y;
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mdist < 180) {
            const force = (180 - mdist) / 180;
            this.vx += (mdx / mdist) * force * 0.32;
            this.vy += (mdy / mdist) * force * 0.32;
          }
        }

        this.r += this.pulseSpeed * this.pulseDir;
        if (this.r > this.targetR) {
          this.r = this.targetR;
          this.pulseDir = -1;
        } else if (this.r < 0.5) {
          this.r = 0.5;
          this.pulseDir = 1;
          if (this.pulseSpeed > 0.05) this.pulseSpeed -= 0.02;
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    for (let i = 0; i < maxNodes; i++) {
      nodes.push(new NeuralNode());
    }

    // Fluctuate HUD values
    const synapsesEl = document.getElementById('hudSynapses');
    const latencyEl = document.getElementById('hudLatency');
    const integrityEl = document.getElementById('hudIntegrity');

    let hudCycle = 0;
    function updateHUD() {
      hudCycle++;
      if (synapsesEl && hudCycle % 15 === 0) {
        const rate = Math.floor(1800 + Math.random() * 80);
        synapsesEl.textContent = `${rate.toLocaleString()} Hz`;
      }
      if (latencyEl && hudCycle % 25 === 0) {
        const lat = (0.02 + Math.random() * 0.015).toFixed(3);
        latencyEl.textContent = `${lat} ms`;
      }
      if (integrityEl && hudCycle % 60 === 0) {
        const integ = (99.95 + Math.random() * 0.04).toFixed(2);
        integrityEl.textContent = `${integ}%`;
      }
    }

    function animateNeuralWeb() {
      ctx.clearRect(0, 0, w, h);

      // Draw circuitry background grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.025)';
      ctx.lineWidth = 1;
      for (let i = 0; i < w; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, h);
        ctx.stroke();
      }
      for (let j = 0; j < h; j += 40) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(w, j);
        ctx.stroke();
      }

      // Scanner laser line
      scannerY += 1.2 * scannerDir;
      if (scannerY > h || scannerY < 0) {
        scannerDir *= -1;
      }
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.09)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, scannerY);
      ctx.lineTo(w, scannerY);
      ctx.stroke();

      const scannerGrad = ctx.createLinearGradient(0, scannerY - 25 * scannerDir, 0, scannerY);
      scannerGrad.addColorStop(0, 'transparent');
      scannerGrad.addColorStop(1, 'rgba(6, 182, 212, 0.03)');
      ctx.fillStyle = scannerGrad;
      if (scannerDir === 1) {
        ctx.fillRect(0, scannerY - 25, w, 25);
      } else {
        ctx.fillRect(0, scannerY, w, 25);
      }

      // Draw neural nodes and connections
      ctx.lineWidth = 0.5;
      for (let i = 0; i < nodes.length; i++) {
        nodes[i].update();
        nodes[i].draw();

        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 140) {
            const grad = ctx.createLinearGradient(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y);
            grad.addColorStop(0, 'rgba(6, 182, 212, 0.16)');
            grad.addColorStop(1, 'rgba(139, 92, 246, 0.16)');
            ctx.strokeStyle = grad;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw expanding shockwaves
      for (let s = shockwaves.length - 1; s >= 0; s--) {
        const wave = shockwaves[s];
        wave.r += wave.speed;
        wave.alpha = 1 - (wave.r / wave.maxR);
        if (wave.alpha <= 0) {
          shockwaves.splice(s, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(139, 92, 246, ${wave.alpha * 0.4})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(wave.x, wave.y, wave.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Hover controls / Coordinate indicators
      if (mouse.active) {
        ctx.strokeStyle = 'rgba(6, 182, 212, 0.35)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 8, 0, Math.PI * 2);
        ctx.moveTo(mouse.x - 14, mouse.y);
        ctx.lineTo(mouse.x + 14, mouse.y);
        ctx.moveTo(mouse.x, mouse.y - 14);
        ctx.lineTo(mouse.x, mouse.y + 14);
        ctx.stroke();

        ctx.fillStyle = 'rgba(6, 182, 212, 0.65)';
        ctx.font = '9px monospace';
        ctx.fillText(`X: ${Math.round(mouse.x)}`, mouse.x + 16, mouse.y - 5);
        ctx.fillText(`Y: ${Math.round(mouse.y)}`, mouse.x + 16, mouse.y + 7);

        nodes.forEach(node => {
          const dx = node.x - mouse.x;
          const dy = node.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 185) {
            ctx.strokeStyle = `rgba(6, 182, 212, ${0.45 * (1 - dist / 185)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(node.x, node.y);
            ctx.stroke();
          }
        });
      }

      updateHUD();
      requestAnimationFrame(animateNeuralWeb);
    }

    animateNeuralWeb();

    window.addEventListener('resize', () => {
      if (aboutCanvas.offsetWidth) {
        w = aboutCanvas.width = aboutCanvas.offsetWidth;
        h = aboutCanvas.height = aboutCanvas.offsetHeight;
      }
    });
  }


  // --- 6. Scrolling Interactions (Header state, section reveal) ---
  const header = document.querySelector('header');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Header styling on scroll
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Dynamic active links matching view viewport
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });


  // --- 7. Multi-topic Word Typing Animation (Hero Section) ---
  const typedSpan = document.getElementById('typedText');
  if (typedSpan) {
    const phrases = ["Business Solutions", "AI Systems", "Startup MVPs", "Custom Software", "Cloud Apps", "IoT Architecture"];
    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typingSpeed = 90;

    function typeEffect() {
      const currentPhrase = phrases[phraseIdx];

      if (isDeleting) {
        typedSpan.textContent = currentPhrase.substring(0, charIdx - 1);
        charIdx--;
        typingSpeed = 50; // Deletes faster
      } else {
        typedSpan.textContent = currentPhrase.substring(0, charIdx + 1);
        charIdx++;
        typingSpeed = 100; // Normal typing speed
      }

      if (!isDeleting && charIdx === currentPhrase.length) {
        typingSpeed = 2200; // Pause at the end of word
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        typingSpeed = 500; // Small delay before next phrase starts
      }

      setTimeout(typeEffect, typingSpeed);
    }
    setTimeout(typeEffect, 1000);
  }


  // --- 8. Glassmorphic Timeline Slide & Scroll Reveals ---
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target); // Reveal only once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));


  // --- 9. Stats Counter Animation ---
  const statNumbers = document.querySelectorAll('.stat-num');
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const finalVal = parseInt(target.getAttribute('data-target'), 10);
        let currentVal = 0;
        const duration = 1500; // ms
        const stepTime = Math.max(Math.floor(duration / finalVal), 15);
        const suffix = target.textContent.includes('+') ? '+' : (target.textContent.includes('%') ? '%' : '');

        const counter = setInterval(() => {
          currentVal += Math.ceil(finalVal / 60);
          if (currentVal >= finalVal) {
            currentVal = finalVal;
            clearInterval(counter);
          }
          
          if (suffix === '%') {
            target.textContent = `${currentVal}%`;
          } else if (suffix === '+') {
            target.textContent = `${currentVal}+`;
          } else if (target.getAttribute('data-prefix')) {
            target.textContent = `${target.getAttribute('data-prefix')}${currentVal}`;
          } else {
            target.textContent = currentVal;
          }
        }, stepTime);

        statObserver.unobserve(target);
      }
    });
  }, { threshold: 0.4 });

  statNumbers.forEach(num => statObserver.observe(num));


  // --- 10. Technology Stack Category Tabs ---
  const techTabs = document.querySelectorAll('.tech-tab-btn');
  const techGridItems = document.querySelectorAll('.tech-item');

  techTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      techTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filterCategory = tab.getAttribute('data-tech-cat');

      techGridItems.forEach(item => {
        const itemCategory = item.getAttribute('data-cat');
        if (filterCategory === 'all' || itemCategory === filterCategory) {
          item.style.display = 'flex';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          }, 30);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'translateY(15px)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });


  // --- 11. Featured Project Filtering System ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 30);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.92)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });


  // --- 12. Corporate Client Testimonials Carousel ---
  const track = document.querySelector('.testimonial-track');
  const slides = Array.from(document.querySelectorAll('.testimonial-slide'));
  const dotsContainer = document.querySelector('.testimonial-dots');
  let currentSlideIndex = 0;
  let autoplayTimer;

  if (track && slides.length > 0 && dotsContainer) {
    // Create dots navigation based on number of slides
    slides.forEach((_, index) => {
      const dot = document.createElement('div');
      dot.classList.add('testimonial-dot');
      if (index === 0) dot.classList.add('active');
      dot.addEventListener('click', () => {
        goToSlide(index);
        resetAutoplay();
      });
      dotsContainer.appendChild(dot);
    });

    const dots = Array.from(document.querySelectorAll('.testimonial-dot'));

    function goToSlide(index) {
      track.style.transform = `translateX(-${index * 100}%)`;
      dots[currentSlideIndex].classList.remove('active');
      dots[index].classList.add('active');
      currentSlideIndex = index;
    }

    function startAutoplay() {
      autoplayTimer = setInterval(() => {
        let nextIndex = (currentSlideIndex + 1) % slides.length;
        goToSlide(nextIndex);
      }, 6500);
    }

    function resetAutoplay() {
      clearInterval(autoplayTimer);
      startAutoplay();
    }

    startAutoplay();
  }


  // --- 13. Dynamic Accordion Mechanics (FAQs) ---
  const faqTriggers = document.querySelectorAll('.faq-trigger');

  faqTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const parent = trigger.parentElement;
      const panel = trigger.nextElementSibling;
      const isActive = parent.classList.contains('active');

      // Close other accordions first
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        item.querySelector('.faq-panel').style.maxHeight = '0px';
      });

      if (!isActive) {
        parent.classList.add('active');
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });


  // --- 14. Contact Quote Budget/Deadline Sliders ---
  const budgetSlider = document.getElementById('budgetSlider');
  const budgetBadge = document.getElementById('budgetValue');
  const deadlineSlider = document.getElementById('deadlineSlider');
  const deadlineBadge = document.getElementById('deadlineValue');

  if (budgetSlider && budgetBadge) {
    budgetSlider.addEventListener('input', (e) => {
      const val = parseInt(e.target.value, 10);
      if (val === 100) {
        budgetBadge.textContent = '$100k+';
      } else {
        budgetBadge.textContent = `$${val}k`;
      }
    });
  }

  if (deadlineSlider && deadlineBadge) {
    deadlineSlider.addEventListener('input', (e) => {
      const val = parseInt(e.target.value, 10);
      if (val === 12) {
        deadlineBadge.textContent = '12+ Months';
      } else if (val === 1) {
        deadlineBadge.textContent = '1 Month';
      } else {
        deadlineBadge.textContent = `${val} Months`;
      }
    });
  }


  // --- 15. Drag-and-Drop File Uploader Mechanics ---
  const fileDropArea = document.getElementById('fileDropArea');
  const fileInput = document.getElementById('fileUploadInput');
  const fileStatusText = document.getElementById('fileStatusText');

  if (fileDropArea && fileInput && fileStatusText) {
    fileDropArea.addEventListener('click', () => {
      fileInput.click();
    });

    fileDropArea.addEventListener('dragover', (e) => {
      e.preventDefault();
      fileDropArea.style.borderColor = 'var(--accent-blue)';
      fileDropArea.style.background = 'rgba(59, 130, 246, 0.08)';
    });

    fileDropArea.addEventListener('dragleave', () => {
      fileDropArea.style.borderColor = 'rgba(255, 255, 255, 0.15)';
      fileDropArea.style.background = 'rgba(3, 7, 18, 0.2)';
    });

    fileDropArea.addEventListener('drop', (e) => {
      e.preventDefault();
      fileDropArea.style.borderColor = 'var(--accent-cyan)';
      fileDropArea.style.background = 'rgba(6, 182, 212, 0.05)';
      
      const files = e.dataTransfer.files;
      if (files.length > 0) {
        fileInput.files = files;
        updateFileStatus(files[0].name);
      }
    });

    fileInput.addEventListener('change', (e) => {
      if (e.target.files.length > 0) {
        updateFileStatus(e.target.files[0].name);
      }
    });

    function updateFileStatus(name) {
      fileStatusText.innerHTML = `Selected file: <strong class="text-white" style="color:#ffffff;">${name}</strong>`;
      fileDropArea.style.borderColor = 'var(--accent-cyan)';
    }
  }


  // --- 16. Button Ripple & Submit Interactions ---
  const buttons = document.querySelectorAll('.btn');

  buttons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  const quoteForm = document.getElementById('quoteForm');
  const formStatus = document.getElementById('formStatus');

  if (quoteForm && formStatus) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = quoteForm.querySelector('button[type="submit"]');
      const prevHtml = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Submitting Project Inquiry <span style="display:inline-block;animation:spinClockwise 1s linear infinite;margin-left:8px;">↻</span>';

      // Mocking high-performance API transport delay
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = prevHtml;
        formStatus.classList.add('success');
        formStatus.style.display = 'block';
        formStatus.textContent = 'Project inquiry received! Our development team will analyze your requirements and contact you within 24 hours.';
        quoteForm.reset();
        
        if (budgetBadge) budgetBadge.textContent = '$25k';
        if (deadlineBadge) deadlineBadge.textContent = '3 Months';
        if (fileStatusText) fileStatusText.innerHTML = 'Drag & drop supporting blueprints or click to <span style="color: var(--accent-cyan);">browse files</span>';
        if (fileDropArea) fileDropArea.style.borderColor = 'rgba(255, 255, 255, 0.15)';

        setTimeout(() => {
          formStatus.style.display = 'none';
        }, 12000);
      }, 1800);
    });
  }

  // --- 16.5 WhatsApp Trust Card Event Listener ---
  const whatsappTrustCard = document.getElementById('whatsappTrustCard');
  if (whatsappTrustCard) {
    whatsappTrustCard.addEventListener('click', () => {
      window.open('https://wa.me/918778513397?text=Hello%20INNOVX_SPL%2C%20I%20would%20like%20to%20discuss%20a%20project.', '_blank');
    });
  }


  // --- 17. Mobile Menu Hamburg Navigation Toggle ---
  const menuToggle = document.getElementById('menuToggle');
  const navLinksList = document.getElementById('navLinks');

  if (menuToggle && navLinksList) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navLinksList.classList.toggle('active');
    });

    // Close on navigation click
    const menuLinks = navLinksList.querySelectorAll('.nav-link');
    menuLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinksList.classList.remove('active');
      });
    });
  }

  // --- 18. Dynamic Brand Asset Loader ---
  function applyBrandCustomizations() {
    const brandLogo = localStorage.getItem('brand_logo');
    const brandBanner = localStorage.getItem('brand_banner');
    const brandPoster = localStorage.getItem('brand_poster');

    // 1. Logo replacement
    if (brandLogo) {
      // Nav logo replacement
      const navLogoGroup = document.querySelector('.nav-logo-group');
      if (navLogoGroup) {
        const navLogoSvg = navLogoGroup.querySelector('.nav-logo-svg');
        const existingNavImg = navLogoGroup.querySelector('.nav-logo-img');
        if (navLogoSvg) {
          navLogoSvg.style.display = 'none';
        }
        if (!existingNavImg) {
          const navImg = document.createElement('img');
          navImg.src = brandLogo;
          navImg.className = 'custom-logo-img nav-logo-img';
          navImg.alt = 'INNOVX_SPL Logo';
          navImg.style.width = '32px';
          navImg.style.height = '32px';
          navImg.style.marginRight = '8px';
          navImg.referrerPolicy = 'no-referrer';
          navLogoGroup.insertBefore(navImg, navLogoGroup.firstChild);
        } else {
          existingNavImg.src = brandLogo;
          existingNavImg.style.display = 'block';
        }
      }

      // Preloader logo replacement
      const preloader = document.getElementById('preloader');
      if (preloader) {
        const preloaderLogoSvg = preloader.querySelector('.preloader-logo');
        const existingPreloaderImg = preloader.querySelector('.preloader-logo-img');
        if (preloaderLogoSvg) {
          preloaderLogoSvg.style.display = 'none';
        }
        if (!existingPreloaderImg) {
          const preloaderImg = document.createElement('img');
          preloaderImg.src = brandLogo;
          preloaderImg.className = 'custom-logo-img preloader-logo-img';
          preloaderImg.alt = 'INNOVX_SPL Logo';
          preloaderImg.style.width = '110px';
          preloaderImg.style.height = '110px';
          preloaderImg.style.marginBottom = '24px';
          preloaderImg.referrerPolicy = 'no-referrer';
          preloader.insertBefore(preloaderImg, preloader.querySelector('.preloader-bar-bg'));
        } else {
          existingPreloaderImg.src = brandLogo;
          existingPreloaderImg.style.display = 'block';
        }
      }

      // Hero central logo replacement
      const heroVisual = document.querySelector('.hero-visual-container');
      if (heroVisual) {
        const heroLogoSvg = heroVisual.querySelector('.hero-central-logo');
        const existingHeroImg = heroVisual.querySelector('.hero-central-logo-img');
        if (heroLogoSvg) {
          heroLogoSvg.style.display = 'none';
        }
        if (!existingHeroImg) {
          const heroImg = document.createElement('img');
          heroImg.src = brandLogo;
          heroImg.className = 'custom-logo-img hero-central-logo-img';
          heroImg.alt = 'INNOVX_SPL Logo';
          heroImg.style.width = '200px';
          heroImg.style.height = '200px';
          heroImg.style.position = 'relative';
          heroImg.style.zIndex = '5';
          heroImg.referrerPolicy = 'no-referrer';
          heroVisual.appendChild(heroImg);
        } else {
          existingHeroImg.src = brandLogo;
          existingHeroImg.style.display = 'block';
        }
      }
    }

    // 2. Banner replacement
    if (brandBanner) {
      const heroSection = document.querySelector('.hero');
      if (heroSection) {
        heroSection.style.backgroundImage = `linear-gradient(to right, rgba(2, 6, 23, 0.94) 30%, rgba(2, 6, 23, 0.45) 100%), url(${brandBanner})`;
        heroSection.style.backgroundSize = 'cover';
        heroSection.style.backgroundPosition = 'center';
      }
    }

    // 3. Poster replacement
    if (brandPoster) {
      const aboutGlassInner = document.querySelector('.about-glass-inner');
      if (aboutGlassInner) {
        aboutGlassInner.style.backgroundImage = `linear-gradient(to bottom, rgba(2, 6, 23, 0.1) 0%, rgba(2, 6, 23, 0.8) 100%), url(${brandPoster})`;
        aboutGlassInner.style.backgroundSize = 'cover';
        aboutGlassInner.style.backgroundPosition = 'center';
        
        const aboutCanvas = document.getElementById('aboutCanvas');
        if (aboutCanvas) {
          aboutCanvas.style.display = 'none';
        }
      }
    }
  }

  // Apply customizations initially
  applyBrandCustomizations();

});
