// ===== MODAL FUNCTIONS =====
function openModal() {
  document.getElementById('enquiryModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('enquiryModal').classList.remove('active');
  document.body.style.overflow = 'auto';
}

// ===== FORM SUBMIT WITH WEB3FORMS (AJAX) =====
function handleFormSubmit(e) {
  e.preventDefault();
  
  const form = document.getElementById('enquiryForm');
  const submitBtn = form.querySelector('.btn-submit');
  const originalText = submitBtn.textContent;
  
  // Show loading state
  submitBtn.textContent = 'Submitting...';
  submitBtn.disabled = true;
  
  // Collect form data
  const formData = new FormData(form);
  
  // Send to Web3Forms via AJAX
  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    body: formData
  })
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      // Success - close modal, reset form, show notification
      closeModal();
      form.reset();
      showNotification('✅ Thank you! Our team will contact you shortly.', 'success');
      
      // Scroll to top smoothly
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      showNotification('❌ ' + (data.message || 'Something went wrong. Please try again.'), 'error');
    }
  })
  .catch(error => {
    console.error('Error:', error);
    showNotification('❌ Network error. Please check your connection and try again.', 'error');
  })
  .finally(() => {
    // Reset button
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  });
  
  return false;
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'success') {
  // Remove existing notification if any
  const existing = document.querySelector('.custom-notification');
  if (existing) existing.remove();
  
  const notification = document.createElement('div');
  notification.className = `custom-notification ${type}`;
  notification.innerHTML = `
    <span>${message}</span>
    <button onclick="this.parentElement.remove()">×</button>
  `;
  
  document.body.appendChild(notification);
  
  // Auto remove after 5 seconds
  setTimeout(() => {
    if (notification.parentElement) {
      notification.style.opacity = '0';
      notification.style.transform = 'translateX(50px)';
      notification.style.transition = 'all 0.3s ease';
      setTimeout(() => {
        if (notification.parentElement) {
          notification.remove();
        }
      }, 300);
    }
  }, 5000);
}

// ===== CLOSE MODAL ON OVERLAY CLICK =====
document.getElementById('enquiryModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

// ===== BENTO GAP ANIMATION =====
const bento = document.getElementById('bentoGrid');

function triggerBento() {
  if (bento && !bento.classList.contains('active')) {
    bento.classList.add('active');
  }
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && entry.target === bento) {
      triggerBento();
    }
  });
}, { threshold: 0.2 });

if (bento) {
  observer.observe(bento);
}

// ===== FILTER BUTTONS =====
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');

    bento.style.transition = 'gap 0.3s ease';
    bento.style.gap = '12px';
    setTimeout(() => { bento.style.gap = '24px'; }, 200);
  });
});

// ===== TIMELINE CLICK =====
document.querySelectorAll('.timeline-step').forEach(step => {
  step.addEventListener('click', function() {
    document.querySelectorAll('.timeline-step').forEach(s => s.classList.remove('active'));
    this.classList.add('active');
  });
});

// ===== FOOTER PARALLAX =====
const ctaBlock = document.getElementById('ctaBlock');
const footer = document.getElementById('professionalFooter');
let footerRevealed = false;

function handleFooterReveal() {
  if (footerRevealed) return;
  const rect = footer.getBoundingClientRect();
  if (rect.top < window.innerHeight - 60) {
    footerRevealed = true;
    footer.style.transform = 'translateY(0)';
    ctaBlock.style.transform = 'translateY(-6px)';
    ctaBlock.style.transition = 'transform 0.8s cubic-bezier(0.22,1,0.36,1)';
  }
}

footer.style.transform = 'translateY(20px)';
footer.style.transition = 'transform 0.6s cubic-bezier(0.22,1,0.36,1)';

window.addEventListener('scroll', handleFooterReveal);
window.addEventListener('resize', handleFooterReveal);
setTimeout(handleFooterReveal, 300);

// ===== SMOOTH SCROLL FOR NAV =====
document.querySelectorAll('.nav-links a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== ROCKET LAUNCH FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function() {
  const launchStage = document.getElementById('launchStage');
  const rocket = document.getElementById('rocketChassis');
  const launchText = document.getElementById('launchText');
  const contactSection = document.getElementById('contactSection');
  let isLaunching = false;

  function launchRocket() {
    if (isLaunching) return;
    isLaunching = true;

    // Create smoke burst element
    const smoke = document.createElement('div');
    smoke.className = 'smoke-burst';
    launchStage.appendChild(smoke);
    
    // Create trail lines
    for (let i = 0; i < 5; i++) {
      const trail = document.createElement('div');
      trail.className = 'trail-line';
      trail.style.left = (30 + Math.random() * 40) + '%';
      trail.style.width = (1 + Math.random() * 2) + 'px';
      trail.style.animationDelay = (i * 0.05) + 's';
      launchStage.appendChild(trail);
    }

    // Step 1: Shivering effect
    rocket.classList.add('shivering');
    
    // Step 2: Flash effect on stage
    launchStage.classList.add('launch-flash');
    
    // Step 3: Activate smoke and trails
    setTimeout(() => {
      smoke.classList.add('active');
      document.querySelectorAll('.trail-line').forEach(t => t.classList.add('active'));
    }, 200);

    // Step 4: Launch rocket up after shivering
    setTimeout(() => {
      rocket.classList.remove('shivering');
      rocket.classList.add('launching');
      
      // Change text
      launchText.innerHTML = '🚀 <span class="val">Blast Off!</span>';
    }, 600);

    // Step 5: Scroll to contact section after rocket goes up
    setTimeout(() => {
      contactSection.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    }, 1200);

    // Step 6: Reset everything after animation completes
    setTimeout(() => {
      rocket.classList.remove('launching');
      launchStage.classList.remove('launch-flash');
      launchText.innerHTML = '🚀 <span class="val">Launch Your Career</span>';
      
      // Remove smoke and trails
      smoke.remove();
      document.querySelectorAll('.trail-line').forEach(t => t.remove());
      
      isLaunching = false;
    }, 2500);
  }

  // Click on the launch stage (the whole box)
  launchStage.addEventListener('click', launchRocket);

  // Click on the text itself
  launchText.addEventListener('click', function(e) {
    e.stopPropagation();
    launchRocket();
  });
});

