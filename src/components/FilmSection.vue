<template>
  <div class="cinematic-wrapper">
    <div class="film-carousel" :style="carouselStyle">
      <div
          v-for="(film, i) in films"
          :key="film.id"
          class="film-slide"
          :style="getSlideStyle(i)"
      >
        <img :src="film.thumbnail" :alt="film.title" class="film-image" />
      </div>
    </div>

    <div v-if="!isSpinning" class="film-overlay">
      <div class="film-info-left">
        <h2 class="film-category">{{ currentFilm.category || "DOCUMENTARY" }}</h2>
        <h1 class="film-title" v-html="animatedTitle"></h1>

        <div class="film-meta">
          <div class="meta-line">
            <span>DIRECTOR</span>
            <span>{{ currentFilm.director }}</span>
          </div>
          <div class="meta-line">
            <span>YEAR</span>
            <span>{{ currentFilm.year }}</span>
          </div>
          <div class="meta-line">
            <span>DURATION</span>
            <span>{{ currentFilm.duration || "1h 42m" }}</span>
          </div>
          <div class="meta-line">
            <span>COUNTRY</span>
            <span>{{ currentFilm.country || "United States" }}</span>
          </div>
          <div class="meta-line">
            <span>CATEGORY</span>
            <span>{{ currentFilm.category || "DOCUMENTARY" }}</span>
          </div>
        </div>

        <p class="film-synopsis">
          {{ currentFilm.synopsis || "A visually stunning journey exploring the silent beauty of untold stories around the world." }}
        </p>
      </div>

      <div class="film-review-right">
        <div
            class="review-block"
            v-for="(review, index) in filmReviews"
            :key="index"
        >
          <div class="stars">★★★★★</div>
          <p class="review-label">CRITICAL ACCLAIM</p>
          <p class="review-text">“{{ review }}”</p>
        </div>
      </div>
      <router-link
          :to="{ name: 'FilmDetail', params: { id: 1 } }"
          class="explore-button"
      >
        <button>EXPLORE →</button>
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { films } from "../data/films.js";

const activeIndex = ref(0);
const isSpinning = ref(true);
const spinCount = ref(0);
const totalSpins = 3;
const spinDelay = 100;
const radius = 550;

const animatedTitle = ref("");
const spinAngle = ref(0);

const filmReviews = [
  "A breathtaking piece of cinematic art that transcends boundaries.",
  "A mesmerizing exploration of light, motion, and human connection.",
  "Visually poetic and emotionally gripping from start to finish.",
];

function animateTitleText(text) {
  animatedTitle.value = text;
}

const currentFilm = computed(() => films[activeIndex.value % films.length]);

const carouselStyle = computed(() => ({
  transform: `rotateX(${spinAngle.value}deg)`,
  transition: isSpinning.value ? "transform 0.3s ease-out" : "none",
}));

function getSlideStyle(i) {
  const anglePerSlide = 360 / films.length;
  const isActive = i === activeIndex.value;

  return {
    transform: `rotateX(${i * anglePerSlide}deg) translateZ(${radius}px) ${
        !isSpinning.value && isActive ? "translateY(20px)" : ""
    }`,
    opacity: !isSpinning.value && isActive ? "0.5" : "0.05",
    transition: "opacity 0.6s ease, transform 0.3s ease",
  };
}

function spinNext() {
  if (!isSpinning.value) return;

  setTimeout(() => {
    spinAngle.value -= 360 / films.length;
    activeIndex.value = (activeIndex.value + 1) % films.length;

    if (activeIndex.value === 0) {
      spinCount.value++;
      if (spinCount.value >= totalSpins) {
        isSpinning.value = false;
        animateTitleText(currentFilm.value.title);
        return;
      }
    }
    spinNext();
  }, spinDelay);
}

let isDragging = false;
let startY = 0;

function startDrag(e) {
  if (isSpinning.value) return;
  isDragging = true;
  startY = e.clientY;
}

function onDrag(e) {
  if (!isDragging) return;
  const deltaY = e.clientY - startY;
  spinAngle.value += deltaY * 0.3;
  startY = e.clientY;
}

function stopDrag() {
  isDragging = false;
}

