function validateForm() {
  var username = document.getElementById("username").value.trim();
  var password = document.getElementById("password").value;
  var confirmPassword = document.getElementById("confirmPassword").value;
  var email = document.getElementById("email").value.trim();
  var mobile = document.getElementById("mobile").value.trim();

  // 1. Username should not be empty
  if (username === "") {
    alert("Username should not be empty");
    return false;
  }

  // 2. Password must be at least 6 characters long
  if (password.length < 6) {
    alert("Password must be at least 6 characters long");
    return false;
  }

  // 3. Password and Confirm Password must be the same
  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return false;
  }

  // 4. Email must be in a valid format
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address");
    return false;
  }

  // 5. Mobile number must contain exactly 10 digits
  var mobilePattern = /^[0-9]{10}$/;
  if (!mobilePattern.test(mobile)) {
    alert("Mobile number must contain exactly 10 digits");
    return false;
  }

  alert("Form submitted successfully!");
  return true;
}
