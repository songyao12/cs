// 顺通国际运输官网 - 超现代高级JavaScript功能文件

// 等待页面完全加载后执行
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== 高级导航栏滚动效果 =====
    const navbar = document.querySelector('.navbar');
    const backToTopBtn = document.getElementById('backToTop');
    
    // 使用节流函数优化滚动性能
    const throttledScroll = throttle(function() {
        const scrollY = window.scrollY;
        
        // 导航栏滚动效果 - 更平滑的过渡
        if (scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(30px)';
            navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
            navbar.style.borderBottom = '1px solid rgba(226, 232, 240, 0.3)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.8)';
            navbar.style.backdropFilter = 'blur(30px)';
            navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            navbar.style.borderBottom = '1px solid rgba(226, 232, 240, 0.3)';
        }
        
        // 返回顶部按钮显示/隐藏 - 添加动画效果
        if (scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
        
        // 视差滚动效果
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            const parallaxSpeed = scrollY * 0.5;
            heroSection.style.transform = `translateY(${parallaxSpeed}px)`;
        }
        
    }, 16); // 60fps
    
    // 监听页面滚动事件
    window.addEventListener('scroll', throttledScroll);
    
    // ===== 高级返回顶部按钮功能 =====
    backToTopBtn.addEventListener('click', function() {
        // 添加点击动画效果
        this.style.transform = 'scale(0.9)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
        
        // 平滑滚动到页面顶部
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ===== 智能导航菜单高亮功能 =====
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    // 使用Intersection Observer API优化性能
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0
    };
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentSection = entry.target.getAttribute('id');
                
                // 更新导航菜单高亮状态
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${currentSection}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    // 观察所有section
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
    
    // ===== 高级平滑滚动到指定区域 =====
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // 计算目标位置（考虑固定导航栏的高度）
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight - 20;
                
                // 添加点击动画效果
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
                
                // 平滑滚动到目标位置
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // 在移动端自动关闭导航菜单
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                    bsCollapse.hide();
                }
            }
        });
    });
    
    // ===== 高级联系按钮点击统计和动画 =====
    const contactButtons = document.querySelectorAll('.contact-buttons .btn');
    
    contactButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 添加点击动画效果
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // 记录按钮点击事件
            const buttonText = this.textContent.trim();
            console.log(`用户点击了: ${buttonText}`);
            
            // 添加成功反馈动画
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check me-2"></i>正在跳转...';
            this.style.background = 'linear-gradient(135deg, #10b981, #34d399)';
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.background = '';
            }, 2000);
        });
    });
    
    // ===== 高级页面加载动画效果 =====
    function createAdvancedScrollAnimations() {
        const animatedElements = document.querySelectorAll('.feature-item, .service-item, .route-item, .news-item, .contact-item');
        
        const animationObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // 添加延迟动画效果
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0) scale(1)';
                        entry.target.style.filter = 'blur(0)';
                    }, index * 100);
                    
                    // 停止观察已动画的元素
                    animationObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        animatedElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(50px) scale(0.95)';
            element.style.filter = 'blur(5px)';
            element.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            animationObserver.observe(element);
        });
    }
    
    // 启动高级滚动动画
    createAdvancedScrollAnimations();
    
    // ===== 高级数字计数动画效果 =====
    function createCounterAnimations() {
        const counterElements = document.querySelectorAll('.animate-number');
        
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.getAttribute('data-target'));
                    const duration = 2000; // 2秒动画
                    const startTime = performance.now();
                    
                    function updateCounter(currentTime) {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        
                        // 使用缓动函数
                        const easeOutCubic = 1 - Math.pow(1 - progress, 3);
                        const current = Math.floor(target * easeOutCubic);
                        
                        entry.target.textContent = current;
                        
                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        } else {
                            entry.target.textContent = target;
                        }
                    }
                    
                    requestAnimationFrame(updateCounter);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        counterElements.forEach(element => {
            counterObserver.observe(element);
        });
    }
    
    // 启动数字计数动画
    createCounterAnimations();
    
    // ===== 高级移动端触摸优化 =====
    if ('ontouchstart' in window) {
        // 为触摸设备优化点击效果
        const touchElements = document.querySelectorAll('.feature-item, .service-item, .route-item, .news-item, .contact-item, .btn');
        
        touchElements.forEach(element => {
            element.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.98)';
                this.style.transition = 'transform 0.1s ease';
            });
            
            element.addEventListener('touchend', function() {
                this.style.transform = '';
                this.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            });
            
            element.addEventListener('touchcancel', function() {
                this.style.transform = '';
                this.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            });
        });
    }
    
    // ===== 高级性能优化：懒加载图片 =====
    function createAdvancedLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    
                    // 添加加载动画
                    img.style.opacity = '0';
                    img.style.transition = 'opacity 0.5s ease';
                    
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    
                    img.onload = () => {
                        img.style.opacity = '1';
                    };
                    
                    imageObserver.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px',
            threshold: 0.01
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    // 启动高级图片懒加载
    createAdvancedLazyLoading();
    
    // ===== 高级鼠标跟随效果 =====
    function createMouseFollower() {
        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            background: linear-gradient(135deg, var(--primary-orange), var(--secondary-orange));
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            opacity: 0;
            transition: opacity 0.3s ease;
            mix-blend-mode: difference;
        `;
        document.body.appendChild(cursor);
        
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.opacity = '1';
        });
        
        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
        });
        
        // 平滑跟随动画
        function animateCursor() {
            cursorX += (mouseX - cursorX) * 0.1;
            cursorY += (mouseY - cursorY) * 0.1;
            
            cursor.style.left = cursorX - 10 + 'px';
            cursor.style.top = cursorY - 10 + 'px';
            
            requestAnimationFrame(animateCursor);
        }
        
        animateCursor();
    }
    
    // 启动鼠标跟随效果（仅在桌面端）
    if (window.innerWidth > 768) {
        createMouseFollower();
    }
    
    // ===== 高级错误处理和日志记录 =====
    window.addEventListener('error', function(e) {
        console.error('页面错误:', e.error);
        // 这里可以添加错误上报逻辑
    });
    
    // ===== 高级页面性能监控 =====
    window.addEventListener('load', function() {
        // 页面加载完成后的性能统计
        if ('performance' in window) {
            const perfData = performance.getEntriesByType('navigation')[0];
            const loadTime = perfData.loadEventEnd - perfData.loadEventStart;
            console.log('页面加载时间:', loadTime, 'ms');
            
            // 如果加载时间过长，显示优化提示
            if (loadTime > 3000) {
                console.warn('页面加载时间较长，建议优化资源');
            }
        }
        
        // 添加页面加载完成动画
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });
    
    // ===== 高级键盘导航支持 =====
    document.addEventListener('keydown', function(e) {
        // ESC键关闭移动端菜单
        if (e.key === 'Escape') {
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        }
        
        // 空格键滚动到下一个section
        if (e.key === ' ' && !e.target.matches('input, textarea')) {
            e.preventDefault();
            const currentSection = document.querySelector('section[id]:target');
            if (currentSection) {
                const nextSection = currentSection.nextElementSibling;
                if (nextSection && nextSection.id) {
                    nextSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        }
    });
    
    // ===== 初始化完成提示 =====
    console.log('🚀 顺通国际运输官网高级版本初始化完成！');
    console.log('✨ 已启用所有高级功能和动画效果');
    
});

// ===== 高级工具函数 =====

// 高级防抖函数：避免频繁调用，支持立即执行选项
function debounce(func, wait, immediate = false) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            timeout = null;
            if (!immediate) func(...args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func(...args);
    };
}

// 高级节流函数：限制函数调用频率，支持尾调用选项
function throttle(func, limit, options = {}) {
    let inThrottle;
    let lastFunc;
    let lastRan;
    
    return function() {
        const context = this;
        const args = arguments;
        
        if (!lastRan) {
            func.apply(context, args);
            lastRan = Date.now();
        } else {
            clearTimeout(lastFunc);
            lastFunc = setTimeout(function() {
                if ((Date.now() - lastRan) >= limit) {
                    func.apply(context, args);
                    lastRan = Date.now();
                }
            }, limit - (Date.now() - lastRan));
        }
    };
}

// 高级日期格式化函数
function formatDate(date, options = {}) {
    const defaultOptions = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    
    const finalOptions = { ...defaultOptions, ...options };
    return new Date(date).toLocaleDateString('zh-CN', finalOptions);
}

// 高级手机号验证函数
function validatePhone(phone) {
    const phoneRegex = /^1[3-9]\d{9}$/;
    return phoneRegex.test(phone);
}

// 高级邮箱验证函数
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// 高级Telegram链接打开函数
function openTelegram(username) {
    const telegramUrl = `https://t.me/${username}`;
    
    // 添加点击统计
    console.log(`打开Telegram: ${username}`);
    
    // 在新窗口打开
    const newWindow = window.open(telegramUrl, '_blank', 'noopener,noreferrer');
    
    // 检查是否成功打开
    if (!newWindow) {
        console.warn('无法打开新窗口，可能被浏览器阻止');
        // 备用方案：直接跳转
        window.location.href = telegramUrl;
    }
}

