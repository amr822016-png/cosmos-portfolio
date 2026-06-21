/**
 * ============================================================
 * Cosmos Portfolio - Complete JavaScript
 * Version: 1.0.0
 * Author: Cosmos Team
 * ============================================================
 * Features:
 * 1. Loading screen
 * 2. Theme toggle (dark/light)
 * 3. Mobile menu
 * 4. Active link on scroll
 * 5. Interactive planets system
 * 6. Back to top button
 * 7. Contact form validation
 * 8. Skills animations
 * 9. Smooth scroll
 * 10. Smart language switcher
 * ============================================================
 */


// ============================================================
// 0. Loading Screen (High Priority)
// ============================================================
(function() {
    'use strict';

    var loadingScreen = document.getElementById('loadingScreen');

    if (loadingScreen) {
        function hideLoading() {
            if (!loadingScreen.classList.contains('hidden')) {
                loadingScreen.classList.add('hidden');
                setTimeout(function() {
                    loadingScreen.style.display = 'none';
                    loadingScreen.setAttribute('aria-hidden', 'true');
                }, 800);
            }
        }

        window.addEventListener('load', hideLoading);
        setTimeout(hideLoading, 2500);
        document.addEventListener('click', hideLoading, { once: true });
        document.addEventListener('keydown', hideLoading, { once: true });
    }
})();