// ===== SPACE ANIMATION (canvas) =====
(function initSpaceAnimation() {
  const canvas = document.getElementById('spaceCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const rocketAssembly = document.getElementById('rocketChassis');

  function resizeCanvas() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const thrusterParticles = [];
  const starfield = [];
  const nebulaClouds = [];
  const maxThrusters = 280;

  for (let i = 0; i < 55; i++) {
    starfield.push({
      x: Math.random() * 600,
      y: Math.random() * 550,
      length: Math.random() * 10 + 5,
      speed: Math.random() * 5 + 3,
      width: Math.random() * 1.2 + 0.4,
      twinkle: Math.random() * 0.07
    });
  }

  for (let n = 0; n < 3; n++) {
    nebulaClouds.push({
      x: Math.random() * 400 + 50,
      y: 350 - (Math.random() * 100),
      radius: Math.random() * 130 + 80,
      color: n === 0 ? 'rgba(56, 189, 248, 0.09)' : n === 1 ? 'rgba(245, 158, 11, 0.06)' : 'rgba(99, 102, 241, 0.05)',
      pulseSpeed: Math.random() * 0.003 + 0.002,
      angle: Math.random() * Math.PI
    });
  }

  class CosmicFlameParticle {
    constructor(baseX, baseY) {
      this.x = baseX + (Math.random() * 8 - 4);
      this.y = baseY;
      this.speedY = Math.random() * 5 + 5;
      this.speedX = Math.random() * 2 - 1;
      this.maxLife = Math.random() * 20 + 15;
      this.life = this.maxLife;
      this.startRadius = Math.random() * 5 + 6;
    }

    update() {
      this.y += this.speedY;
      this.x += this.speedX;
      this.life--;
    }

    draw() {
      const ratio = this.life / this.maxLife;
      const currentRadius = this.startRadius * ratio;
      if (ratio <= 0) return;

      let pGrad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, currentRadius);
      if (ratio > 0.6) {
        pGrad.addColorStop(0, '#ffffff');
        pGrad.addColorStop(0.2, '#f59e0b');
        pGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
      } else if (ratio > 0.25) {
        pGrad.addColorStop(0, 'rgba(245, 158, 11, 0.8)');
        pGrad.addColorStop(0.7, 'rgba(220, 38, 38, 0.4)');
        pGrad.addColorStop(1, 'rgba(220, 38, 38, 0)');
      } else {
        pGrad.addColorStop(0, `rgba(220, 38, 38, ${ratio * 1.8})`);
        pGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      }

      ctx.fillStyle = pGrad;
      ctx.beginPath();
      ctx.arc(this.x, this.y, currentRadius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawCosmicPipeline() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = 'source-over';

    for (let cloud of nebulaClouds) {
      cloud.angle += cloud.pulseSpeed;
      let dynamicRadius = cloud.radius + Math.sin(cloud.angle) * 8;
      let gradient = ctx.createRadialGradient(cloud.x, cloud.y, 0, cloud.x, cloud.y, dynamicRadius);
      gradient.addColorStop(0, cloud.color);
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(cloud.x, cloud.y, dynamicRadius, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let star of starfield) {
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.4 + Math.sin(Date.now() * star.twinkle) * 0.3})`;
      ctx.lineWidth = star.width;
      ctx.beginPath();
      ctx.moveTo(star.x, star.y);
      ctx.lineTo(star.x, star.y + star.length);
      ctx.stroke();

      star.y += star.speed;
      if (star.y > canvas.height) {
        star.y = -star.length;
        star.x = Math.random() * canvas.width;
      }
    }

    if (rocketAssembly) {
      const rect = rocketAssembly.getBoundingClientRect();
      const canvasRect = canvas.getBoundingClientRect();
      const emitterX = (rect.left - canvasRect.left) + (rect.width / 2);
      const emitterY = (rect.top - canvasRect.top) + 114;

      if (thrusterParticles.length < maxThrusters) {
        for (let j = 0; j < 4; j++) {
          thrusterParticles.push(new CosmicFlameParticle(emitterX, emitterY));
        }
      }
    }

    ctx.globalCompositeOperation = 'screen';

    for (let i = thrusterParticles.length - 1; i >= 0; i--) {
      thrusterParticles[i].update();
      if (thrusterParticles[i].life <= 0 || thrusterParticles[i].y > canvas.height) {
        thrusterParticles.splice(i, 1);
      } else {
        thrusterParticles[i].draw();
      }
    }

    requestAnimationFrame(drawCosmicPipeline);
  }

  requestAnimationFrame(drawCosmicPipeline);
})();