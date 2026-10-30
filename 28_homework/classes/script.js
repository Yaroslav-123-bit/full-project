// ДЗ 28.1 — реалізація на класах.
// TouchSlider успадковує BaseSlider та перевизначає/доповнює його поведінку.

const SLIDES = [
  {
    title: "Знайди свій горизонт", tag: "01 / ПРИРОДА",
    description: "Відкривай місця, де хочеться зупинитися й просто дивитися.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85",
    alt: "Гірський краєвид під час заходу сонця"
  },
  {
    title: "Ближче до зірок", tag: "02 / НІЧНЕ НЕБО",
    description: "Іноді найкращі історії починаються далеко від міського шуму.",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1800&q=85",
    alt: "Зоряне небо над гірською вершиною"
  },
  {
    title: "Зроби паузу", tag: "03 / СПОКІЙ",
    description: "Зміни темп, вдихни на повні груди та насолоджуйся моментом.",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1800&q=85",
    alt: "Озеро серед зелених гір"
  },
  {
    title: "Вирушай назустріч новому", tag: "04 / ПРИГОДИ",
    description: "Кожна подорож починається з маленького кроку.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1800&q=85",
    alt: "Гірське озеро та сонячне світло"
  }
];

const DEFAULT_CONFIG = {
  interval: 5000,
  autoplay: true,
  showIndicators: true,
  pauseOnHover: true,
  keyboard: true,
  swipe: true,
  swipeThreshold: 45,
  resumeAfterHover: true
};

class BaseSlider {
  constructor(root, slides, config = {}) {
    this.root = root;
    this.slidesData = slides;
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.index = 0;
    this.timer = null;
    this.isPlaying = false;
    this.resumeAfterHover = false;
    this.startX = null;
    this.startY = null;
    this.dragging = false;
    this._build();
    this._bind();
    this.goTo(0);
    if (this.config.autoplay) this.play();
    else this._updatePlaybackUI();
  }

