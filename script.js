
document.addEventListener('DOMContentLoaded', function() {

    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav');
    
    if (burger && nav) {
        burger.addEventListener('click', function() {
            burger.classList.toggle('burger--active');
            nav.classList.toggle('nav--active');
            document.body.classList.toggle('no-scroll');
            
            const lines = burger.querySelectorAll('.burger__line');
            if (burger.classList.contains('burger--active')) {
                lines[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                lines[1].style.opacity = '0';
                lines[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            } else {
                lines[0].style.transform = 'rotate(0) translate(0, 0)';
                lines[1].style.opacity = '1';
                lines[2].style.transform = 'rotate(0) translate(0, 0)';
            }
        });
        
        nav.querySelectorAll('.nav__link').forEach(link => {
            link.addEventListener('click', function() {
                burger.classList.remove('burger--active');
                nav.classList.remove('nav--active');
                document.body.classList.remove('no-scroll');
                const lines = burger.querySelectorAll('.burger__line');
                lines[0].style.transform = 'rotate(0) translate(0, 0)';
                lines[1].style.opacity = '1';
                lines[2].style.transform = 'rotate(0) translate(0, 0)';
            });
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                window.scrollTo({
                    top: target.getBoundingClientRect().top + window.pageYOffset - headerHeight,
                    behavior: 'smooth'
                });
            }
        });
    });

    let lastScrollTop = 0;
    const header = document.querySelector('.header');
    let isHeaderHidden = false;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        header.classList.toggle('scrolled', scrollTop > 50);
        
        if (scrollTop > lastScrollTop && scrollTop > 300 && !isHeaderHidden) {
            header.style.transform = 'translateY(-100%)';
            isHeaderHidden = true;
        } else if (scrollTop < lastScrollTop && isHeaderHidden) {
            header.style.transform = 'translateY(0)';
            isHeaderHidden = false;
        }
        lastScrollTop = scrollTop;
    });

    const sliderTrack = document.querySelector('.hero__slider-track');
    if (sliderTrack) {
        const slider = document.querySelector('.hero__slider');
        if (slider) {
            slider.addEventListener('mouseenter', () => sliderTrack.style.animationPlayState = 'paused');
            slider.addEventListener('mouseleave', () => sliderTrack.style.animationPlayState = 'running');
        }
    }

    const portfolioItems = document.querySelectorAll('.portfolio__item');
    function animatePortfolio() {
        portfolioItems.forEach((item, index) => {
            if (item.getBoundingClientRect().top < window.innerHeight * 0.9) {
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translate(0, 0) rotate(0deg)';
                }, index * 150);
            }
        });
    }
    
    portfolioItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transition = 'all 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        if (index % 4 === 0) item.style.transform = 'translateX(-100px) rotate(-3deg)';
        else if (index % 4 === 1) item.style.transform = 'translateX(100px) rotate(3deg)';
        else if (index % 4 === 2) item.style.transform = 'translateY(80px)';
        else item.style.transform = 'translateY(-80px)';
    });
    setTimeout(animatePortfolio, 300);
    window.addEventListener('scroll', animatePortfolio);

    const serviceCards = document.querySelectorAll('.service-card');
    function animateServices() {
        serviceCards.forEach((card, index) => {
            if (card.getBoundingClientRect().top < window.innerHeight * 0.9) {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 150);
            }
        });
    }
    serviceCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'all 0.7s ease';
    });
    setTimeout(animateServices, 300);
    window.addEventListener('scroll', animateServices);

    const processSteps = document.querySelectorAll('.process__step');
    processSteps.forEach(step => {
        step.addEventListener('click', function() {
            processSteps.forEach(s => s.classList.remove('active'));
            this.classList.add('active');
        });
    });
    function animateSteps() {
        processSteps.forEach((step, index) => {
            if (step.getBoundingClientRect().top < window.innerHeight * 0.7) {
                setTimeout(() => {
                    step.style.opacity = '1';
                    step.style.transform = 'translateY(0)';
                }, index * 200);
            }
        });
    }
    processSteps.forEach(step => {
        step.style.opacity = '0';
        step.style.transform = 'translateY(30px)';
        step.style.transition = 'all 0.6s ease';
    });
    setTimeout(animateSteps, 300);
    window.addEventListener('scroll', animateSteps);
    
});


