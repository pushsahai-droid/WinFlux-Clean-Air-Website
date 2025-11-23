/* script.js - ULTRA-MODERN REDESIGN */

function submitComplaint() {
    // Simulate form submission
    console.log("Form submitted!");
  
    // Display a more modern alert/modal instead of just a browser alert
    const formContainer = document.querySelector('.form-container');
    const thankYouMessage = document.createElement('div');
    thankYouMessage.className = 'thank-you-message';
    thankYouMessage.innerHTML = `
      <h3>🌟 Complaint Submitted Successfully!</h3>
      <p>Our PureVent support team will review your request and contact you within 24 hours.</p>
      <p style="margin-top: 15px;">Thank you for your patience.</p>
    `;
  
    // Basic styling for the thank you message - you can add more in CSS
    thankYouMessage.style.cssText = `
      background: rgba(100, 255, 218, 0.1);
      border: 1px solid var(--color-accent-teal);
      border-radius: 8px;
      padding: 30px;
      text-align: center;
      margin-top: 30px;
      animation: fadeIn 0.5s ease-out forwards;
      color: var(--color-text-light);
    `;
  
    // Hide the form and show the thank you message
    const form = formContainer.querySelector('form');
    form.style.display = 'none';
    formContainer.appendChild(thankYouMessage);
  
    // You can also add a 'go back' or 'submit another' button here
  }
  
  // Add a little extra animation for section headers on scroll
  document.addEventListener('DOMContentLoaded', () => {
      const observerOptions = {
          root: null,
          rootMargin: '0px',
          threshold: 0.1
      };
  
      const sectionObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach(entry => {
              if (entry.isIntersecting) {
                  entry.target.style.opacity = '1';
                  entry.target.style.transform = 'translateY(0)';
                  observer.unobserve(entry.target);
              }
          });
      }, observerOptions);
  
      document.querySelectorAll('.container h2').forEach(h2 => {
          h2.style.opacity = '0';
          h2.style.transform = 'translateY(20px)';
          h2.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
          sectionObserver.observe(h2);
      });
  
      document.querySelectorAll('.card').forEach(card => {
          sectionObserver.observe(card); // Cards already have an animation, this ensures they trigger on scroll
      });
  
      // Smooth scroll for nav links
      document.querySelectorAll('.nav-links a').forEach(anchor => {
          anchor.addEventListener('click', function (e) {
              e.preventDefault();
              const targetId = this.getAttribute('href').substring(1);
              if (targetId) { // Check if it's an internal link
                  const targetElement = document.getElementById(targetId);
                  if (targetElement) {
                      window.scrollTo({
                          top: targetElement.offsetTop - document.querySelector('header').offsetHeight, // Adjust for fixed header
                          behavior: 'smooth'
                      });
                  }
              } else { // If it's a link to another page
                  window.location.href = this.getAttribute('href');
              }
          });
      });
  });