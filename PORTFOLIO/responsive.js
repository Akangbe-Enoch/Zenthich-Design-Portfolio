document.addEventListener('DOMContentLoaded', function() {
            // Mobile menu functionality
            const mobileMenuButton = document.getElementById('mobile-menu-button');
            const mobileMenu = document.getElementById('mobile-menu');
            const mainHeader = document.getElementById('main-header');

            mobileMenuButton.addEventListener('click', function() {
                mobileMenu.classList.toggle('hidden');
            });

            const menuLinks = document.querySelectorAll('#mobile-menu a, header nav a');
            menuLinks.forEach(link => {
                link.addEventListener('click', () => {
                    if (!mobileMenu.classList.contains('hidden')) {
                        mobileMenu.classList.add('hidden');
                    }
                });
            });

            window.addEventListener('scroll', function() {
                if (window.scrollY > 50) {
                    mainHeader.classList.add('scrolled');
                } else {
                    mainHeader.classList.remove('scrolled');
                }
            });

            const sections = document.querySelectorAll('.section-fade-in');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, {
                threshold: 0.1
            });

            sections.forEach(section => {
                observer.observe(section);
            });

            const counterObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const counters = entry.target.querySelectorAll('[data-target]');
                        counters.forEach(counter => {
                            const target = +counter.getAttribute('data-target');
                            const duration = 2000; 
                            let start = null;

                            const animate = (timestamp) => {
                                if (!start) start = timestamp;
                                const progress = timestamp - start;
                                const easedProgress = Math.min(progress / duration, 1);

                                const easedValue = Math.pow(easedProgress, 3);

                                const currentValue = Math.floor(easedValue * target);

                                counter.textContent = currentValue;

                                if (progress < duration) {
                                    requestAnimationFrame(animate);
                                } else {
                                    counter.textContent = target;
                                }
                            };

                            requestAnimationFrame(animate);
                        });
                        observer.unobserve(entry.target); 
                    }
                });
            }, {
                threshold: 0.5 
            });

            const statsSection = document.getElementById('stats');
            if (statsSection) {
                counterObserver.observe(statsSection);
            }

            const contactForm = document.getElementById('contactForm');
            const submitButton = document.getElementById('submitButton');
            const socialPopup = document.getElementById('socialPopup');
            const closePopup = document.getElementById('closePopup');
            const formspreeUrl = "https://formspree.io/f/mjkopjgv"; 

            contactForm.addEventListener('submit', async function(e) {
                e.preventDefault(); 

                const form = e.target;
                const formData = new FormData(form);
                const data = Object.fromEntries(formData.entries());

                try {
                    const response = await fetch(formspreeUrl, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json'
                        },
                        body: JSON.stringify(data)
                    });

                    if (response.ok) {
                        form.reset();
                        socialPopup.classList.remove('hidden');
                        submitButton.textContent = "Let's Talk";
                        submitButton.disabled = false;
                        document.body.style.overflow = 'hidden'; 
                    } else {
                    }
                } catch (error) {
                    console.error('Error submitting the form:', error);
                    submitButton.textContent = "Error!";
                    submitButton.disabled = false;
                }
            });

            closePopup.addEventListener('click', () => {
                socialPopup.classList.add('hidden');
                document.body.style.overflow = 'auto'; 
                window.location.href = '#home';
            });

            const testimonialContainer = document.getElementById('testimonial-container');
            const prevButton = document.getElementById('prev-testimonial');
            const nextButton = document.getElementById('next-testimonial');

            const updateButtonStates = () => {
                prevButton.disabled = testimonialContainer.scrollLeft <= 0;
                nextButton.disabled = testimonialContainer.scrollLeft + testimonialContainer.clientWidth >= testimonialContainer.scrollWidth - 1;
            };

            testimonialContainer.addEventListener('scroll', updateButtonStates);

            const getScrollAmount = () => {
                const card = testimonialContainer.querySelector('.flex-shrink-0');
                if (!card) return 0;
                const cardWidth = card.offsetWidth;
                const gap = 32;
                const visibleCards = Math.round(testimonialContainer.clientWidth / (cardWidth + gap));
                return (cardWidth + gap) * (visibleCards > 0 ? visibleCards : 1);
            };

            nextButton.addEventListener('click', () => {
                const scrollAmount = getScrollAmount();
                testimonialContainer.scrollBy({
                    left: scrollAmount,
                    behavior: 'smooth'
                });
            });

            prevButton.addEventListener('click', () => {
                const scrollAmount = getScrollAmount();
                testimonialContainer.scrollBy({
                    left: -scrollAmount,
                    behavior: 'smooth'
                });
            });

            window.addEventListener('resize', updateButtonStates);
            updateButtonStates();


       
            const projectItems = document.querySelectorAll('.project-item');
            const projectModal = document.getElementById('projectModal');
            const closeModalButton = document.getElementById('closeModalButton');
            const modalContent = document.getElementById('modalContent');
            const modalBanner = document.getElementById('modal-banner');
            const modalProjectImage = document.getElementById('modal-project-image');
            const modalTitle = document.getElementById('modal-title');
            const modalDescription = document.getElementById('modal-description');
            const viewLiveButton = document.getElementById('view-live-button');

            function showModal(item) {
                const banner = item.getAttribute('data-banner');
                const image = item.getAttribute('data-image');
                const title = item.getAttribute('data-title');
                const description = item.getAttribute('data-description');
                const link = item.getAttribute('data-link');

                modalBanner.style.backgroundImage = `url('${banner}')`;
                modalProjectImage.src = image;
                modalTitle.textContent = title;
                modalDescription.textContent = description;
                viewLiveButton.href = link;

                projectModal.classList.add('visible');
                projectModal.style.pointerEvents = 'auto';
                document.body.style.overflow = 'hidden'; 
            }

            function hideModal() {
                projectModal.classList.remove('visible');
                projectModal.style.pointerEvents = 'none'; 
                document.body.style.overflow = 'auto'; 
            }

            projectItems.forEach(item => {
                item.addEventListener('click', () => {
                    showModal(item);
                });
            });

            closeModalButton.addEventListener('click', () => {
                hideModal();
            });

            modalContent.addEventListener('click', (event) => {
                event.stopPropagation();
            });

            projectModal.addEventListener('click', () => {
                hideModal();
            });

            document.getElementById('current-year').textContent = new Date().getFullYear();
        });