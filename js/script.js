const mainBlueSlider = new Swiper('.main-blue-slider-swiper', {
    direction: 'horizontal',

    navigation: {
        nextEl: '.main-blue-slider-next',
        prevEl: '.main-blue-slider-prev',
    },

});

const mainInNumbersSlider = new Swiper('.main-in-numbers-slider', {
    slidesPerView: 3,
    spaceBetween: 30,
    slidesPerGroup: 3,

    navigation: {
        nextEl: '.main-in-numbers-next',
        prevEl: '.main-in-numbers-prev',
    },

    pagination: {
        el: ".main-in-numbers-pagination",
    },
});

const mainChecksSlider = new Swiper('.main-checks-slider', {
    slidesPerView: 'auto',
    spaceBetween: 30,

    navigation: {
        nextEl: '.main-checks-slider-next',
        prevEl: '.main-checks-slider-prev',
    },

    pagination: {
        el: ".main-checks-pagination",
    },
});

const mainAuditSlider = new Swiper('.main-audit-slider-block', {
    direction: 'horizontal',

    navigation: {
        nextEl: '.main-audit-slider-next',
        prevEl: '.main-audit-slider-prev',
    },

    pagination: {
        el: ".main-audit-slider-pagination",
    },
});


// Слайдер новостей в сайдбаре
class NewsAsideSlider {
    constructor(selector) {
        this.slider = document.querySelector(selector);
        if (!this.slider) return;
        
        this.slides = this.slider.querySelectorAll('.news-aside-slider__slide');
        this.progressBars = this.slider.querySelectorAll('.news-aside-slider__progress-bar');
        this.progressFills = this.slider.querySelectorAll('.news-aside-slider__progress-fill');
        
        this.currentSlide = 0;
        this.totalSlides = this.slides.length;
        this.autoplayInterval = null;
        this.autoplayDelay = 7000; // 7 секунд
        
        this.init();
    }
    
    init() {
        // Обработчики для прогресс-полосок навигации
        this.progressBars.forEach((bar, index) => {
            bar.addEventListener('click', () => this.goToSlide(index));
        });
        
        // Запускаем автопрокрутку
        this.startAutoplay();
        
        // Останавливаем автопрокрутку при наведении
        this.slider.addEventListener('mouseenter', () => {
            this.stopAutoplay();
        });
        this.slider.addEventListener('mouseleave', () => {
            this.startAutoplay();
        });
    }
    
    goToSlide(index) {
        // Убираем активный класс с текущего слайда и прогресс-полоски
        this.slides[this.currentSlide].classList.remove('active');
        this.progressBars[this.currentSlide].classList.remove('active');
        
        // Сбрасываем анимацию прогресса для всех полосок
        this.progressFills.forEach(fill => {
            fill.style.animation = 'none';
            fill.style.width = '0';
        });
        
        // Устанавливаем новый активный слайд
        this.currentSlide = index;
        this.slides[this.currentSlide].classList.add('active');
        this.progressBars[this.currentSlide].classList.add('active');
        
        // Запускаем анимацию прогресса для нового слайда, если автопрокрутка активна
        if (this.autoplayInterval) {
            this.startProgressAnimation();
        }
    }
    
    nextSlide() {
        const nextIndex = (this.currentSlide + 1) % this.totalSlides;
        this.goToSlide(nextIndex);
    }
    
    prevSlide() {
        const prevIndex = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
        this.goToSlide(prevIndex);
    }
    
    
    startAutoplay() {
        this.stopAutoplay(); // Очищаем предыдущий интервал
        
        // Запускаем анимацию прогресса для текущего слайда
        this.startProgressAnimation();
        
        this.autoplayInterval = setInterval(() => {
            this.nextSlide();
        }, this.autoplayDelay);
    }
    
    startProgressAnimation() {
        // Сбрасываем анимацию для текущей полоски
        const currentFill = this.progressFills[this.currentSlide];
        currentFill.style.animation = 'none';
        currentFill.style.width = '0';
        
        // Запускаем анимацию с небольшой задержкой для корректного сброса
        setTimeout(() => {
            currentFill.style.animation = 'progressFill 7s linear forwards';
        }, 10);
    }
    
