// Carousel de Depoimentos
class TestimonialCarousel {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        
        this.track = document.getElementById('carousel-track');
        this.prevBtn = document.getElementById('carousel-prev');
        this.nextBtn = document.getElementById('carousel-next');
        
        this.currentIndex = 0;
        this.autoplayInterval = null;
        this.isPaused = false;
        
        this.init();
    }
    
    init() {
        this.renderTestimonials();
        this.setupEventListeners();
        this.startAutoplay();
    }
    
    renderTestimonials() {
        if (!testimonials || testimonials.length === 0) return;
        
        this.track.innerHTML = testimonials.map(testimonial => `
            <div class="testimonial-card">
                <div class="testimonial-image">
                    <img src="${testimonial.image}" alt="${testimonial.name}">
                </div>
                <p class="testimonial-text">"${testimonial.text}"</p>
                <h4 class="testimonial-name">${testimonial.name}</h4>
                <p class="testimonial-position">${testimonial.position}</p>
            </div>
        `).join('');
        
        this.updateCarousel();
    }
    
    setupEventListeners() {
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prev());
        }
        
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.next());
        }
        
        // Pause ao hover
        if (this.container) {
            this.container.addEventListener('mouseenter', () => {
                this.isPaused = true;
            });
            
            this.container.addEventListener('mouseleave', () => {
                this.isPaused = false;
            });
        }
        
        // Responsividade
        window.addEventListener('resize', () => this.updateCarousel());
    }
    
    getSlidesVisible() {
        const width = window.innerWidth;
        if (width < 768) return 1;
        if (width < 1024) return 2;
        return 3;
    }
    
    next() {
        const slidesVisible = this.getSlidesVisible();
        const maxIndex = Math.max(0, testimonials.length - slidesVisible);
        
        this.currentIndex = (this.currentIndex + 1) % (maxIndex + 1);
        this.updateCarousel();
    }
    
    prev() {
        const slidesVisible = this.getSlidesVisible();
        const maxIndex = Math.max(0, testimonials.length - slidesVisible);
        
        this.currentIndex = this.currentIndex === 0 ? maxIndex : this.currentIndex - 1;
        this.updateCarousel();
    }
    
    updateCarousel() {
        if (!this.track) return;
        
        const slidesVisible = this.getSlidesVisible();
        const slideWidth = 100 / slidesVisible;
        const gap = 1.5; // rem - corresponds to --spacing-lg
        
        // Calculate transform considering the gap
        const transform = -(this.currentIndex * (slideWidth + (gap / slidesVisible)));
        
        this.track.style.transform = `translateX(${transform}%)`;
    }
    
    startAutoplay() {
        this.autoplayInterval = setInterval(() => {
            if (!this.isPaused) {
                this.next();
            }
        }, 5000);
    }
    
    stopAutoplay() {
        if (this.autoplayInterval) {
            clearInterval(this.autoplayInterval);
        }
    }
}

// Inicializar carousel quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('testimonials-carousel')) {
        new TestimonialCarousel('testimonials-carousel');
    }
});