  _build() {
    this.root.innerHTML = `
      <div class="slider__viewport" data-viewport tabindex="0" aria-roledescription="carousel" aria-label="Слайди"></div>
      <div class="slider__top-controls">
        <span class="status" data-status aria-live="polite"><span class="status__dot"></span><span data-status-text>Автопрокрутка на паузі</span></span>
        <button class="icon-button" data-toggle type="button" aria-label="Відновити автопрокрутку">▶</button>
      </div>
      <button class="nav-button nav-button--prev" data-prev type="button" aria-label="Попередній слайд">‹</button>
      <button class="nav-button nav-button--next" data-next type="button" aria-label="Наступний слайд">›</button>
      <div class="slider__bottom">
        <div class="slide-counter" aria-live="polite"><span data-current>01</span><span class="slide-counter__divider">/</span><span data-total>01</span></div>
        <div class="indicators" data-indicators aria-label="Вибір слайда"></div>
        <span class="hint">← → для навігації</span>
      </div>`;
    this.viewport = this.root.querySelector("[data-viewport]");
    this.status = this.root.querySelector("[data-status]");
    this.statusText = this.root.querySelector("[data-status-text]");
    this.toggleButton = this.root.querySelector("[data-toggle]");
    this.prevButton = this.root.querySelector("[data-prev]");
    this.nextButton = this.root.querySelector("[data-next]");
    this.indicators = this.root.querySelector("[data-indicators]");
    this.currentLabel = this.root.querySelector("[data-current]");
    this.totalLabel = this.root.querySelector("[data-total]");
    this.slideNodes = this.slidesData.map((slide, i) => {
      const article = document.createElement("article");
      article.className = "slide";
      article.setAttribute("aria-hidden", "true");
      article.innerHTML = `
        <img src="${slide.image}" alt="${slide.alt}" draggable="false">
        <div class="slide__shade"></div>
        <div class="slide__content">
          <span class="slide__tag">${slide.tag}</span>
          <h2>${slide.title}</h2><p>${slide.description}</p>
        </div>`;
      this.viewport.append(article);
      if (this.config.showIndicators) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "indicator";
        dot.setAttribute("aria-label", `Перейти до слайда ${i + 1}`);
        dot.setAttribute("aria-current", "false");
        dot.addEventListener("click", () => this.goTo(i));
        this.indicators.append(dot);
      }
      return article;
    });
    if (!this.config.showIndicators) this.indicators.hidden = true;
    this.totalLabel.textContent = String(this.slidesData.length).padStart(2, "0");
  }

  _bind() {
    this._onNext = () => this.next();
    this._onPrevious = () => this.previous();
    this._onToggle = () => this.isPlaying ? this.pause() : this.play();
    this._onKeyDown = (event) => {
      if (!this.config.keyboard || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowRight") { event.preventDefault(); this.next(); }
      if (event.key === "ArrowLeft") { event.preventDefault(); this.previous(); }
    };
    this._onEnter = () => {
      if (this.config.pauseOnHover && this.isPlaying) {
        this.resumeAfterHover = true;
        this.pause();
      }
    };
    this._onLeave = () => {
      if (this.config.resumeAfterHover && this.resumeAfterHover) {
        this.resumeAfterHover = false;
        this.play();
      }
    };
    this._onVisibility = () => { if (document.hidden && this.isPlaying) this.pause(); };
    this.prevButton.addEventListener("click", this._onPrevious);
    this.nextButton.addEventListener("click", this._onNext);
    this.toggleButton.addEventListener("click", this._onToggle);
    this.viewport.addEventListener("keydown", this._onKeyDown);
    this.viewport.addEventListener("mouseenter", this._onEnter);
    this.viewport.addEventListener("mouseleave", this._onLeave);
    document.addEventListener("visibilitychange", this._onVisibility);
  }

  next() { this.goTo(this.index + 1); }
  previous() { this.goTo(this.index - 1); }

  goTo(index) {
    if (!this.slideNodes.length) return;
    this.index = (index + this.slideNodes.length) % this.slideNodes.length;
    this.slideNodes.forEach((slide, i) => {
      const active = i === this.index;
      slide.classList.toggle("slide--active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });
    Array.from(this.indicators.children).forEach((dot, i) => dot.setAttribute("aria-current", String(i === this.index)));
    this.currentLabel.textContent = String(this.index + 1).padStart(2, "0");
  }

  _updatePlaybackUI() {
    this.toggleButton.textContent = this.isPlaying ? "Ⅱ" : "▶";
    this.toggleButton.setAttribute("aria-label", this.isPlaying ? "Призупинити автопрокрутку" : "Відновити автопрокрутку");
    this.status.classList.toggle("is-paused", !this.isPlaying);
    this.statusText.textContent = this.isPlaying ? "Автопрокрутка активна" : "Автопрокрутка на паузі";
  }

  play() {
    if (this.isPlaying || this.slidesData.length < 2 || this.config.interval <= 0) return;
    this.isPlaying = true;
    this.timer = window.setInterval(() => this.next(), this.config.interval);
    this._updatePlaybackUI();
  }

  pause() {
    if (this.timer !== null) window.clearInterval(this.timer);
    this.timer = null;
    this.isPlaying = false;
    this._updatePlaybackUI();
  }

  destroy() {
    this.pause();
    this.prevButton.removeEventListener("click", this._onPrevious);
    this.nextButton.removeEventListener("click", this._onNext);
    this.toggleButton.removeEventListener("click", this._onToggle);
    this.viewport.removeEventListener("keydown", this._onKeyDown);
    this.viewport.removeEventListener("mouseenter", this._onEnter);
    this.viewport.removeEventListener("mouseleave", this._onLeave);
    document.removeEventListener("visibilitychange", this._onVisibility);
  }
}

// Клас-нащадок додає підтримку touch та drag через Pointer Events.
class TouchSlider extends BaseSlider {
  constructor(root, slides, config = {}) {
    super(root, slides, config);
    this._bindTouch();
  }

  _bindTouch() {
    if (!this.config.swipe) return;
    this._onPointerDown = (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      this.startX = event.clientX;
      this.startY = event.clientY;
      this.dragging = true;
      if (this.viewport.setPointerCapture) {
        try { this.viewport.setPointerCapture(event.pointerId); } catch (_) {}
      }
    };
    this._onPointerUp = (event) => {
      if (!this.dragging || this.startX === null) return;
      const dx = event.clientX - this.startX;
      const dy = event.clientY - this.startY;
      if (Math.abs(dx) >= this.config.swipeThreshold && Math.abs(dx) > Math.abs(dy)) {
        dx < 0 ? this.next() : this.previous();
      }
      this.dragging = false;
      this.startX = null;
      this.startY = null;
    };
    this._onPointerCancel = () => {
      this.dragging = false;
      this.startX = null;
      this.startY = null;
    };
    this.viewport.addEventListener("pointerdown", this._onPointerDown);
    this.viewport.addEventListener("pointerup", this._onPointerUp);
    this.viewport.addEventListener("pointercancel", this._onPointerCancel);
  }

  destroy() {
    if (this._onPointerDown) this.viewport.removeEventListener("pointerdown", this._onPointerDown);
    if (this._onPointerUp) this.viewport.removeEventListener("pointerup", this._onPointerUp);
    if (this._onPointerCancel) this.viewport.removeEventListener("pointercancel", this._onPointerCancel);
    super.destroy();
  }
}

// Налаштування можна змінювати без редагування логіки класу.
const sliderConfig = {
  interval: 5000,
  autoplay: true,
  showIndicators: true,
  pauseOnHover: true,
  keyboard: true,
  swipe: true,
  swipeThreshold: 45,
  resumeAfterHover: true
};
const root = document.querySelector("[data-slider]");
if (root) window.travelSlider = new TouchSlider(root, SLIDES, sliderConfig);
