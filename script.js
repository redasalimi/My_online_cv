function sendEmail() {
  var name    = document.getElementById("cf-name").value.trim();
  var email   = document.getElementById("cf-email").value.trim();
  var subject = document.getElementById("cf-subject").value.trim();
  var phone   = document.getElementById("cf-phone").value.trim();
  var message = document.getElementById("cf-message").value.trim();
  var status  = document.getElementById("cf-status");
  var btn     = document.getElementById("cf-submit");

  if (!name || !email || !message) {
    status.className = "form-status error";
    status.textContent = "Please fill in your name, email, and message.";
    return;
  }
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    status.className = "form-status error";
    status.textContent = "Please enter a valid email address.";
    return;
  }
  btn.disabled = true;
  btn.textContent = "Opening email client...";

  var body = "Hi Reda,\n\nMy name is " + name + (phone ? " (Phone: " + phone + ")" : "") + ".\n\n" + message + "\n\nBest regards,\n" + name + "\n" + email;
  var mailtoLink = "mailto:salimir38@gmail.com?subject=" + encodeURIComponent(subject || "Contact from CV") + "&body=" + encodeURIComponent(body);
  window.location.href = mailtoLink;

  setTimeout(function() {
    status.className = "form-status success";
    status.textContent = "Your email client has been opened with the message pre-filled. Please send it from there!";
    btn.disabled = false;
    btn.textContent = "Send Message";
  }, 1500);
}