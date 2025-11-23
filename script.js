/* =====================================================
   SCRIPT.JS — Turning Data Into Visuals Portfolio
   ===================================================== */

// 🎯 Fungsi: Menampilkan tahun otomatis di footer
document.getElementById('year').textContent = new Date().getFullYear();

// 🎯 Fungsi: Tombol "Send Message"
const sendBtn = document.getElementById('sendBtn');
if (sendBtn) {
  sendBtn.addEventListener('click', function () {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      alert('⚠️ Please fill all fields before sending.');
      return;
    }

    // Simulasi kirim pesan (tanpa backend)
    alert(`✅ Thank you, ${name}! Your message has been sent (demo only).`);
    document.getElementById('contactForm').reset();
  });
}

// 🎯 Fungsi: Smooth scrolling ke tiap section
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 40,
        behavior: 'smooth'
      });
    }
  });
});
