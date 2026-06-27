/* ==========================================================================
   Antigravity Interactive Engine (main.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  initScrollAnimations();
  initActiveNavTracking();
  init3DTilt();
  initCertFilters();
  initContactForm();
});

/* ==========================================================================
   1. Theme Management (Light / Dark)
   ========================================================================== */
function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;

  // Check saved preference or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    body.classList.remove('light-theme');
    body.classList.add('dark-theme');
  } else {
    body.classList.remove('dark-theme');
    body.classList.add('light-theme');
  }

  themeToggle.addEventListener('click', () => {
    if (body.classList.contains('light-theme')) {
      body.classList.remove('light-theme');
      body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      body.classList.remove('dark-theme');
      body.classList.add('light-theme');
      localStorage.setItem('theme', 'light');
    }
  });
}

/* ==========================================================================
   2. Mobile Navigation Menu
   ========================================================================== */
function initMobileMenu() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  const toggleMenu = () => {
    navToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
  };

  const closeMenu = () => {
    navToggle.classList.remove('open');
    navMenu.classList.remove('open');
  };

  navToggle.addEventListener('click', toggleMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close menu on resize to desktop view
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      closeMenu();
    }
  });

  // Shrink header on scroll
  const header = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* ==========================================================================
   3. Scroll Animations (Fade-in & Skill Progress Bars)
   ========================================================================== */
function initScrollAnimations() {
  // 3a. Fade-in Observer
  const fadeElements = document.querySelectorAll('.fade-in');
  
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        fadeObserver.unobserve(entry.target); // Animates once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  fadeElements.forEach(el => fadeObserver.observe(el));

  // 3b. Skill Progress Bar Observer
  const progressBars = document.querySelectorAll('.progress-bar');
  const skillsSection = document.getElementById('skills');

  if (skillsSection && progressBars.length > 0) {
    const skillsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          progressBars.forEach(bar => {
            const widthVal = bar.getAttribute('data-progress');
            bar.style.width = widthVal;
          });
          skillsObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.2
    });

    skillsObserver.observe(skillsSection);
  }
}

/* ==========================================================================
   4. Active Navigation Tracking on Scroll
   ========================================================================== */
function initActiveNavTracking() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollPosition = window.scrollY + 120; // Offset for fixed header

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentId = section.getAttribute('id');
      }
    });

    // Fallback: If scrolled to the absolute bottom of page, highlight Contact
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 15) {
      currentId = 'contact';
    }

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   5. 3D Card Hover / Tilt Effect
   ========================================================================== */
function init3DTilt() {
  // Apply 3D Tilt to Bento Cards and Hero Profile Card
  const tiltCards = document.querySelectorAll('[data-tilt]');
  const profileCard = document.querySelector('.profile-card-3d');

  // Function to calculate tilt variables
  const handleMove = (e, card, innerSelector = null) => {
    // Disable transition properties during movement for 60fps tracking fluidness
    card.classList.add('tilting');

    const cardRect = card.getBoundingClientRect();
    const x = e.clientX - cardRect.left;
    const y = e.clientY - cardRect.top;
    
    const centerX = cardRect.width / 2;
    const centerY = cardRect.height / 2;
    
    // Max rotation in degrees
    const maxRotate = 8; 
    
    const rotateY = ((x - centerX) / centerX) * maxRotate;
    const rotateX = -((y - centerY) / centerY) * maxRotate;

    const targetEl = innerSelector ? card.querySelector(innerSelector) : card;

    // Apply transformation
    if (innerSelector) {
      targetEl.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      // Update custom properties for reflection/glow spotlight effect
      const pctX = (x / cardRect.width) * 100;
      const pctY = (y / cardRect.height) * 100;
      card.querySelector('.profile-card-glow').style.setProperty('--mouse-x', `${pctX}%`);
      card.querySelector('.profile-card-glow').style.setProperty('--mouse-y', `${pctY}%`);
    } else {
      targetEl.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    }
  };

  const handleReset = (card, innerSelector = null) => {
    // Re-enable smooth transition so it returns back to center elegantly
    card.classList.remove('tilting');

    const targetEl = innerSelector ? card.querySelector(innerSelector) : card;
    if (innerSelector) {
      targetEl.style.transform = 'rotateX(0deg) rotateY(0deg)';
    } else {
      targetEl.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    }
  };

  // Bento project cards tilt
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => handleMove(e, card));
    card.addEventListener('mouseleave', () => handleReset(card));
  });

  // Hero profile card tilt
  if (profileCard) {
    profileCard.addEventListener('mousemove', (e) => handleMove(e, profileCard, '.profile-card-inner'));
    profileCard.addEventListener('mouseleave', () => handleReset(profileCard, '.profile-card-inner'));
  }
}

/* ==========================================================================
   6. Certification Filtering
   ========================================================================== */
function initCertFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const certCards = document.querySelectorAll('.cert-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active button style
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      // Toggle card displays
      certCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filterVal === 'all' || category === filterVal) {
          card.classList.remove('hide');
          // Smooth fade back in
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.classList.add('hide');
        }
      });
    });
  });
}

/* ==========================================================================
   7. Contact Form Validation & Mock Submission
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nameInput = document.getElementById('formName');
  const emailInput = document.getElementById('formEmail');
  const subjectInput = document.getElementById('formSubject');
  const messageInput = document.getElementById('formMessage');

  const setError = (element, errorId, show) => {
    const parent = element.parentElement;
    if (show) {
      parent.classList.add('invalid');
    } else {
      parent.classList.remove('invalid');
    }
  };

  const validateEmail = (email) => {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
  };

  // Instant validation helpers on input / blur
  const setupInstantValidation = (input, errorId, validationFn = null) => {
    const validate = () => {
      let isInvalid = false;
      if (input.required && !input.value.trim()) {
        isInvalid = true;
      } else if (validationFn && !validationFn(input.value.trim())) {
        isInvalid = true;
      }
      setError(input, errorId, isInvalid);
      return !isInvalid;
    };

    input.addEventListener('blur', validate);
    input.addEventListener('input', () => {
      setError(input, errorId, false); // Clear error while typing
    });

    return validate;
  };

  const checkName = setupInstantValidation(nameInput, 'nameError');
  const checkEmail = setupInstantValidation(emailInput, 'emailError', validateEmail);
  const checkSubject = setupInstantValidation(subjectInput, 'subjectError');
  const checkMessage = setupInstantValidation(messageInput, 'messageError');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Check all fields
    const isNameValid = checkName();
    const isEmailValid = checkEmail();
    const isSubjectValid = checkSubject();
    const isMessageValid = checkMessage();

    if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
      // Simulate form sending
      const submitBtn = form.querySelector('.btn-submit');
      submitBtn.classList.add('loading');
      submitBtn.disabled = true;

      // Disable inputs during submission
      const inputs = form.querySelectorAll('.form-input');
      inputs.forEach(input => input.disabled = true);

      setTimeout(() => {
        // Success actions
        showToast();
        form.reset();
        
        // Restore button and input fields
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        inputs.forEach(input => input.disabled = false);

        // Reset floating label positions
        inputs.forEach(input => {
          const parent = input.parentElement;
          parent.classList.remove('invalid');
        });
      }, 1500);
    }
  });
}

/* Toast Display Notification */
function showToast() {
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}