onMounted(() => {
  spinNext();
  animateTitleText(films[0].title);

  const wrapper = document.querySelector(".cinematic-wrapper");
  wrapper.addEventListener("mousedown", startDrag);
  wrapper.addEventListener("mousemove", onDrag);
  wrapper.addEventListener("mouseup", stopDrag);
  wrapper.addEventListener("mouseleave", stopDrag);
});

onMounted(() => {
  spinNext();
  animateTitleText(films[0].title);
});
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400;700&family=Orbitron:wght@500;700&display=swap");

.cinematic-wrapper {
  perspective: 1600px;
  width: 100%;
  height: 98.3vh;
  overflow: hidden;
  background: radial-gradient(ellipse at center, #000 60%, #030303 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.film-carousel {
  position: relative;
  width: 1020px;
  height: 580px;
  transform-style: preserve-3d;
}

.film-slide {
  position: absolute;
  top: 50px;
  bottom: 50px;
  left: 0;
  width: 1020px;
  height: auto;
}

.film-image {
  width: 100%;
  height: 100%;
  border-radius: 40px;
  object-fit: cover;
  box-shadow: 0 0 80px rgba(0, 0, 0, 0.8);
  filter: brightness(0.85);
}
.film-overlay {
  position: absolute;
  bottom: 130px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 0 120px;
  gap: 80px;
  color: #fff;
  font-family: "Roboto Condensed", sans-serif;
  opacity: 0;
  animation: overlayFadeIn 1.2s ease forwards 0.5s;
  backdrop-filter: blur(8px);
}

@keyframes overlayFadeIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* LEFT SECTION */
.film-info-left {
  flex: 1.1;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.film-category {
  font-family: "Orbitron", sans-serif;
  font-size: 0.9rem;
  letter-spacing: 4px;
  color: #77eaff;
  text-shadow: 0 0 10px rgba(119, 234, 255, 0.4);
}

.film-title {
  font-family: "Orbitron", sans-serif;
  font-size: 4.5rem;
  font-weight: 700;
  line-height: 1;
  text-transform: uppercase;
  background: linear-gradient(90deg, #ffffff 0%, #00e5ff 30%, #006eff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 40px rgba(0, 229, 255, 0.2);
  animation: titleGlow 3s ease-in-out infinite alternate;
}

@keyframes titleGlow {
  from {
    text-shadow: 0 0 10px rgba(0, 229, 255, 0.3);
  }
  to {
    text-shadow: 0 0 35px rgba(0, 229, 255, 0.7);
  }
}

.film-meta {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px 40px;
  font-size: 0.95rem;
  opacity: 0.9;
  margin-top: 10px;
}

.meta-line {
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  padding-bottom: 4px;
}

.meta-line span:first-child {
  color: #7fd6ff;
  font-weight: 600;
}

.film-synopsis {
  margin-top: 20px;
  font-size: 1.05rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.85);
  text-shadow: 0 0 10px rgba(0, 0, 0, 0.4);
  animation: fadeUp 1.2s ease 0.7s both;
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* RIGHT SECTION - REVIEWS */
.film-review-right {
  flex: 0.8;
  display: flex;
  flex-direction: column;
  gap: 25px;
  animation: fadeUp 1.2s ease 0.9s both;
}

.review-block {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 20px 24px;
  border-radius: 18px;
  backdrop-filter: blur(14px);
  box-shadow: 0 0 25px rgba(0, 0, 0, 0.3);
  transition: transform 0.3s ease, background 0.3s ease;
}

.review-block:hover {
  transform: translateY(-6px);
  background: rgba(255, 255, 255, 0.1);
}

.stars {
  font-size: 1.3rem;
  color: #ffd166;
  letter-spacing: 1px;
  text-shadow: 0 0 8px rgba(255, 209, 102, 0.5);
}

.review-label {
  font-size: 0.8rem;
  letter-spacing: 2px;
  color: #aaa;
  margin: 4px 0;
  font-weight: 600;
}

.review-text {
  font-size: 0.95rem;
  font-style: italic;
  color: rgba(255, 255, 255, 0.9);
}

.explore-button {
  position: absolute;
  bottom: -38px;
  right: 160px;
}

.explore-button button {
  background: transparent;
  border: 1px solid #fff;
  color: #fff;
  font-weight: bold;
  padding: 14px 50px;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.explore-button button:hover {
  background: white;
  color: black;
}

/* =============================
   RESPONSIVE DESIGN
   ============================= */

/* === Tablet (max-width: 1024px) === */
@media (max-width: 1024px) {
  .cinematic-wrapper {
    height: 100vh;
    padding: 0 20px;
  }

  .film-carousel {
    width: 700px;
    height: 420px;
  }

  .film-slide {
    width: 700px;
  }

  .film-overlay {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
    padding: 0;
    bottom: 80px;
  }

  .film-info-left {
    flex: none;
    width: 100%;
  }

  .film-title {
    font-size: 3rem;
  }

  .film-meta {
    grid-template-columns: 1fr;
    gap: 8px;
  }

  .film-review-right {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 16px;
    width: max-content;
  }

  .review-block {
    flex: 1 1 calc(50% - 10px);
    padding: 14px;
  }

  .explore-button {
    position: relative;
    bottom: 0;
    right: 0;
    align-self: flex-end;
  }
}

/* === Mobile (max-width: 768px) === */
@media (max-width: 768px) {
  .cinematic-wrapper {
    height: max-content;
    padding: 60px 16px;
    flex-direction: column;
  }

  .film-carousel {
    width: 100%;
    height: 280px;
  }

  .film-slide {
    width: 100%;
    top: 0;
  }

  .film-overlay {
    position: relative;
    bottom: 120px;
    padding: 0;
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
  }

  .film-info-left {
    width: 100%;
  }

  .film-category {
    font-size: 0.75rem;
    letter-spacing: 2px;
  }

  .film-title {
    font-size: 1.6rem !important;
    line-height: 1.1;
  }

  .film-meta {
    grid-template-columns: 1fr;
    gap: 6px;
  }

  .film-synopsis {
    font-size: 0.9rem;
  }

  .film-review-right {
    flex-direction: column;
    gap: 14px;
    width: 100%;
  }

  .review-block {
    width: 94%;
    padding: 12px;
    border-radius: 10px;
  }

  .explore-button {
    position: relative;
    bottom: 0;
    right: 0;
    margin-top: 16px;
    width: 100%;
  }

  .explore-button button {
    width: 100%;
    padding: 12px 0;
    font-size: 1rem;
    border-radius: 8px;
  }

  /* ==== HEADER RESPONSIVE ==== */
  .ticket-header {
    width: 100%;
    padding: 8px 16px;
    flex-wrap: wrap;
    justify-content: space-between;
    position: fixed;
    top: 0;
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(6px);
    z-index: 200;
  }

  .logo {
    font-size: 1.4rem;
  }

  .subtitle {
    font-size: 0.6rem;
  }

  .ticket-right-combined {
    flex-direction: row;
    gap: 8px;
  }

  .ticket-center {
    min-width: unset;
    padding: 6px 10px;
    font-size: 0.8rem;
  }

  .film-title {
    font-size: 0.8rem;
  }

  .arrow {
    width: 14px;
    height: 14px;
  }

  .film-meta {
    font-size: 0.6rem;
    gap: 4px;
  }

  .menu-panel {
    position: fixed;
    top: 70px;
    right: 16px;
    width: 80%;
    max-width: 300px;
    padding: 20px;
    z-index: 300;
  }

  .menu-list li {
    font-size: 1rem;
  }

  .menu-footer {
    font-size: 0.65rem;
  }
}

/* === Small Mobile (max-width: 480px) === */
@media (max-width: 480px) {
  .film-title {
    font-size: 1.8rem;
  }

  .film-synopsis {
    font-size: 0.85rem;
  }

  .review-text {
    font-size: 0.85rem;
  }

  .ticket-header {
    flex-direction: column;
    align-items: flex-start;
    padding: 10px 12px;
  }

  .ticket-center {
    width: 100%;
    justify-content: space-between;
  }

  .menu-panel {
    right: 12px;
    width: 90%;
  }

  .explore-button button {
    font-size: 0.9rem;
    padding: 10px;
  }
}


</style>
