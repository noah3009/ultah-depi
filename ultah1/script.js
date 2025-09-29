document.addEventListener('DOMContentLoaded', () => {
    // -----------------------------------------------------------
    // 1. Musik Latar
    // -----------------------------------------------------------
    const music = document.getElementById('background-music');
    const musicOverlay = document.getElementById('music-overlay');
    const playMusicBtn = document.getElementById('play-music-btn');

    const isMobile = /Mobi|Android/i.test(navigator.userAgent);

    if (isMobile) {
        musicOverlay.classList.remove('hidden');
        playMusicBtn.addEventListener('click', () => {
            music.play();
            musicOverlay.classList.add('hidden');
        });
    } else {
        musicOverlay.style.display = 'none';
        music.play().catch(e => console.log('Autoplay blocked. User interaction needed.'));
    }

    // -----------------------------------------------------------
    // 2. Slideshow Foto
    // -----------------------------------------------------------
    const slideshowInner = document.getElementById('slideshow-inner');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    const dotIndicators = document.getElementById('dot-indicators');
    const slideshowCaption = document.getElementById('slideshow-caption');
    
    // Sesuaikan array ini dengan nama file foto dan caption Anda
    const photos = [
        { src: 'ft1.jpg', alt: 'Foto kenangan satu', caption: 'Jadi malu di ajakin fotbar.' },
        { src: 'ft2.jpg', alt: 'Foto kenangan dua', caption: 'Day 1 sampe bali sung ketemu imy.' },
        { src: 'ft6.jpg', alt: 'Foto kenangan tiga', caption: 'cie cie couple an.' },
        { src: 'ft8.jpg', alt: 'Foto kenangan empat', caption: 'dengan baju dan celana kesukaan kamu.' },
        { src: 'ft7.jpg', alt: 'Foto kenangan lima', caption: 'Jangan lupa berdoa.' }
    ];

    let currentSlide = 0;

    function createSlides() {
        slideshowInner.innerHTML = '';
        dotIndicators.innerHTML = '';
        photos.forEach((photo, index) => {
            const slideDiv = document.createElement('div');
            slideDiv.className = 'slide';
            const img = document.createElement('img');
            img.src = photo.src;
            img.alt = photo.alt;
            img.loading = 'lazy';
            slideDiv.appendChild(img);
            slideshowInner.appendChild(slideDiv);

            const dot = document.createElement('span');
            dot.className = 'dot';
            dot.setAttribute('aria-label', `Lihat foto ${index + 1}`);
            dot.addEventListener('click', () => showSlide(index));
            dotIndicators.appendChild(dot);
        });
    }

    function showSlide(n) {
        const slides = document.querySelectorAll('.slide');
        const dots = document.querySelectorAll('.dot');
        if (n >= slides.length) { currentSlide = 0; }
        if (n < 0) { currentSlide = slides.length - 1; }
        
        slideshowInner.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        dots.forEach(dot => dot.classList.remove('active'));
        dots[currentSlide].classList.add('active');
        
        slideshowCaption.textContent = photos[currentSlide].caption;
    }

    function nextSlide() {
        currentSlide++;
        showSlide(currentSlide);
    }
    
    function prevSlide() {
        currentSlide--;
        showSlide(currentSlide);
    }
    
    let slideshowInterval = setInterval(nextSlide, 5000);

    nextBtn.addEventListener('click', () => {
        clearInterval(slideshowInterval);
        nextSlide();
        slideshowInterval = setInterval(nextSlide, 5000);
    });

    prevBtn.addEventListener('click', () => {
        clearInterval(slideshowInterval);
        prevSlide();
        slideshowInterval = setInterval(nextSlide, 5000);
    });

    createSlides();
    showSlide(currentSlide);

    // -----------------------------------------------------------
    // 3. Animasi Confetti
    // -----------------------------------------------------------
    const confettiBtn = document.getElementById('celebrate-btn');
    const confettiCanvas = document.getElementById('confetti-canvas');
    const ctx = confettiCanvas.getContext('2d');
    let confetti = [];
    let isCelebrating = false;

    // Fungsi untuk membuat potongan confetti
    function createConfettiPiece() {
        return {
            x: Math.random() * confettiCanvas.width,
            y: Math.random() * -confettiCanvas.height,
            size: Math.random() * 8 + 4,
            rotation: Math.random() * 360,
            speed: Math.random() * 5 + 3,
            rotationSpeed: Math.random() * 0.2 - 0.1,
            color: `hsl(${Math.random() * 360}, 100%, 75%)`
        };
    }

    // Fungsi untuk menggambar dan memperbarui confetti
    function drawConfetti() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        confetti.forEach(c => {
            c.y += c.speed;
            c.rotation += c.rotationSpeed;

            ctx.save();
            ctx.translate(c.x, c.y);
            ctx.rotate(c.rotation * Math.PI / 180);
            ctx.fillStyle = c.color;
            ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size);
            ctx.restore();
        });

        confetti = confetti.filter(c => c.y < confettiCanvas.height + 20);

        if (isCelebrating) {
            requestAnimationFrame(drawConfetti);
        }
    }

    confettiBtn.addEventListener('click', () => {
        startConfettiAnimation();
    });

    // Fungsi untuk memulai animasi confetti
    function startConfettiAnimation() {
        if (isCelebrating) return;
        
        isCelebrating = true;
        // Penting: Set ulang ukuran kanvas untuk menutupi seluruh layar
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
        
        for (let i = 0; i < 100; i++) {
            confetti.push(createConfettiPiece());
        }

        drawConfetti();

        // Hentikan animasi setelah 8 detik
        setTimeout(() => {
            isCelebrating = false;
        }, 8000);
    }

    // -----------------------------------------------------------
    // 4. Kejutan Modal (Implementasi Foto & Download)
    // -----------------------------------------------------------
    const surpriseBtn = document.getElementById('surprise-btn');
    const surpriseModal = document.getElementById('surprise-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const floatingElementsContainer = document.getElementById('floating-elements');
    const mainContainer = document.querySelector('.container');
    
    // Elemen modal untuk gambar dan teks
    // Catatan: Pastikan elemen-elemen ini ada di index.html Anda
    const surpriseTitle = document.getElementById('surprise-title');
    const surpriseImageWrapper = document.getElementById('surprise-image-wrapper');
    const surpriseText = document.getElementById('surprise-text');
    const downloadPhotoBtn = document.getElementById('download-photo-btn');
    
    // --- KONFIGURASI GAMBAR KEJUTAN KHUSUS ---
    const surprisePhoto = {
        src: 'surprise.jpg', // <--- GANTI DENGAN NAMA FILE GAMBAR KEJUTAN ANDA
        alt: 'Foto Spesial Ulang Tahun',
        title: 'Kejutan: Sebuah Kenangan Indah!',
        message: 'Ini adalah foto favoritku karena kamu terlihat sangat bahagia di sini. Selalu tersenyum, ya! Happy Birthday, Sayang! ❤️'
    };
    // -----------------------------------------
    
    function createFloatingItem(type) {
        const item = document.createElement('div');
        item.className = `floating-item ${type}`;
        item.style.fontSize = `${Math.random() * 20 + 15}px`;
        item.style.left = `${Math.random() * 100}%`;
        item.style.animationDuration = `${Math.random() * 5 + 8}s`;
        item.style.animationDelay = `${Math.random() * 2}s`;
        item.textContent = type === 'heart' ? '❤️' : '🌸';
        floatingElementsContainer.appendChild(item);
    }
    
    surpriseBtn.addEventListener('click', () => {
        // 1. Muat Konten Foto dan Teks
        if(surpriseTitle) surpriseTitle.textContent = surprisePhoto.title;
        if(surpriseText) surpriseText.textContent = surprisePhoto.message;

        if(surpriseImageWrapper) {
            surpriseImageWrapper.innerHTML = ''; 
            const img = document.createElement('img');
            img.src = surprisePhoto.src;
            img.alt = surprisePhoto.alt;
            surpriseImageWrapper.appendChild(img);
        }

        // 2. Tampilkan Modal dan Efek
        surpriseModal.classList.add('active');
        mainContainer.classList.add('modal-active');
        document.body.style.overflow = 'hidden';
        
        for (let i = 0; i < 20; i++) {
            createFloatingItem(Math.random() > 0.5 ? 'heart' : 'flower');
        }
    });

    closeModalBtn.addEventListener('click', () => {
        surpriseModal.classList.remove('active');
        mainContainer.classList.remove('modal-active');
        document.body.style.overflow = 'auto';
        
        floatingElementsContainer.innerHTML = '';
    });
    
    const copyLinkBtn = document.getElementById('copy-link-btn');
    const copyStatus = document.getElementById('copy-status');

    copyLinkBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(window.location.href)
            .then(() => {
                copyStatus.textContent = 'Tautan disalin!';
                copyStatus.style.display = 'block';
                setTimeout(() => { copyStatus.style.display = 'none'; }, 3000);
            });
    });

    // LOGIKA DOWNLOAD FOTO DIIMPLEMENTASIKAN DI SINI
    if (downloadPhotoBtn) {
        downloadPhotoBtn.addEventListener('click', () => {
            const imageUrl = surprisePhoto.src;
            const link = document.createElement('a');
            
            link.href = imageUrl;
            // Atribut 'download' memaksa browser untuk mengunduh, bukan membuka file
            link.download = `kejutan-ulang-tahun-${imageUrl.split('/').pop()}`; 
            
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });
    }

    // -----------------------------------------------------------
    // 5. Love Journey Video
    // -----------------------------------------------------------
    const video = document.getElementById('journey-video');
    const playVideoBtn = document.getElementById('play-video-btn');

    playVideoBtn.addEventListener('click', () => {
        if (video.paused) {
            video.play();
            playVideoBtn.style.display = 'none';
        }
    });

    video.addEventListener('ended', () => {
        playVideoBtn.style.display = 'block';
    });

    // -----------------------------------------------------------
    // 6. Love Quiz Game (Perbaikan Tombol & Feedback)
    // -----------------------------------------------------------
    const quizArea = document.getElementById('quiz-area');
    const submitQuizBtn = document.getElementById('submit-quiz-btn');
    const quizResult = document.getElementById('quiz-result');

    const questions = [
        {
            question: "Pas momen apa kita jadian",
            options: ["Konser", "Malam tahun baru", "Pengajian", "Malam minggu"],
            answer: "Malam tahun baru"
        },
        {
            question: "Apa hadiah pertama yang aku aku kasih ke kamu?",
            options: ["Boneka beruang", "Jam tangan", "boneka kucing", " bunga"],
            answer: "boneka kucing"
        },
        {
            question: "Lagu apa yang sering kita dengarkan bareng ?",
            options: ["i love you so - the walters", "until i found you -  stephen sanchez", "can't help falling in love with you - elvis presley", "Location unknown - honne"],
            answer: "Location unknown - honne"
        }
    ];

    let score = 0;
    let answeredCount = 0;

    function renderQuiz() {
        quizArea.innerHTML = '';
        questions.forEach((q, qIndex) => {
            const questionDiv = document.createElement('div');
            questionDiv.className = 'quiz-question';
            questionDiv.innerHTML = `<p><strong>${qIndex + 1}. ${q.question}</strong></p>`;
            
            const optionsDiv = document.createElement('div');
            optionsDiv.className = 'quiz-options';

            q.options.forEach(option => {
                const button = document.createElement('button');
                button.textContent = option;
                // Tombol diaktifkan kembali
                button.disabled = false; 
                button.addEventListener('click', () => {
                    handleAnswer(button, option, q.answer);
                });
                optionsDiv.appendChild(button);
            });
            questionDiv.appendChild(optionsDiv);
            quizArea.appendChild(questionDiv);
        });
    }

    function handleAnswer(button, selected, correct) {
        // Logika pencegahan klik ganda tetap ada
        if (button.classList.contains('correct') || button.classList.contains('wrong')) {
            return;
        }

        const buttonsInQuestion = button.parentElement.querySelectorAll('button');
        // Nonaktifkan semua tombol setelah jawaban dipilih
        buttonsInQuestion.forEach(btn => btn.disabled = true); 

        if (selected === correct) {
            button.classList.add('correct');
            score++;
        } else {
            button.classList.add('wrong');
            buttonsInQuestion.forEach(btn => {
                if (btn.textContent === correct) {
                    btn.classList.add('correct');
                }
            });
            
            // Tambahkan pesan feedback pop-up (diperbaiki)
            const feedbackDiv = document.createElement('div');
            feedbackDiv.className = 'feedback-message';
            // Pesan feedback disesuaikan
            feedbackDiv.textContent = 'tuh lah lupmy'; 
            button.parentElement.parentElement.appendChild(feedbackDiv);

            setTimeout(() => {
                feedbackDiv.remove();
            }, 3000);
        }
        
        answeredCount++;
        if (answeredCount === questions.length) {
            submitQuizBtn.style.display = 'block';
        }
    }

    submitQuizBtn.addEventListener('click', () => {
        let finalMessage = `Kamu jawab ner ${score} dari ${questions.length} pertanyaan.`;
        if (score === questions.length) {
            // Pesan disesuaikan
            finalMessage += `<br><br>✨ MESH TOHH NER SEMUA`; 
            startConfettiAnimation();
        } else {
            // Pesan disesuaikan
            finalMessage += `<br><br>napmy da yang lupa`; 
        }
        quizResult.innerHTML = finalMessage;
    });

    renderQuiz();
});