// 高级动画缓动函数
function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
}

function easeOutBounce(t) {
    if (t < 1 / 2.75) {
        return 7.5625 * t * t;
    } else if (t < 2 / 2.75) {
        return 7.5625 * (t -= 1.5 / 2.75) * t + 0.75;
    } else if (t < 2.5 / 2.75) {
        return 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375;
    } else {
        return 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
    }
}

// 高级随机数生成函数
function randomBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 高级颜色生成函数
function generateRandomColor() {
    const colors = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
        'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
    ];
    return colors[randomBetween(0, colors.length - 1)];
}

// 高级设备检测函数
function getDeviceInfo() {
    const userAgent = navigator.userAgent;
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);
    const isTablet = /iPad|Android(?=.*\bMobile\b)/i.test(userAgent);
    const isDesktop = !isMobile && !isTablet;
    
    return {
        isMobile,
        isTablet,
        isDesktop,
        userAgent,
        screenWidth: window.screen.width,
        screenHeight: window.screen.height,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight
    };
}

// 高级性能监控函数
function getPerformanceMetrics() {
    if (!('performance' in window)) {
        return null;
    }
    
    const navigation = performance.getEntriesByType('navigation')[0];
    const paint = performance.getEntriesByType('paint');
    
    return {
        // 页面加载时间
        loadTime: navigation.loadEventEnd - navigation.loadEventStart,
        // DOM构建时间
        domContentLoaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
        // 首次内容绘制
        firstPaint: paint.find(entry => entry.name === 'first-paint')?.startTime || 0,
        // 首次有意义内容绘制
        firstContentfulPaint: paint.find(entry => entry.name === 'first-contentful-paint')?.startTime || 0,
        // 总阻塞时间
        totalBlockingTime: navigation.loadEventEnd - navigation.fetchStart
    };
}

