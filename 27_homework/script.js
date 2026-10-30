const initSlider = ({
    root,
    interval = 5000,
    startAutoplay = true
}) => {
    const viewport = root.querySelector('#sliderViewport');
    const slides = Array.from(root.querySelectorAll('.slide'));
    const prevButton = root.querySelector('#prevButton');
    const nextButton = root.querySelector('#nextButton');
    const pauseButton = root.querySelector('#pauseButton');
    const indicatorsContainer = root.querySelector('#indicators');
    const currentSlideLabel = root.querySelector('#currentSlide');
    const totalSlidesLabel = root.querySelector('#totalSlides');
    const autoplayStatus = root.querySelector('#autoplayStatus');

    if (!viewport || slides.length === 0) {
        return {
            destroy() {},
            next() {},
            previous() {},
            goTo() {},
            pause() {},
            play() {}
        };
    }

    let currentIndex = 0;
    let timerId = null;
    let isPlaying = false;
    let pointerStartX = null;
    let pointerStartY = null;
    let isDragging = false;

    const formatNumber = (number) => String(number).padStart(2, '0');

    const renderIndicators = () => {
        indicatorsContainer.replaceChildren();

        slides.forEach((slide, index) => {
            const indicator = document.createElement('button');
            indicator.type = 'button';
            indicator.className = 'indicator';
            indicator.setAttribute('aria-label', `Перейти до слайда ${index + 1}`);
            indicator.setAttribute('aria-current', String(index === currentIndex));

            indicator.addEventListener('click', () => goTo(index));
            indicatorsContainer.append(indicator);
        });
    };

    const render = () => {
        slides.forEach((slide, index) => {
            const active = index === currentIndex;
            slide.classList.toggle('slide--active', active);
            slide.setAttribute('aria-hidden', String(!active));
        });

        Array.from(indicatorsContainer.children).forEach((indicator, index) => {
            indicator.setAttribute('aria-current', String(index === currentIndex));
        });

        currentSlideLabel.textContent = formatNumber(currentIndex + 1);
        totalSlidesLabel.textContent = formatNumber(slides.length);
    };

    const goTo = (index) => {
        currentIndex = (index + slides.length) % slides.length;
        render();
    };

    const next = () => goTo(currentIndex + 1);
    const previous = () => goTo(currentIndex - 1);

    const updatePlaybackUI = () => {
        pauseButton.textContent = isPlaying ? 'Ⅱ' : '▶';
        pauseButton.setAttribute(
            'aria-label',
            isPlaying ? 'Призупинити автопрокрутку' : 'Відновити автопрокрутку'
        );
        autoplayStatus.classList.toggle('is-paused', !isPlaying);
        autoplayStatus.lastChild.textContent = isPlaying
            ? ' Автопрокрутка активна'
            : ' Автопрокрутка на паузі';
    };

    const pause = () => {
        if (timerId !== null) {
            window.clearInterval(timerId);
            timerId = null;
        }

        isPlaying = false;
        updatePlaybackUI();
    };

    const play = () => {
        if (isPlaying || slides.length < 2) return;

        isPlaying = true;
        timerId = window.setInterval(next, interval);
        updatePlaybackUI();
    };

    const togglePlayback = () => {
        if (isPlaying) {
            pause();
        } else {
            play();
        }
    };

    const onKeyDown = (event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;

        if (event.key === 'ArrowRight') {
            event.preventDefault();
            next();
        } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            previous();
        }
    };

    const onPointerDown = (event) => {
        if (event.pointerType === 'mouse' && event.button !== 0) return;

        pointerStartX = event.clientX;
        pointerStartY = event.clientY;
        isDragging = true;
    };

    const onPointerUp = (event) => {
        if (!isDragging || pointerStartX === null || pointerStartY === null) return;

        const deltaX = event.clientX - pointerStartX;
        const deltaY = event.clientY - pointerStartY;
        const threshold = 45;

        if (Math.abs(deltaX) >= threshold && Math.abs(deltaX) > Math.abs(deltaY)) {
            if (deltaX < 0) {
                next();
            } else {
                previous();
            }
        }

        pointerStartX = null;
        pointerStartY = null;
        isDragging = false;
    };

    const onPointerCancel = () => {
        pointerStartX = null;
        pointerStartY = null;
        isDragging = false;
    };

    const onVisibilityChange = () => {
        if (document.hidden && isPlaying) {
            pause();
        }
    };

    const onMouseEnter = () => {
        if (isPlaying) {
            pause();
            viewport.dataset.resumeAfterHover = 'true';
        }
    };

    const onMouseLeave = () => {
        if (viewport.dataset.resumeAfterHover === 'true') {
            delete viewport.dataset.resumeAfterHover;
            play();
        }
    };

    prevButton.addEventListener('click', previous);
    nextButton.addEventListener('click', next);
    pauseButton.addEventListener('click', togglePlayback);
    viewport.addEventListener('keydown', onKeyDown);
    viewport.addEventListener('pointerdown', onPointerDown);
    viewport.addEventListener('pointerup', onPointerUp);
    viewport.addEventListener('pointercancel', onPointerCancel);
    viewport.addEventListener('pointerleave', onPointerCancel);
    viewport.addEventListener('mouseenter', onMouseEnter);
    viewport.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('visibilitychange', onVisibilityChange);

    renderIndicators();
    render();

    if (startAutoplay) {
        play();
    } else {
        updatePlaybackUI();
    }

    return {
        next,
        previous,
        goTo,
        pause,
        play,
        destroy() {
            pause();
            prevButton.removeEventListener('click', previous);
            nextButton.removeEventListener('click', next);
            pauseButton.removeEventListener('click', togglePlayback);
            viewport.removeEventListener('keydown', onKeyDown);
            viewport.removeEventListener('pointerdown', onPointerDown);
            viewport.removeEventListener('pointerup', onPointerUp);
            viewport.removeEventListener('pointercancel', onPointerCancel);
            viewport.removeEventListener('pointerleave', onPointerCancel);
            viewport.removeEventListener('mouseenter', onMouseEnter);
            viewport.removeEventListener('mouseleave', onMouseLeave);
            document.removeEventListener('visibilitychange', onVisibilityChange);
        }
    };
};

const sliderElement = document.querySelector('.slider');

if (sliderElement) {
    initSlider({
        root: sliderElement,
        interval: 5000,
        startAutoplay: true
    });
}