// ============================================================
// Main Code
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ============================================================
    // 1. Theme Toggle
    // ============================================================
    var themeToggle = document.getElementById('themeToggle');
    var themeIcon = themeToggle ? themeToggle.querySelector('.theme-icon') : null;
    var html = document.documentElement;

    var savedTheme = localStorage.getItem('theme') || 'dark';
    html.setAttribute('data-theme', savedTheme);

    if (themeIcon) {
        themeIcon.textContent = savedTheme === 'dark' ? '🌙' : '☀️';
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            var currentTheme = html.getAttribute('data-theme');
            var newTheme = currentTheme === 'dark' ? 'light' : 'dark';

            html.setAttribute('data-theme', newTheme);

            if (themeIcon) {
                themeIcon.textContent = newTheme === 'dark' ? '🌙' : '☀️';
            }

            localStorage.setItem('theme', newTheme);
        });
    }

    // ============================================================
    // 2. Mobile Menu
    // ============================================================
    var menuToggle = document.getElementById('menuToggle');
    var navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');

            var isExpanded = navMenu.classList.contains('active');
            this.setAttribute('aria-expanded', isExpanded);
        });

        document.querySelectorAll('.nav-link').forEach(function(link) {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });

        // Close menu on outside click
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // ============================================================
    // 3. Active Link on Scroll
    // ============================================================
    var sections = document.querySelectorAll('section[id]');
    var navLinks = document.querySelectorAll('.nav-link:not(.lang-link)');

    var scrollTimeout;
    window.addEventListener('scroll', function() {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(function() {
            var current = '';

            sections.forEach(function(section) {
                var sectionTop = section.offsetTop - 100;
                if (window.scrollY >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(function(link) {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });
        }, 100);
    }, { passive: true });

    // ============================================================
    // 4. Interactive Planets System
    // ============================================================
    var planetTabs = document.querySelectorAll('.planet-tab');
    var planetInfos = document.querySelectorAll('.planet-info');

    var earthInfo = document.getElementById('earth-info');
    if (earthInfo) {
        earthInfo.classList.add('active');
    }

    function showPlanet(targetId) {
        planetTabs.forEach(function(tab) {
            tab.classList.remove('active');
            tab.setAttribute('aria-selected', 'false');
        });

        planetInfos.forEach(function(info) {
            info.classList.remove('active');
        });

        var activeTab = document.querySelector('[data-target="' + targetId + '"]');
        if (activeTab) {
            activeTab.classList.add('active');
            activeTab.setAttribute('aria-selected', 'true');
        }

        var targetInfo = document.getElementById(targetId);
        if (targetInfo) {
            targetInfo.classList.add('active');
        }
    }

    planetTabs.forEach(function(tab) {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();

            var targetId = this.getAttribute('data-target');
            if (targetId) {
                showPlanet(targetId);
            }

            return false;
        });

        tab.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                var targetId = this.getAttribute('data-target');
                if (targetId) {
                    showPlanet(targetId);
                }
            }
        });
    });

    // ============================================================
    // 5. Back to Top Button
    // ============================================================
    var backToTop = document.getElementById('backToTop');

    if (backToTop) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 400) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }, { passive: true });

        backToTop.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ============================================================
    // 6. Contact Form Validation
    // ============================================================
    var contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            var nameInput = document.getElementById('name');
            var emailInput = document.getElementById('email');
            var subjectInput = document.getElementById('subject');
            var messageInput = document.getElementById('message');

            var name = nameInput ? nameInput.value.trim() : '';
            var email = emailInput ? emailInput.value.trim() : '';
            var subject = subjectInput ? subjectInput.value.trim() : '';
            var message = messageInput ? messageInput.value.trim() : '';

            var hasError = false;

            if (!name) {
                document.getElementById('nameError').textContent = '⚠️ الرجاء إدخال الاسم';
                if (nameInput) nameInput.focus();
                hasError = true;
            } else {
                document.getElementById('nameError').textContent = '';
            }

            if (!email) {
                document.getElementById('emailError').textContent = '⚠️ الرجاء إدخال البريد الإلكتروني';
                if (!hasError && emailInput) emailInput.focus();
                hasError = true;
            } else {
                var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(email)) {
                    document.getElementById('emailError').textContent = '⚠️ الرجاء إدخال بريد إلكتروني صحيح';
                    if (!hasError && emailInput) emailInput.focus();
                    hasError = true;
                } else {
                    document.getElementById('emailError').textContent = '';
                }
            }

            if (!subject) {
                document.getElementById('subjectError').textContent = '⚠️ الرجاء إدخال الموضوع';
                if (!hasError && subjectInput) subjectInput.focus();
                hasError = true;
            } else {
                document.getElementById('subjectError').textContent = '';
            }

            if (!message) {
                document.getElementById('messageError').textContent = '⚠️ الرجاء إدخال نص الرسالة';
                if (!hasError && messageInput) messageInput.focus();
                hasError = true;
            } else if (message.length < 10) {
                document.getElementById('messageError').textContent = '⚠️ الرسالة يجب أن تكون 10 أحرف على الأقل';
                if (!hasError && messageInput) messageInput.focus();
                hasError = true;
            } else {
                document.getElementById('messageError').textContent = '';
            }

            if (hasError) return;

            var formStatus = document.getElementById('formStatus');
            formStatus.textContent = '✅ شكراً ' + name + '! تم استلام رسالتك بنجاح.';
            formStatus.style.color = 'var(--primary, #00eaff)';
            formStatus.style.padding = '10px';
            formStatus.style.marginTop = '15px';
            formStatus.style.borderRadius = '10px';
            formStatus.style.background = 'var(--card, rgba(255,255,255,0.05))';

            contactForm.reset();

            setTimeout(function() {
                formStatus.textContent = '';
                formStatus.style.background = 'transparent';
                formStatus.style.padding = '0';
            }, 5000);
        });
    }

    // ============================================================
    // 7. Skills Animations
    // ============================================================
    var skillCards = document.querySelectorAll('.skill-card');

    if ('IntersectionObserver' in window) {
        var observerOptions = {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        };

        var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    var card = entry.target;
                    var delay = parseInt(card.getAttribute('data-delay')) || 0;

                    setTimeout(function() {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';

                        var progress = card.querySelector('.skill-progress');
                        if (progress) {
                            var width = progress.getAttribute('data-width');
                            setTimeout(function() {
                                progress.style.width = width;
                            }, 300);
                        }
                    }, delay);

                    observer.unobserve(card);
                }
            });
        }, observerOptions);

        skillCards.forEach(function(card) {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s ease';
            observer.observe(card);
        });
    } else {
        skillCards.forEach(function(card) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            var progress = card.querySelector('.skill-progress');
            if (progress) {
                progress.style.width = progress.getAttribute('data-width');
            }
        });
    }

    // ============================================================
    // 8. Smooth Scroll
    // ============================================================
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '' || targetId.includes('index')) return;

            var target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                var offset = 80;
                var targetPosition = target.offsetTop - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================================
    // 9. Smart Language Switcher
    // ============================================================
    document.querySelectorAll('.lang-link').forEach(function(link) {
        link.addEventListener('click', function() {
            var targetLang = this.getAttribute('lang');
            localStorage.setItem('preferredLang', targetLang);
        });
    });

    var preferredLang = localStorage.getItem('preferredLang');
    var currentLang = document.documentElement.getAttribute('lang');

    if (preferredLang && preferredLang !== currentLang) {
        showLanguageSwitcher(preferredLang);
    }

    function showLanguageSwitcher(targetLang) {
        if (sessionStorage.getItem('langNoticeDismissed')) return;

        var notification = document.createElement('div');
        notification.className = 'lang-notification';
        notification.setAttribute('role', 'alert');
        notification.setAttribute('aria-live', 'polite');

        var isArabic = targetLang === 'ar';
        notification.innerHTML = '<div class="lang-notification-content">' +
            '<span class="lang-notification-icon">🌐</span>' +
            '<p>' + (isArabic ?
                'نلاحظ أنك تفضل العربية. هل تريد التبديل؟' :
                'We noticed you prefer English. Would you like to switch?') + '</p>' +
            '<div class="lang-notification-actions">' +
            '<a href="' + (isArabic ? 'index.html' : 'index-en.html') + '" class="btn btn-primary btn-sm">' +
            (isArabic ? 'نعم، تبديل' : 'Yes, switch') +
            '</a>' +
            '<button class="btn btn-secondary btn-sm" id="dismissLangNotice">' +
            (isArabic ? 'لا، شكراً' : 'No, thanks') +
            '</button>' +
            '</div>' +
            '</div>';

        document.body.appendChild(notification);

        setTimeout(function() {
            notification.classList.add('show');
        }, 1000);

        var dismissBtn = document.getElementById('dismissLangNotice');
        if (dismissBtn) {
            dismissBtn.addEventListener('click', function() {
                notification.classList.remove('show');
                sessionStorage.setItem('langNoticeDismissed', 'true');
                setTimeout(function() {
                    if (notification.parentNode) notification.remove();
                }, 400);
            });
        }

        setTimeout(function() {
            if (notification.parentNode) {
                notification.classList.remove('show');
                setTimeout(function() {
                    if (notification.parentNode) notification.remove();
                }, 400);
            }
        }, 10000);
    }

    // ============================================================
    // 10. Console Messages
    // ============================================================
    console.log('%c✅ Cosmos Portfolio Loaded Successfully!', 'color: #00eaff; font-size: 16px; font-weight: bold;');
    console.log('%c🌌 Enjoy exploring the solar system!', 'color: #ff6b9d; font-size: 14px;');
    console.log('%c📧 Contact: hello@cosmos.com', 'color: #a0a0b0; font-size: 12px;');
});