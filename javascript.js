        // Logika untuk Login Sederhana
        function handleLogin(event) {
            event.preventDefault(); // Mencegah form reload page
            
            // Sembunyikan halaman login
            document.getElementById('login-page').classList.remove('active');
            
            // Tampilkan navbar
            document.getElementById('main-nav').style.display = 'flex';
            
            // Arahkan ke Beranda
            navigateTo('home-page');
            
            // Tampilkan pesan sukses dengan alert browser
            alert('Login berhasil! Selamat belajar.');
        }

        // Logika untuk Logout
        function logout() {
            // Sembunyikan navbar dan halaman aktif
            document.getElementById('main-nav').style.display = 'none';
            document.querySelectorAll('.page-section').forEach(page => {
                page.classList.remove('active');
            });

            // Reset form dan quiz (opsional)
            document.getElementById('username').value = '';
            document.getElementById('password').value = '';
            document.getElementById('quiz-result').style.display = 'none';
            document.getElementById('quiz-form').reset();

            // Kembali ke halaman login
            document.getElementById('login-page').classList.add('active');
        }

        // Logika Navigasi Menu (Single Page Application Approach)
        function navigateTo(pageId) {
            // 1. Sembunyikan semua halaman
            const pages = document.querySelectorAll('.page-section');
            pages.forEach(page => {
                page.classList.remove('active');
            });

            // 2. Tampilkan halaman yang dituju
            const targetPage = document.getElementById(pageId);
            if(targetPage) {
                targetPage.classList.add('active');
            }

            // 3. Ubah warna menu navbar yang sedang aktif
            const navLinks = document.querySelectorAll('nav ul li a');
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            const activeNavLink = document.getElementById('nav-' + pageId);
            if(activeNavLink) {
                activeNavLink.classList.add('active');
            }
            
            // Scroll ke paling atas saat pindah halaman
            window.scrollTo(0, 0);
        }

        // Logika Evaluasi Quiz
        function submitQuiz() {
            let score = 0;
            const totalQuestions = 10;
            
            // Mengambil jawaban user
            const q1 = document.querySelector('input[name="q1"]:checked');
            const q2 = document.querySelector('input[name="q2"]:checked');
            const q3 = document.querySelector('input[name="q3"]:checked');
            const q4 = document.querySelector('input[name="q4"]:checked');
            const q5 = document.querySelector('input[name="q5"]:checked');
            const q6 = document.querySelector('input[name="q6"]:checked');
            const q7 = document.querySelector('input[name="q7"]:checked');
            const q8 = document.querySelector('input[name="q8"]:checked');
            const q9 = document.querySelector('input[name="q9"]:checked');
            const q10 = document.querySelector('input[name="q10"]:checked');

            // Cek apakah semua dijawab
            if (!q1 || !q2 || !q3 || !q4 || !q5 || !q6 || !q7 || !q8 || !q9 || !q10) {
                alert("Harap jawab semua pertanyaan terlebih dahulu!");
                return;
            }

            if (q1.value === 'b') score++;
            if (q2.value === 'a') score++;
            if (q3.value === 'b') score++;
            if (q4.value === 'c') score++;
            if (q5.value === 'a') score++;
            if (q6.value === 'c') score++;
            if (q7.value === 'b') score++;
            if (q8.value === 'b') score++;
            if (q9.value === 'd') score++;
            if (q10.value === 'b') score++;
            // Menghitung Nilai (0 - 100)
            const finalScore = Math.round((score / totalQuestions) * 100);
            const resultDiv = document.getElementById('quiz-result');
            
            // Menampilkan Hasil
            resultDiv.style.display = 'block';
            if (finalScore === 100) {
                resultDiv.style.backgroundColor = '#d1fae5'; // Hijau terang
                resultDiv.style.color = '#065f46';
                resultDiv.innerHTML = `Luar Biasa! Nilai Anda: ${finalScore}/100. Anda memahami materi dengan sangat baik.`;
            } else if (finalScore >= 66) {
                resultDiv.style.backgroundColor = '#fef3c7'; // Kuning terang
                resultDiv.style.color = '#92400e';
                resultDiv.innerHTML = `Bagus! Nilai Anda: ${finalScore}/100. Coba pelajari lagi bagian yang salah ya.`;
            } else {
                resultDiv.style.backgroundColor = '#fee2e2'; // Merah terang
                resultDiv.style.color = '#991b1b';
                resultDiv.innerHTML = `Terus Belajar! Nilai Anda: ${finalScore}/100. Silakan baca ulang halaman Materi.`;
            }
        }