    stopAutoplay() {
        if (this.autoplayInterval) {
            clearInterval(this.autoplayInterval);
            this.autoplayInterval = null;
        }
        
        // Останавливаем анимацию прогресса
        this.progressFills.forEach(fill => {
            fill.style.animationPlayState = 'paused';
        });
    }
    
    resumeAutoplay() {
        // Возобновляем анимацию прогресса
        this.progressFills.forEach(fill => {
            fill.style.animationPlayState = 'running';
        });
    }
}



// Класс для асинхронной прокрутки в пределах блока
class AsyncScroll {
    constructor() {
        this.aside = document.querySelector('.main-page__aside');
        this.content = document.querySelector('.main-page__content');
        this.mainPage = document.querySelector('.main-page');
        
        if (!this.aside || !this.content || !this.mainPage) return;

        this.slowFactor = 0.1;

        this.ticking = false;
        this.lastScrollY = 0;

        this.blockStart = 0;
        this.blockEnd = 0;
        
        this.init();
    }
    
    init() {
        this.calculateBlockBounds();

        window.addEventListener('scroll', () => this.handleScroll(), { passive: true });

        window.addEventListener('resize', () => this.handleResize());
    }
    
    calculateBlockBounds() {
        const rect = this.mainPage.getBoundingClientRect();
        this.blockStart = window.pageYOffset + rect.top;
        this.blockEnd = this.blockStart + rect.height;
    }
    
    handleScroll() {
        if (!this.ticking) {
            requestAnimationFrame(() => this.updateAsidePosition());
            this.ticking = true;
        }
    }
    
    updateAsidePosition() {
        const scrollY = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollY >= this.blockStart && scrollY <= this.blockEnd) {
            const relativeScroll = scrollY - this.blockStart;

            const asideOffset = relativeScroll * this.slowFactor;

            this.aside.style.transform = `translateY(-${asideOffset}px)`;
        } else if (scrollY < this.blockStart) {
            this.aside.style.transform = 'translateY(0px)';
        } else if (scrollY > this.blockEnd) {
            const maxOffset = (this.blockEnd - this.blockStart) * this.slowFactor;
            this.aside.style.transform = `translateY(-${maxOffset}px)`;
        }
        
        this.lastScrollY = scrollY;
        this.ticking = false;
    }
    
    handleResize() {
        this.calculateBlockBounds();
    }
}

// Фильтр панель для FederalBudgetAudit
class FilterPanel {
    constructor() {
        this.filterItems = document.querySelectorAll('.filter-panel__item');
        this.init();
    }

    init() {
        this.filterItems.forEach((item, index) => {
            const list = item.querySelector('.filter-panel__list');
            const listItems = item.querySelectorAll('.filter-panel__list-item');

            // Обработчик клика по элементу фильтра
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleList(item, list);
            });

            // Обработчик клика по пункту списка
            listItems.forEach(listItem => {
                listItem.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.selectListItem(listItem, listItems, item);
                    this.closeAllLists();
                });
            });
        });

        // Один глобальный обработчик для закрытия при клике вне
        document.addEventListener('click', (e) => {
            this.closeAllLists();
        });
    }

    toggleList(item, list) {
        const isActive = item.classList.contains('active');
        this.closeAllLists();
        if (!isActive && list) {
            item.classList.add('active');
            list.style.display = 'flex';
        }
    }

    selectListItem(selectedItem, listItems, item) {
        listItems.forEach(li => li.classList.remove('active'));
        selectedItem.classList.add('active');
        const textElement = selectedItem.querySelector('.filter-panel__list-item-text');
        if (textElement && item) {
            const mainText = item.querySelector('.text');
            if (mainText) {
                mainText.textContent = textElement.textContent;
            }
        }
    }

    closeAllLists() {
        this.filterItems.forEach(item => {
            const list = item.querySelector('.filter-panel__list');
            item.classList.remove('active');
            if (list) {
                list.style.display = 'none';
            }
        });
    }
}

// Инициализируем слайдеры и асинхронную прокрутку
document.addEventListener('DOMContentLoaded', () => {
    new NewsAsideSlider('.news-aside-slider');
    new AsyncScroll();
    new FilterPanel();
});