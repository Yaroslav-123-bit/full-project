// ДЗ 28.1 — прототипи та наслідування.
// TouchSlider наслідує базову поведінку Slider і додає обробку жестів.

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

function Slider(root, slides, config) {
  this.root = root;
  this.slidesData = slides;
  this.config = Object.assign({}, DEFAULT_CONFIG, config);
  this.index = 0;
  this.timer = null;
  this.isPlaying = false;
  this.resumeAfterHover = false;
  this.startX = null;
  this.startY = null;
  this.dragging = false;
  this.handlers = {};
  this._build();
  this._bind();
  this.goTo(0);
  if (this.config.autoplay) this.play();
  else this._updatePlaybackUI();
}

// Базові методи знаходяться у прототипі, а не створюються для кожного екземпляра.
Slider.prototype._build = function () {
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
};

Slider.prototype._bind = function () {
  this.handlers.next = () => this.next();
  this.handlers.previous = () => this.previous();
  this.handlers.toggle = () => this.isPlaying ? this.pause() : this.play();
  this.handlers.keydown = (event) => {
    if (!this.config.keyboard || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowRight") { event.preventDefault(); this.next(); }
    if (event.key === "ArrowLeft") { event.preventDefault(); this.previous(); }
  };
  this.handlers.enter = () => {
    if (this.config.pauseOnHover && this.isPlaying) {
      this.resumeAfterHover = true;
      this.pause();
    }
  };
  this.handlers.leave = () => {
    if (this.config.resumeAfterHover && this.resumeAfterHover) {
      this.resumeAfterHover = false;
      this.play();
    }
  };
  this.handlers.visibility = () => { if (document.hidden && this.isPlaying) this.pause(); };
  this.prevButton.addEventListener("click", this.handlers.previous);
  this.nextButton.addEventListener("click", this.handlers.next);
  this.toggleButton.addEventListener("click", this.handlers.toggle);
  this.viewport.addEventListener("keydown", this.handlers.keydown);
  this.viewport.addEventListener("mouseenter", this.handlers.enter);
  this.viewport.addEventListener("mouseleave", this.handlers.leave);
  document.addEventListener("visibilitychange", this.handlers.visibility);
};

Slider.prototype.next = function () { this.goTo(this.index + 1); };
Slider.prototype.previous = function () { this.goTo(this.index - 1); };
Slider.prototype.goTo = function (index) {
  if (!this.slideNodes.length) return;
  this.index = (index + this.slideNodes.length) % this.slideNodes.length;
  this.slideNodes.forEach((slide, i) => {
    const active = i === this.index;
    slide.classList.toggle("slide--active", active);
    slide.setAttribute("aria-hidden", String(!active));
  });
  Array.from(this.indicators.children).forEach((dot, i) => dot.setAttribute("aria-current", String(i === this.index)));
  this.currentLabel.textContent = String(this.index + 1).padStart(2, "0");
};
Slider.prototype._updatePlaybackUI = function () {
  this.toggleButton.textContent = this.isPlaying ? "Ⅱ" : "▶";
  this.toggleButton.setAttribute("aria-label", this.isPlaying ? "Призупинити автопрокрутку" : "Відновити автопрокрутку");
  this.status.classList.toggle("is-paused", !this.isPlaying);
  this.statusText.textContent = this.isPlaying ? "Автопрокрутка активна" : "Автопрокрутка на паузі";
};
Slider.prototype.play = function () {
  if (this.isPlaying || this.slidesData.length < 2 || this.config.interval <= 0) return;
  this.isPlaying = true;
  this.timer = window.setInterval(() => this.next(), this.config.interval);
  this._updatePlaybackUI();
};
Slider.prototype.pause = function () {
  if (this.timer !== null) window.clearInterval(this.timer);
  this.timer = null;
  this.isPlaying = false;
  this._updatePlaybackUI();
};
Slider.prototype.destroy = function () {
  this.pause();
  this.prevButton.removeEventListener("click", this.handlers.previous);
  this.nextButton.removeEventListener("click", this.handlers.next);
  this.toggleButton.removeEventListener("click", this.handlers.toggle);
  this.viewport.removeEventListener("keydown", this.handlers.keydown);
  this.viewport.removeEventListener("mouseenter", this.handlers.enter);
  this.viewport.removeEventListener("mouseleave", this.handlers.leave);
  document.removeEventListener("visibilitychange", this.handlers.visibility);
};

// Наслідування: TouchSlider розширює Slider, додаючи pointer/swipe взаємодію.
function TouchSlider(root, slides, config) {
  Slider.call(this, root, slides, config);
  this._bindTouch();
}
TouchSlider.prototype = Object.create(Slider.prototype);
TouchSlider.prototype.constructor = TouchSlider;
TouchSlider.prototype._bindTouch = function () {
  if (!this.config.swipe) return;
  this.handlers.pointerdown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    this.startX = event.clientX;
    this.startY = event.clientY;
    this.dragging = true;
    if (this.viewport.setPointerCapture) {
      try { this.viewport.setPointerCapture(event.pointerId); } catch (_) {}
    }
  };
  this.handlers.pointerup = (event) => {
    if (!this.dragging || this.startX === null) return;
    const dx = event.clientX - this.startX;
    const dy = event.clientY - this.startY;
    if (Math.abs(dx) >= this.config.swipeThreshold && Math.abs(dx) > Math.abs(dy)) {
      dx < 0 ? this.next() : this.previous();
    }
    this.dragging = false; this.startX = null; this.startY = null;
  };
  this.handlers.pointercancel = () => {
    this.dragging = false; this.startX = null; this.startY = null;
  };
  this.viewport.addEventListener("pointerdown", this.handlers.pointerdown);
  this.viewport.addEventListener("pointerup", this.handlers.pointerup);
  this.viewport.addEventListener("pointercancel", this.handlers.pointercancel);
};
TouchSlider.prototype.destroy = function () {
  if (this.handlers.pointerdown) this.viewport.removeEventListener("pointerdown", this.handlers.pointerdown);
  if (this.handlers.pointerup) this.viewport.removeEventListener("pointerup", this.handlers.pointerup);
  if (this.handlers.pointercancel) this.viewport.removeEventListener("pointercancel", this.handlers.pointercancel);
  Slider.prototype.destroy.call(this);
};

// Конфігурація: змінюй параметри в цьому об'єкті.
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