window.addEventListener('load', function() {
   
    var heroImg = document.querySelector('.project-detail__hero img');
    var galleryImgs = document.querySelectorAll('.project-detail__gallery-item img');
    
    if (!heroImg && galleryImgs.length === 0) return; 
    
    // Собираем все фото
    var allPhotos = [];
    if (heroImg) allPhotos.push(heroImg.src);
    galleryImgs.forEach(function(img) {
        allPhotos.push(img.src);
    });
    
    var currentIndex = 0;
    var lightboxOpen = false;
    
    function openLightbox(index) {
        if (lightboxOpen) return;
        lightboxOpen = true;
        currentIndex = index;
        
        var lb = document.createElement('div');
        lb.className = 'lightbox';
        lb.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.95);display:flex;align-items:center;justify-content:center;z-index:9999;';
        
        var content = document.createElement('div');
        content.style.cssText = 'position:relative;max-width:90%;max-height:90%;display:flex;align-items:center;justify-content:center;';
        
        var closeBtn = document.createElement('span');
        closeBtn.innerHTML = '&times;';
        closeBtn.style.cssText = 'position:absolute;top:-50px;right:0;color:white;font-size:40px;cursor:pointer;width:50px;height:50px;display:flex;align-items:center;justify-content:center;z-index:10;';
        
        var prevBtn = document.createElement('span');
        prevBtn.innerHTML = '‹';
        prevBtn.style.cssText = 'position:absolute;left:10px;top:50%;transform:translateY(-50%);color:white;font-size:60px;cursor:pointer;width:50px;height:50px;display:flex;align-items:center;justify-content:center;z-index:10;user-select:none;';
        
        var nextBtn = document.createElement('span');
        nextBtn.innerHTML = '›';
        nextBtn.style.cssText = 'position:absolute;right:10px;top:50%;transform:translateY(-50%);color:white;font-size:60px;cursor:pointer;width:50px;height:50px;display:flex;align-items:center;justify-content:center;z-index:10;user-select:none;';
        
        var counter = document.createElement('div');
        counter.style.cssText = 'position:absolute;bottom:-40px;left:50%;transform:translateX(-50%);color:white;font-size:14px;z-index:10;';
        
        var bigImg = document.createElement('img');
        bigImg.style.cssText = 'max-width:100%;max-height:85vh;object-fit:contain;border-radius:8px;transition:opacity 0.3s ease;';
        
        content.appendChild(closeBtn);
        content.appendChild(prevBtn);
        content.appendChild(nextBtn);
        content.appendChild(bigImg);
        content.appendChild(counter);
        lb.appendChild(content);
        document.body.appendChild(lb);
        document.body.style.overflow = 'hidden';
        
        function updatePhoto() {
            bigImg.style.opacity = '0';
            setTimeout(function() {
                bigImg.src = allPhotos[currentIndex];
                counter.textContent = (currentIndex + 1) + ' / ' + allPhotos.length;
                bigImg.style.opacity = '1';
                prevBtn.style.display = currentIndex === 0 ? 'none' : 'flex';
                nextBtn.style.display = currentIndex === allPhotos.length - 1 ? 'none' : 'flex';
            }, 200);
        }
        
        updatePhoto();
        
        prevBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            if (currentIndex > 0) { currentIndex--; updatePhoto(); }
        });
        
        nextBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            if (currentIndex < allPhotos.length - 1) { currentIndex++; updatePhoto(); }
        });
        
        function close() {
            if (lb.parentNode) lb.remove();
            document.body.style.overflow = '';
            lightboxOpen = false;
            document.removeEventListener('keydown', keyHandler);
        }
        
        function keyHandler(e) {
            if (e.key === 'Escape') close();
            else if (e.key === 'ArrowLeft' && currentIndex > 0) { currentIndex--; updatePhoto(); }
            else if (e.key === 'ArrowRight' && currentIndex < allPhotos.length - 1) { currentIndex++; updatePhoto(); }
        }
        
        closeBtn.addEventListener('click', close);
        lb.addEventListener('click', function(e) { if (e.target === lb) close(); });
        document.addEventListener('keydown', keyHandler);
        
        var touchStartX = 0;
        lb.addEventListener('touchstart', function(e) { touchStartX = e.changedTouches[0].screenX; });
        lb.addEventListener('touchend', function(e) {
            var diff = touchStartX - e.changedTouches[0].screenX;
            if (Math.abs(diff) > 50) {
                if (diff > 0 && currentIndex < allPhotos.length - 1) { currentIndex++; updatePhoto(); }
                else if (diff < 0 && currentIndex > 0) { currentIndex--; updatePhoto(); }
            }
        });
    }

    if (heroImg) {
        var hero = document.querySelector('.project-detail__hero');
        hero.style.cursor = 'pointer';
        hero.addEventListener('click', function(e) {
            e.stopPropagation();
            openLightbox(0);
        });
    }

    var galleryItems = document.querySelectorAll('.project-detail__gallery-item');
    galleryItems.forEach(function(item, index) {
        item.style.cursor = 'pointer';
        item.addEventListener('click', function(e) {
            e.stopPropagation();
            openLightbox(heroImg ? index + 1 : index);
        });
    });

    var slides = document.querySelectorAll('.hero__slide');
    slides.forEach(function(slide) {
        slide.style.cursor = 'pointer';
        slide.addEventListener('click', function() {
            var img = this.querySelector('img');
            if (img) {
 
                var lb = document.createElement('div');
                lb.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.95);display:flex;align-items:center;justify-content:center;z-index:9999;';
                lb.innerHTML = '<span style="position:absolute;top:20px;right:30px;color:white;font-size:40px;cursor:pointer;z-index:10;">&times;</span><img src="' + img.src + '" style="max-width:90%;max-height:90vh;object-fit:contain;border-radius:8px;">';
                document.body.appendChild(lb);
                document.body.style.overflow = 'hidden';
                
                function close() {
                    lb.remove();
                    document.body.style.overflow = '';
                }
                lb.querySelector('span').addEventListener('click', close);
                lb.addEventListener('click', function(e) { if (e.target === lb) close(); });
                document.addEventListener('keydown', function(e) { if (e.key === 'Escape') close(); });
            }
        });
    });
    
    console.log('✅ Лайтбокс готов! Фото в ленте: ' + slides.length + ', фото в галерее: ' + allPhotos.length);
});