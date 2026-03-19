document.addEventListener('DOMContentLoaded', function () {
 
  // ── Fade-up animation on scroll ──
  var cards = document.querySelectorAll('.fade-up');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = 'running';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    cards.forEach(function (card) {
      card.style.animationPlayState = 'paused';
      observer.observe(card);
    });
  }
 
});
 
function sendEmail() {
  var name    = document.getElementById('cf-name').value.trim();
  var email   = document.getElementById('cf-email').value.trim();
  var subject = document.getElementById('cf-subject').value.trim();
  var phone   = document.getElementById('cf-phone').value.trim();
  var message = document.getElementById('cf-message').value.trim();
  var status  = document.getElementById('cf-status');
  var btn     = document.getElementById('cf-submit');
 
  status.className = 'form-status';
  status.textContent = '';
 
  if (!name || !email || !message) {
    status.className = 'form-status err';
    status.textContent = 'Please fill in your name, email and message.';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    status.className = 'form-status err';
    status.textContent = 'Please enter a valid email address.';
    return;
  }
 
  btn.disabled = true;
  btn.textContent = 'Opening email client…';
 
  var body = 'Hi Reda,\n\nMy name is ' + name +
             (phone ? ' (Phone: ' + phone + ')' : '') +
             '.\n\n' + message +
             '\n\nBest regards,\n' + name + '\n' + email;
 
  window.location.href = 'mailto:salimir38@gmail.com' +
    '?subject=' + encodeURIComponent(subject || 'Contact from CV') +
    '&body='    + encodeURIComponent(body);
 
  setTimeout(function () {
    status.className = 'form-status ok';
    status.textContent = 'Your email client has been opened with the message pre-filled — please send it from there!';
    btn.disabled = false;
    btn.innerHTML = '<i class="bi bi-send me-2"></i>Send Message';
  }, 1500);
}