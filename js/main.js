// --- Preloader Logic ---
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('opacity-0');
            preloader.classList.add('pointer-events-none');
            setTimeout(() => {
                preloader.remove();
            }, 700);
        }, 500);
    }
});

// Main Site Logic
document.addEventListener('DOMContentLoaded', () => {
    // --- Secret Admin Shortcut (Idea 2) ---
    let inputBuffer = '';
    const secretCode = 'admin';
    document.addEventListener('keydown', (e) => {
        // Method A: Ctrl + Shift + A
        if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
            e.preventDefault();
            window.location.href = 'admin.html';
            return;
        }

        // Method B: Typing 'admin' in sequence anywhere on the screen (outside inputs)
        if (e.key && e.key.length === 1 && /[a-zA-Z]/.test(e.key)) {
            const activeEl = document.activeElement;
            if (activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA' || activeEl.isContentEditable)) {
                return;
            }
            
            inputBuffer += e.key.toLowerCase();
            if (inputBuffer.length > secretCode.length) {
                inputBuffer = inputBuffer.substring(inputBuffer.length - secretCode.length);
            }
            if (inputBuffer === secretCode) {
                window.location.href = 'admin.html';
            }
        }
    });

    // --- Theme Toggle Logic ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            if (document.documentElement.classList.contains('dark')) {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('velocity_theme', 'light');
            } else {
                document.documentElement.classList.add('dark');
                localStorage.setItem('velocity_theme', 'dark');
            }
        });
    }

    // --- Scroll Progress Indicator ---
    const scrollProgress = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        if (scrollProgress) {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            scrollProgress.style.width = scrolled + '%';
        }
    });

    // --- Mouse Glow Effect ---
    const cursorGlow = document.createElement('div');
    cursorGlow.id = 'cursor-glow';
    document.body.appendChild(cursorGlow);

    window.addEventListener('mousemove', (e) => {
        requestAnimationFrame(() => {
            cursorGlow.style.left = `${e.clientX}px`;
            cursorGlow.style.top = `${e.clientY}px`;
        });
    });

    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenuClose = document.getElementById('mobile-menu-close');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenuClose && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('hidden');
            mobileMenu.classList.add('flex');
            document.body.style.overflow = 'hidden';
        });

        mobileMenuClose.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            mobileMenu.classList.remove('flex');
            document.body.style.overflow = 'auto';
        });

        const mobileLinks = mobileMenu.querySelectorAll('.mobile-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                mobileMenu.classList.remove('flex');
                document.body.style.overflow = 'auto';
            });
        });
    }

    // --- Custom Smooth Scrolling with Easing ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;

            e.preventDefault();
            
            const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - 80;
            const startPosition = window.scrollY;
            const distance = targetPosition - startPosition;
            const duration = 1200; // 1.2 seconds for luxurious feel
            let start = null;

            // easeOutQuart: fast start, super smooth deceleration
            const easeOutQuart = (t) => 1 - (--t) * t * t * t;

            const animation = (currentTime) => {
                if (start === null) start = currentTime;
                const timeElapsed = currentTime - start;
                const progress = Math.min(timeElapsed / duration, 1);
                const easeProgress = easeOutQuart(progress);
                
                window.scrollTo(0, startPosition + distance * easeProgress);

                if (timeElapsed < duration) {
                    requestAnimationFrame(animation);
                } else {
                    history.replaceState(null, null, targetId);
                }
            };

            requestAnimationFrame(animation);
        });
    });

    // --- Active Link highlighting on Scroll ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('text-velocity-blue', 'font-semibold');
            if (link.getAttribute('href').includes(current) && current !== '') {
                link.classList.add('text-velocity-blue', 'font-semibold');
            }
        });
        
        // Floating Pill Navigation
        const desktopNav = document.getElementById('desktop-nav');
        const navPill = document.getElementById('nav-pill');
        if (desktopNav && navPill) {
            const activeLink = Array.from(navLinks).find(link => link.getAttribute('href').includes(current) && current !== '');
            if (activeLink) {
                navPill.style.opacity = '1';
                navPill.style.width = `${activeLink.offsetWidth}px`;
                navPill.style.left = `${activeLink.offsetLeft}px`;
            } else {
                navPill.style.opacity = '0';
            }
        }

        // Parallax Image Scrolling — hero background ONLY (Desktop only)
        if (window.innerWidth >= 768) {
            const parallaxElements = document.querySelectorAll('.parallax[data-parallax-hero]');
            parallaxElements.forEach(el => {
                const speed = el.dataset.speed || 0.15;
                el.style.transform = `translateY(${window.scrollY * speed}px)`;
            });
        } else {
            document.querySelectorAll('.parallax[data-parallax-hero]').forEach(el => el.style.transform = 'none');
        }
        
        // Sticky Nav visual tweak
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-md');
            navbar.classList.remove('shadow-sm');
        } else {
            navbar.classList.remove('shadow-md');
            navbar.classList.add('shadow-sm');
        }
    });

    // --- Intersection Observer for Animations ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                // Optional: Stop observing after animation triggers once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.scroll-anim').forEach(el => {
        observer.observe(el);
    });

    // --- Google Reviews Marquee ---
    const reviews = [
        { name: "Archit Sinha", rating: 5, text: "Great learning experience here .....enabled me to score 95.4% in my 12th boards" },
        { name: "Paritosh Shrivastava", rating: 5, text: "Kool Saurav Sir is best he’ll definitely help you to reach IIT" },
        { name: "Akhilesh Tiwari", rating: 5, text: "Thanks velocity classes for giving us quality of education, I watched Rahul Goswami sir video and shared with my friend and relatives." },
        { name: "Swati Bhagat", rating: 5, text: "Best place for education👌... not for only education... it's helpful for improvement others activities for our children....👍👍👍 Good for NEET prepration..." },
        { name: "Alok Singh", rating: 5, text: "I would say this coaching institute is the best to crack any competition exam. For this I call Velocity Education the way to success." },
        { name: "Praveen Kumar", rating: 5, text: "It's a recommended institute for classes upto 12and and preparation of competitive exams" },
    ];

    const marqueeContainer = document.getElementById('reviews-marquee');
    if (marqueeContainer) {
        // Create review cards
        const createReviewHTML = (review) => `
            <a href="https://maps.app.goo.gl/XY1paXyXwGSoBwg38" target="_blank" class="block bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-md border border-slate-100 min-w-[300px] max-w-[300px] shrink-0 mx-3 hover:shadow-lg transition-all hover:-translate-y-1">
                <div class="flex items-center gap-3 mb-3">
                    <div class="w-10 h-10 rounded-full bg-velocity-blue text-white flex items-center justify-center font-bold text-lg">
                        ${review.name.charAt(0)}
                    </div>
                    <div>
                        <p class="font-bold text-slate-800 text-sm">${review.name}</p>
                        <div class="flex text-velocity-yellow text-sm">
                            ${Array(review.rating).fill('<i class="ph-fill ph-star"></i>').join('')}
                        </div>
                    </div>
                </div>
                <p class="text-slate-600 text-sm italic line-clamp-4">"${review.text}"</p>
            </a>
        `;

        // Add original set
        let reviewsHTML = reviews.map(createReviewHTML).join('');
        // Add duplicated set for seamless looping
        reviewsHTML += reviews.map(createReviewHTML).join('');
        
        marqueeContainer.innerHTML = reviewsHTML;
    }

    // --- Supabase Client Initialization ---
    const supabaseUrl = 'https://kdeyqpsdekpslrprwgpf.supabase.co';
    const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtkZXlxcHNkZWtwc2xycHJ3Z3BmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAwMjE3MDYsImV4cCI6MjA5NTU5NzcwNn0.UqKkVEdHYs36y4CEyMHhHOHmbC-c5ZKhwldd49vYVwg';
    const _supabase = supabase.createClient(supabaseUrl, supabaseKey);

    // --- Render Director Section ---
    const defaultDirector = {
        name: 'Dr. Vikram Soni',
        title: 'M.Sc., Ph.D. (Physics) | IIT Bombay',
        message: "At Velocity Education, our mission is simple \u2014 to unlock every student\u2019s potential and give them the tools they need to excel. We don\u2019t just teach subjects; we build thinkers, problem-solvers, and future leaders. Our commitment to academic excellence, combined with personal mentorship, sets us apart. I invite every aspiring student to join our family and begin their journey to success.",
        image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop'
    };

    async function loadDirector() {
        try {
            const { data, error } = await _supabase.from('director').select('*').eq('id', 1).single();
            const director = (!error && data) ? data : defaultDirector;
            
            const dirNameEl = document.getElementById('director-name');
            const dirTitleEl = document.getElementById('director-title');
            const dirMsgEl = document.getElementById('director-message');
            const dirImgEl = document.getElementById('director-photo-img');
            
            if (dirNameEl) dirNameEl.textContent = director.name;
            if (dirTitleEl) dirTitleEl.textContent = director.title;
            if (dirMsgEl) dirMsgEl.textContent = director.message;
            if (dirImgEl) dirImgEl.src = director.image;
        } catch (e) {
            console.error("Error fetching director data:", e);
        }
    }
    loadDirector();

    // --- Render Faculty Grid ---
    const defaultFaculty = [
        { id: 1, name: 'Rahul Sharma', title: 'Senior Physics Faculty', qualification: 'IIT Kanpur Alumni | 12+ Years Experience', image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=400&auto=format&fit=crop' },
        { id: 2, name: 'Priya Singh', title: 'Head of Biology', qualification: 'AIIMS Delhi | 8+ Years Experience', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop' },
        { id: 3, name: 'Anand Kumar', title: 'Mathematics Expert', qualification: 'NIT Raipur | 15+ Years Experience', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop' },
        { id: 4, name: 'Neha Verma', title: 'Chemistry Faculty', qualification: 'MSc Chemistry, DU | 10+ Years Experience', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop' }
    ];

    async function loadFaculty() {
        const facultyGrid = document.getElementById('faculty-grid');
        if (!facultyGrid) return;
        
        try {
            const { data, error } = await _supabase.from('faculty').select('*').order('id', { ascending: true });
            const facultyData = (!error && data && data.length > 0) ? data : defaultFaculty;
            const delays = ['delay-1', 'delay-2', 'delay-3', 'delay-4'];
            
            facultyGrid.innerHTML = facultyData.map((f, i) => `
                <div class="relative group rounded-2xl overflow-hidden shadow-lg scroll-anim fade-up ${delays[i % 4]}">
                    <img src="${f.image}" alt="${f.name}" class="w-full h-80 object-cover object-top group-hover:scale-110 transition duration-700">
                    <div class="absolute inset-0 bg-gradient-to-t from-velocity-dark/90 via-velocity-dark/20 to-transparent"></div>
                    <div class="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition duration-500">
                        <h3 class="font-heading text-xl font-bold text-white">${f.name}</h3>
                        <p class="text-velocity-yellow text-sm font-medium mb-3">${f.title}</p>
                        <div class="opacity-0 group-hover:opacity-100 transition duration-500 h-0 group-hover:h-auto overflow-hidden">
                            <div class="bg-white/20 backdrop-blur-md rounded-lg p-3 text-white text-xs border border-white/20">
                                <p><i class="ph-fill ph-graduation-cap text-velocity-yellow"></i> ${f.qualification}</p>
                            </div>
                        </div>
                    </div>
                </div>
            `).join('');
            
            // Re-observe new scroll-anim elements
            if (typeof observer !== 'undefined') {
                facultyGrid.querySelectorAll('.scroll-anim').forEach(el => observer.observe(el));
            } else {
                // fallback if inside DOMContentLoaded hook timing
                document.querySelectorAll('.scroll-anim').forEach(el => observer.observe(el));
            }
        } catch (e) {
            console.error("Error fetching faculty grid data:", e);
        }
    }
    loadFaculty();

    // --- Render CMS Content into single page ---
    
    // Achievements
    const defaultAchievements = [
        { id: 1, title: 'Rahul Sharma', description: 'Secured AIR 45 in JEE Advanced.', year: '2025', image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&auto=format&fit=crop' },
        { id: 2, title: 'Priya Singh', description: 'AIR 102 in NEET UG.', year: '2025', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop' }
    ];

    async function loadAchievements() {
        const achievementsGrid = document.getElementById('achievements-grid');
        if (!achievementsGrid) return;
        
        try {
            const { data, error } = await _supabase.from('achievements').select('*').order('id', { ascending: true });
            const achievements = (!error && data && data.length > 0) ? data : defaultAchievements;
            
            achievementsGrid.innerHTML = '';
            achievements.forEach(item => {
                achievementsGrid.innerHTML += `
                    <div class="bg-white rounded-xl shadow-md border border-slate-100 overflow-hidden group hover:shadow-xl transition-all duration-300">
                        <div class="aspect-square bg-slate-200 overflow-hidden relative">
                            <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-110 transition duration-500">
                            <div class="absolute top-3 right-3 bg-velocity-yellow text-velocity-dark text-xs font-bold px-3 py-1 rounded-full shadow-md">
                                ${item.year}
                            </div>
                        </div>
                        <div class="p-5 text-center">
                            <h3 class="font-bold text-lg text-slate-800">${item.title}</h3>
                            <p class="text-sm text-velocity-blue font-medium mt-1">${item.description}</p>
                        </div>
                    </div>
                `;
            });
        } catch (e) {
            console.error("Error loading achievements:", e);
        }
    }
    loadAchievements();

    // Events Timeline
    const defaultEvents = [
        { id: 1, title: 'Career Guidance Seminar', date: '2025-11-15', description: 'Expert talk on choosing the right engineering branch.' },
        { id: 2, title: 'Annual Parents Meet', date: '2025-10-10', description: 'Discussing student progress and future strategies.' }
    ];

    async function loadEvents() {
        const eventsTimeline = document.getElementById('events-timeline');
        if (!eventsTimeline) return;
        
        try {
            const { data, error } = await _supabase.from('events').select('*');
            const events = (!error && data && data.length > 0) ? data : defaultEvents;
            
            eventsTimeline.innerHTML = '';
            events.sort((a, b) => new Date(b.date) - new Date(a.date)).forEach((item, index) => {
                const isEven = index % 2 === 0;
                const sideClass = isEven ? 'md:pr-12 md:text-right md:ml-0' : 'md:pl-12 md:ml-auto';
                const dotPosition = isEven ? 'md:left-auto md:-right-[10px]' : 'md:-left-[10px]';
                
                const dateObj = new Date(item.date);
                const dateStr = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

                eventsTimeline.innerHTML += `
                    <div class="relative w-full md:w-1/2 mb-8 pl-12 md:pl-0 ${sideClass}">
                        <!-- Timeline Dot -->
                        <div class="absolute top-1 left-0 ${dotPosition} w-5 h-5 bg-velocity-yellow border-4 border-white rounded-full z-10 shadow-md hidden md:block"></div>
                        <!-- Mobile Dot -->
                        <div class="absolute top-1 left-[14px] w-5 h-5 bg-velocity-yellow border-4 border-white rounded-full z-10 shadow-md md:hidden"></div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-md border border-slate-100 hover:shadow-lg transition-shadow">
                            <span class="text-xs font-bold text-velocity-blue uppercase tracking-wider">${dateStr}</span>
                            <h3 class="font-heading text-xl font-bold text-slate-800 mt-2 mb-2">${item.title}</h3>
                            <p class="text-slate-600 text-sm">${item.description}</p>
                        </div>
                    </div>
                `;
            });
        } catch (e) {
            console.error("Error loading events:", e);
        }
    }
    loadEvents();

    // Gallery
    const defaultGallery = [
        { id: 1, title: 'Institute Frontage', url: 'https://lh3.googleusercontent.com/p/AF1QipN3diH9LacCd1xkOPmdeFPyJNZFxPbLpuNRPRhj=s1600' },
        { id: 2, title: 'Modern Classroom', url: 'https://lh3.googleusercontent.com/p/AF1QipNNUQZy7uenIFznzt6OiaLn3IlMsilhgAyO9Ydf=s1600' },
        { id: 3, title: 'Information Poster', url: 'https://lh3.googleusercontent.com/p/AF1QipOktGhely9MdTIi7VdYLzsYBpxbCUSmUlx_kDzu=s1600' },
        { id: 4, title: 'Main Building', url: 'https://lh3.googleusercontent.com/p/AF1QipM9cMim0LrHGSxl1BRod_MHvaUB2hQFp9y1WuRi=s1600' }
    ];

    async function loadGallery() {
        const galleryGrid = document.getElementById('gallery-grid');
        if (!galleryGrid) return;
        
        try {
            const { data, error } = await _supabase.from('gallery').select('*').order('id', { ascending: true });
            const gallery = (!error && data && data.length > 0) ? data : defaultGallery;
            
            galleryGrid.innerHTML = '';
            gallery.forEach(item => {
                galleryGrid.innerHTML += `
                    <div class="masonry-item group rounded-xl">
                        <img src="${item.url}" alt="${item.title}">
                        <div class="masonry-overlay rounded-b-xl">
                            <span class="font-heading font-bold text-lg">${item.title}</span>
                        </div>
                    </div>
                `;
            });
        } catch (e) {
            console.error("Error loading gallery:", e);
        }
    }
    loadGallery();

    // --- Animated Counters ---
    const counters = document.querySelectorAll('.counter-value');
    const statsSection = document.getElementById('stats-section');
    let countersStarted = false;

    if (counters.length > 0 && statsSection) {
        const startCounters = () => {
            counters.forEach(counter => {
                const target = parseFloat(counter.getAttribute('data-target'));
                const isDecimal = counter.hasAttribute('data-decimals');
                const duration = 2000; // 2 seconds
                let startTimestamp = null;

                const step = (timestamp) => {
                    if (!startTimestamp) startTimestamp = timestamp;
                    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                    
                    // easeOutQuart
                    const easeProgress = 1 - Math.pow(1 - progress, 4);
                    const currentVal = easeProgress * target;

                    if (isDecimal) {
                        counter.innerText = currentVal.toFixed(1);
                    } else {
                        counter.innerText = Math.floor(currentVal);
                    }

                    if (progress < 1) {
                        window.requestAnimationFrame(step);
                    } else {
                        counter.innerText = isDecimal ? target.toFixed(1) : target;
                    }
                };
                window.requestAnimationFrame(step);
            });
        };

        const counterObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !countersStarted) {
                countersStarted = true;
                startCounters();
            }
        }, { threshold: 0.5 });

        counterObserver.observe(statsSection);
    }

    // --- Interactive Exam Filtering ---
    const filterBtns = document.querySelectorAll('.exam-filter-btn');
    const examItems = document.querySelectorAll('.exam-item');

    if (filterBtns.length > 0 && examItems.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active styling from all buttons
                filterBtns.forEach(b => {
                    b.classList.remove('active', 'bg-velocity-blue', 'text-white');
                    b.classList.add('bg-white', 'text-slate-600');
                });

                // Add active styling to clicked button
                btn.classList.add('active', 'bg-velocity-blue', 'text-white');
                btn.classList.remove('bg-white', 'text-slate-600');

                const filterValue = btn.getAttribute('data-filter');

                examItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.classList.remove('hidden');
                        setTimeout(() => {
                            item.classList.remove('scale-95', 'opacity-0');
                            item.classList.add('scale-100', 'opacity-100');
                        }, 10);
                    } else {
                        item.classList.remove('scale-100', 'opacity-100');
                        item.classList.add('scale-95', 'opacity-0');
                        setTimeout(() => {
                            // Only hide if it still shouldn't be shown (prevents rapid clicking bugs)
                            if (!item.classList.contains('opacity-100')) {
                                item.classList.add('hidden');
                            }
                        }, 300);
                    }
                });
            });
        });
    }

    // --- Quick Inquiry Form (Supabase) ---
    const inquiryForm = document.getElementById('inquiry-form');
    const inquiryToast = document.getElementById('inquiry-toast');

    function showInquiryToast(message, isSuccess) {
        if (!inquiryToast) return;
        inquiryToast.className = `mb-4 flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
            isSuccess
                ? 'bg-green-500/20 border border-green-500/40 text-green-300'
                : 'bg-red-500/20 border border-red-500/40 text-red-300'
        }`;
        inquiryToast.innerHTML = `
            <i class="ph-fill ${isSuccess ? 'ph-check-circle text-green-400' : 'ph-warning-circle text-red-400'} text-xl shrink-0"></i>
            <span>${message}</span>
        `;
        inquiryToast.classList.remove('hidden');
        // Auto-hide after 5 seconds
        setTimeout(() => {
            inquiryToast.classList.add('hidden');
        }, 5000);
    }

    if (inquiryForm) {
        inquiryForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = document.getElementById('inquiry-submit');
            const name = document.getElementById('inquiry-name').value.trim();
            const phone = document.getElementById('inquiry-phone').value.trim();
            const course = document.getElementById('inquiry-course').value || 'Not specified';

            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="ph ph-circle-notch animate-spin"></i> Sending...';

            try {
                const { error } = await _supabase.from('inquiries').insert({ name, phone, course });
                if (error) throw error;

                inquiryForm.reset();
                showInquiryToast(`Thank you, ${name}! We'll call you soon regarding ${course}.`, true);
            } catch (err) {
                console.error('Inquiry submit error:', err);
                showInquiryToast('Something went wrong. Please call us directly at +91 70248 98343.', false);
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="ph ph-paper-plane-tilt"></i> Submit Inquiry';
            }
        });
    }
});
