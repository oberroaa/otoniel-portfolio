import { useState } from 'react';

const Carousel = ({ slides = [], prevLabel = 'Previous', nextLabel = 'Next' }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    if (!slides || slides.length === 0) return null;

    const safeIndex = currentIndex % slides.length;

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
    };

    const activeSlide = slides[safeIndex];
    const activeTitle = typeof activeSlide === 'string' ? '' : activeSlide.title;

    return (
        <div className="carousel-container">
            <div className="carousel-inner" style={{ transform: `translateX(-${safeIndex * 100}%)` }}>
                {slides.map((slide, index) => {
                    const src = typeof slide === 'string' ? slide : slide.image;
                    const alt = typeof slide === 'string' ? `Slide ${index + 1}` : slide.title;
                    return (
                        <div key={src + index} className="carousel-slide">
                            <img src={src} alt={alt} loading={index === 0 ? 'eager' : 'lazy'} />
                        </div>
                    );
                })}
            </div>

            {activeTitle && (
                <div className="carousel-caption">
                    <span className="carousel-caption-title">{activeTitle}</span>
                    <span className="carousel-caption-count">
                        {safeIndex + 1} / {slides.length}
                    </span>
                </div>
            )}

            <button
                type="button"
                className="carousel-btn prev"
                onClick={prevSlide}
                aria-label={prevLabel}
                title={prevLabel}
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
            </button>
            <button
                type="button"
                className="carousel-btn next"
                onClick={nextSlide}
                aria-label={nextLabel}
                title={nextLabel}
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
            </button>

            <div className="carousel-dots">
                {slides.map((slide, index) => {
                    const label = typeof slide === 'string' ? `Slide ${index + 1}` : slide.title;
                    return (
                        <button
                            type="button"
                            key={index}
                            className={`dot ${index === safeIndex ? 'active' : ''}`}
                            onClick={() => setCurrentIndex(index)}
                            aria-label={label}
                            title={label}
                        />
                    );
                })}
            </div>
        </div>
    );
};

export default Carousel;
