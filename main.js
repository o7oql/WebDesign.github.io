document.addEventListener('DOMContentLoaded', () => {
    
    // ==================== 1. Mobile Navigation Toggle ====================
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    if(burger) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('nav-active');
            burger.classList.toggle('toggle');
        });
    }

    // ==================== 2. Scroll Animation (Intersection Observer) ====================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    // ==================== 3. Contact Form Validation ====================
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            
            if(name.length < 3) {
                formMessage.textContent = "⚠️ يرجى إدخال اسم صحيح.";
                formMessage.style.color = "#e74c3c";
                formMessage.style.padding = "15px";
                formMessage.style.borderRadius = "10px";
                formMessage.style.background = "#fdeaea";
                return;
            }

            if(!email.includes('@')) {
                formMessage.textContent = "⚠️ يرجى إدخال بريد إلكتروني صحيح.";
                formMessage.style.color = "#e74c3c";
                formMessage.style.padding = "15px";
                formMessage.style.borderRadius = "10px";
                formMessage.style.background = "#fdeaea";
                return;
            }

            formMessage.textContent = "✅ شكراً لك! تم استلام طلبك بنجاح.";
            formMessage.style.color = "#27ae60";
            formMessage.style.padding = "15px";
            formMessage.style.borderRadius = "10px";
            formMessage.style.background = "#e8f8f0";
            contactForm.reset();
        });
    }

    // 4. Active Navigation Link
const currentPage = window.location.pathname.split('/').pop() || 'index.html';

document.querySelectorAll('.nav-links a').forEach(link => {
    // إزالة active من جميع الروابط أولاً
    link.classList.remove('active');
    
    // إضافة active للرابط الصحيح فقط
    if(link.getAttribute('href') === currentPage) {
        link.classList.add('active');
    }
});
    // ==================== 5. إمكانية الوصول: الوضع الداكن وحجم النص ====================
    const htmlElement = document.documentElement;
    const darkModeToggle = document.getElementById('darkModeToggle');
    const getPreferredTheme = () => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) return savedTheme;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    };

    const applyTheme = (theme) => {
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        if (darkModeToggle) {
            const icon = darkModeToggle.querySelector('.icon');
            if (icon) {
                icon.textContent = theme === 'dark' ? '☀️' : '🌙';
            }
        }
    };

    if (darkModeToggle) {
        applyTheme(getPreferredTheme());
        
        darkModeToggle.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            applyTheme(newTheme);
        });
    }

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            applyTheme(e.matches ? 'dark' : 'light');
        }
    });

    const textDecrease = document.getElementById('textDecrease');
    const textIncrease = document.getElementById('textIncrease');
    const textReset = document.getElementById('textReset');
    
    const textSizes = ['small', 'default', 'large', 'xlarge'];
    let currentSizeIndex = 1; 

    const savedSize = localStorage.getItem('textSize');
    if (savedSize) {
        const index = textSizes.indexOf(savedSize);
        if (index !== -1) {
            currentSizeIndex = index;
            if (savedSize !== 'default') {
                htmlElement.setAttribute('data-text-size', savedSize);
            }
        }
    }

    function changeTextSize(direction) {
        if (direction === 'increase' && currentSizeIndex < textSizes.length - 1) {
            currentSizeIndex++;
        } else if (direction === 'decrease' && currentSizeIndex > 0) {
            currentSizeIndex--;
        } else if (direction === 'reset') {
            currentSizeIndex = 1;
        }
        
        const newSize = textSizes[currentSizeIndex];
        
        if (newSize === 'default') {
            htmlElement.removeAttribute('data-text-size');
        } else {
            htmlElement.setAttribute('data-text-size', newSize);
        }
        
        localStorage.setItem('textSize', newSize);
    }

    if (textDecrease) {
        textDecrease.addEventListener('click', () => changeTextSize('decrease'));
    }
    if (textIncrease) {
        textIncrease.addEventListener('click', () => changeTextSize('increase'));
    }
    if (textReset) {
        textReset.addEventListener('click', () => changeTextSize('reset'));
    }

    document.querySelectorAll('.access-btn').forEach(btn => {
        btn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                btn.click();
            }
        });
    });

}); 

