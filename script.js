document.addEventListener('DOMContentLoaded', () => {
    const slidesData = [
        {
            id: 1,
            image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
            title: "Premium Collection",
            subtitle: "Luxury Fashion Redefined",
            description: "Discover our exclusive range of premium clothing designed for the modern lifestyle",
            buttonText: "Shop Collection",
            badge: "New Arrival"
        },
        {
            id: 2,
            image: "https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80",
            title: "Seasonal Sale",
            subtitle: "Up to 50% Off",
            description: "Limited time offer on selected premium items. Elevate your wardrobe today",
            buttonText: "Shop Sale",
            badge: "Limited Time"
        },
        {
            id: 3,
            image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
            title: "Ethnic Elegance",
            subtitle: "Traditional Meets Modern",
            description: "Celebrate culture with our handcrafted ethnic wear collection",
            buttonText: "Explore Now",
            badge: "Exclusive"
        }
    ];

    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicators = document.querySelectorAll('.indicator');
    const progressBar = document.querySelector('.progress-bar-fill');
    const currentSlideNumberSpan = document.querySelector('.current-slide-number');
    const totalSlidesNumberSpan = document.querySelector('.total-slides-number');
    
    let currentSlide = 0;
    let isAnimating = false;
    let slideTimer;

    const transitionDuration = 1000; // Match CSS transition duration

    function updateSlider(newIndex) {
        if (isAnimating) return;
        isAnimating = true;

        // Reset all classes
        slides.forEach(slide => {
            slide.classList.remove('active', 'prev', 'next');
        });

        // Set the active, prev, and next classes
        const numSlides = slides.length;
        const prevIndex = (newIndex - 1 + numSlides) % numSlides;
        const nextIndex = (newIndex + 1) % numSlides;

        slides[newIndex].classList.add('active');
        slides[prevIndex].classList.add('prev');
        slides[nextIndex].classList.add('next');

        // Update indicators
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === newIndex);
        });

        // Update progress bar
        progressBar.style.width = `${((newIndex + 1) / numSlides) * 100}%`;

        // Update slide counter
        currentSlideNumberSpan.textContent = String(newIndex + 1).padStart(2, '0');
        totalSlidesNumberSpan.textContent = String(numSlides).padStart(2, '0');

        currentSlide = newIndex;

        // Re-enable controls after transition
        setTimeout(() => {
            isAnimating = false;
        }, transitionDuration);
    }

    function nextSlide() {
        let newIndex = (currentSlide + 1) % slides.length;
        updateSlider(newIndex);
        resetAutoPlay();
    }

    function prevSlide() {
        let newIndex = (currentSlide - 1 + slides.length) % slides.length;
        updateSlider(newIndex);
        resetAutoPlay();
    }

    function goToSlide(index) {
        updateSlider(index);
        resetAutoPlay();
    }

    function startAutoPlay() {
        slideTimer = setInterval(nextSlide, 5000);
    }

    function resetAutoPlay() {
        clearInterval(slideTimer);
        startAutoPlay();
    }

    // Event Listeners
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            goToSlide(index);
        });
    });

    // Initial setup
    updateSlider(0);
    startAutoPlay();
});