// 高级本地存储函数
function setLocalStorage(key, value, expiration = null) {
    const data = {
        value,
        timestamp: Date.now(),
        expiration: expiration ? Date.now() + expiration : null
    };
    
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('无法保存到本地存储:', error);
        return false;
    }
}

function getLocalStorage(key) {
    try {
        const data = localStorage.getItem(key);
        if (!data) return null;
        
        const parsed = JSON.parse(data);
        
        // 检查是否过期
        if (parsed.expiration && Date.now() > parsed.expiration) {
            localStorage.removeItem(key);
            return null;
        }
        
        return parsed.value;
    } catch (error) {
        console.error('无法从本地存储读取:', error);
        return null;
    }
}

// 高级错误处理函数
function handleError(error, context = '') {
    const errorInfo = {
        message: error.message,
        stack: error.stack,
        context,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        url: window.location.href
    };
    
    console.error('错误详情:', errorInfo);
    
    // 这里可以添加错误上报逻辑
    // 例如：发送到错误监控服务
    
    return errorInfo;
}

// 高级URL参数解析函数
function getUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const result = {};
    
    for (const [key, value] of params) {
        result[key] = value;
    }
    
    return result;
}

// 高级滚动到元素函数
function scrollToElement(element, offset = 0, behavior = 'smooth') {
    if (!element) return;
    
    const elementPosition = element.offsetTop - offset;
    
    window.scrollTo({
        top: elementPosition,
        behavior
    });
}

// 高级元素可见性检测函数
function isElementVisible(element) {
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    const windowWidth = window.innerWidth || document.documentElement.clientWidth;
    
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= windowHeight &&
        rect.right <= windowWidth
    );
}

// 高级复制到剪贴板函数
async function copyToClipboard(text) {
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return true;
        } else {
            // 备用方案
            const textArea = document.createElement('textarea');
            textArea.value = text;
            textArea.style.position = 'fixed';
            textArea.style.left = '-999999px';
            textArea.style.top = '-999999px';
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            
            const result = document.execCommand('copy');
            document.body.removeChild(textArea);
            return result;
        }
    } catch (error) {
        console.error('复制失败:', error);
        return false;
    }
}