// ==================== 7. مركز الدعم الفني (Formspree + AJAX) ====================
const supportToggle = document.getElementById('supportToggle');
const supportPanel = document.getElementById('supportPanel');
const supportClose = document.getElementById('supportClose');
const supportForm = document.getElementById('supportForm');
const supportMessage = document.getElementById('supportMessage');
const submitBtn = document.getElementById('submitBtn');

// --- فتح/إغلاق النافذة ---
if (supportToggle) {
    supportToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        supportPanel.classList.toggle('active');
        supportToggle.classList.toggle('active');
    });
}

if (supportClose) {
    supportClose.addEventListener('click', () => {
        supportPanel.classList.remove('active');
        supportToggle.classList.remove('active');
        hideMessage();
    });
}

// إغلاق عند الضغط خارج النافذة
document.addEventListener('click', (e) => {
    if (supportPanel && !supportPanel.contains(e.target) && !supportToggle.contains(e.target)) {
        supportPanel.classList.remove('active');
        supportToggle.classList.remove('active');
        hideMessage();
    }
});

// دالة إخفاء الرسالة
function hideMessage() {
    if (supportMessage) {
        supportMessage.textContent = '';
        supportMessage.className = 'form-response';
        supportMessage.style.display = 'none';
    }
}

// --- دالة إظهار الرسالة ---
function showMessage(text, type) {
    if (!supportMessage) return;
    supportMessage.textContent = text;
    supportMessage.className = `form-response ${type}`;
    supportMessage.style.display = 'block';
}

// --- إرسال النموذج عبر AJAX ---
if (supportForm) {
    supportForm.addEventListener('submit', async function(e) {
        e.preventDefault(); // منع إعادة تحميل الصفحة
        
        // ⭐ تعطيل الزر أثناء الإرسال
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '⏳ جاري الإرسال...';
        hideMessage();
        
        // ⭐ جمع البيانات باستخدام FormData (أفضل طريقة)
        const formData = new FormData(this);
        
        try {
            // ⭐ استبدل الرابط برابطك الصحيح (بدون مسافات!)
            const response = await fetch('https://formspree.io/f/xpqyaker', {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            const data = await response.json();
            
            if (response.ok) {
                // ✅ نجاح
                showMessage('✅ تم إرسال رسالتك بنجاح! سنتواصل معك خلال 24 ساعة', 'success');
                supportForm.reset(); // تفريغ الحقول
                
                // إغلاق النافذة تلقائياً بعد 3 ثواني
                setTimeout(() => {
                    supportPanel.classList.remove('active');
                    supportToggle.classList.remove('active');
                    hideMessage();
                }, 3000);
                
            } else {
                // ❌ خطأ من Formspree
                const errorMsg = data.errors?.[0]?.message || 'حدث خطأ أثناء الإرسال';
                showMessage(`⚠️ ${errorMsg}`, 'error');
                
            }
        } catch (error) {
            // ❌ خطأ في الاتصال
            console.error('Formspree Error:', error);
            showMessage('❌ مشكلة في الاتصال، تأكد من الإنترنت وحاول مرة أخرى', 'error');
            
        } finally {
            // ⭐ إعادة تفعيل الزر
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
        }
    });
}

// صفحة التوصيل
    document.addEventListener('DOMContentLoaded', () => {
        const form = document.getElementById('deliveryForm');
        const msg = document.getElementById('formMessage');
        
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // تحقق بسيط
                const name = document.getElementById('name').value.trim();
                const phone = document.getElementById('phone').value.trim();
                
                if (name.length < 3) {
                    msg.textContent = '⚠️ يرجى إدخال اسم صحيح';
                    msg.style.color = '#e74c3c';
                    return;
                }
                if (phone.length < 8) {
                    msg.textContent = '⚠️ يرجى إدخال رقم هاتف صحيح';
                    msg.style.color = '#e74c3c';
                    return;
                }
                
                // نجاح
                msg.textContent = '✅ تم استلام طلبك! سنتواصل معك خلال ساعة';
                msg.style.color = '#27ae60';
                form.reset();
                
                setTimeout(() => { msg.textContent = ''; }, 5000);
            });
        }
    });