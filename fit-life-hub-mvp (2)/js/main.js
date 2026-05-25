/**
 * FitLife Hub - Main JavaScript
 * Handles navigation, workout filters, pricing toggle, contact form, and dashboard stats
 */

document.addEventListener('DOMContentLoaded', function() {
  // ========================================
  // Mobile Navigation Toggle
  // ========================================
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', function() {
      navToggle.classList.toggle('active');
      nav.classList.toggle('active');
    });

    // Close nav when clicking on a link (mobile)
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        navToggle.classList.remove('active');
        nav.classList.remove('active');
      });
    });
  }

  // ========================================
  // Workout Filter Functionality
  // ========================================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const workoutCards = document.querySelectorAll('.workout-card');

  if (filterButtons.length > 0 && workoutCards.length > 0) {
    filterButtons.forEach(button => {
      button.addEventListener('click', function() {
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');

        const filter = this.dataset.filter;

        // Filter cards
        workoutCards.forEach(card => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  }

  // ========================================
  // Pricing Toggle (Monthly/Annual)
  // ========================================
  const billingToggle = document.getElementById('billing-toggle');
  const priceAmounts = document.querySelectorAll('.pricing-price .amount');
  const periodTexts = document.querySelectorAll('.period-text');

  if (billingToggle) {
    billingToggle.addEventListener('change', function() {
      const isAnnual = this.checked;

      priceAmounts.forEach(amount => {
        if (isAnnual) {
          amount.textContent = amount.dataset.annual;
        } else {
          amount.textContent = amount.dataset.monthly;
        }
      });

      periodTexts.forEach(text => {
        text.textContent = isAnnual ? 'month (billed annually)' : 'month';
      });
    });
  }

  // ========================================
  // Contact Form Validation & Modal
  // ========================================
  const contactForm = document.getElementById('contact-form');
  const successModal = document.getElementById('success-modal');
  const modalClose = document.getElementById('modal-close');
  const modalOk = document.getElementById('modal-ok');

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const message = document.getElementById('message');

      const nameError = document.getElementById('name-error');
      const emailError = document.getElementById('email-error');
      const messageError = document.getElementById('message-error');

      let isValid = true;

      // Reset errors
      nameError.textContent = '';
      emailError.textContent = '';
      messageError.textContent = '';

      // Validate name
      if (!name.value.trim()) {
        nameError.textContent = 'Please enter your name';
        isValid = false;
      }

      // Validate email
      if (!email.value.trim()) {
        emailError.textContent = 'Please enter your email';
        isValid = false;
      } else if (!email.value.includes('@')) {
        emailError.textContent = 'Please enter a valid email address';
        isValid = false;
      }

      // Validate message
      if (!message.value.trim()) {
        messageError.textContent = 'Please enter your message';
        isValid = false;
      }

      if (isValid) {
        // Show success modal
        successModal.classList.add('active');
        contactForm.reset();
      }
    });
  }

  // Modal close handlers
  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modalOk) {
    modalOk.addEventListener('click', closeModal);
  }

  if (successModal) {
    successModal.addEventListener('click', function(e) {
      if (e.target === successModal) {
        closeModal();
      }
    });
  }

  function closeModal() {
    if (successModal) {
      successModal.classList.remove('active');
    }
  }

  // ========================================
  // Dashboard Stats Display
  // ========================================
  const weightStat = document.getElementById('weight-stat');
  const waterStat = document.getElementById('water-stat');
  const dateStat = document.getElementById('date-stat');
  const noDataMessage = document.getElementById('no-data-message');

  if (weightStat && waterStat && dateStat) {
    loadDashboardStats();
  }

  function loadDashboardStats() {
    const progressData = localStorage.getItem('fitlife-progress');

    if (progressData) {
      try {
        const data = JSON.parse(progressData);
        
        // Get the most recent entry (last one in array)
        if (data.length > 0) {
          const latestEntry = data[data.length - 1];
          
          weightStat.textContent = latestEntry.weight;
          waterStat.textContent = latestEntry.water;
          dateStat.textContent = formatDate(latestEntry.date);
          
          if (noDataMessage) {
            noDataMessage.style.display = 'none';
          }
        }
      } catch (e) {
        console.error('Error loading progress data:', e);
      }
    }
  }

  function formatDate(dateString) {
    const options = { month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  }
});
