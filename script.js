document.addEventListener('DOMContentLoaded', () => {
  // Sign Up
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;

      try {
        const res = await fetch('http://localhost:5000/api/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password })
        });

        const data = await res.json();
        document.getElementById('signupResponse').innerText = data.message;
        if (res.ok) {
          window.location.href = 'login.html';
        }
      } catch (err) {
        document.getElementById('signupResponse').innerText = 'Error signing up';
      }
    });
  }

  // Login
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value;
      const password = document.getElementById('loginPassword').value;

      try {
        const res = await fetch('http://localhost:5000/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });

        const data = await res.json();
        document.getElementById('loginResponse').innerText = data.message;
        if (res.ok) {
          window.location.href = 'video.html';
        }
      } catch (err) {
        document.getElementById('loginResponse').innerText = 'Login failed';
      }
    });
  }

  // 🔁 Reset Password
  const resetForm = document.getElementById('resetForm');
  if (resetForm) {
    resetForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('resetEmail').value;
      const newPassword = document.getElementById('newPassword').value;

      try {
        const res = await fetch('http://localhost:5000/api/reset-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, newPassword })
        });

        const data = await res.json();
        document.getElementById('resetResponse').innerText = data.message;
        if (res.ok) {
          // Redirect to login page after successful password reset
          setTimeout(() => {
            window.location.href = 'login.html';
          }, 1500);
        }
      } catch (err) {
        document.getElementById('resetResponse').innerText = 'Password reset failed';
      }
    });
  }
});
