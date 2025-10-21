<template>
  <div class="header">
    <HeaderTicket />
  </div>

  <section class="work-page" ref="workRef">
    <!-- MODE SWITCH -->
    <div class="work-header">
      <div class="mode-switch">
        <button
            :class="{ active: currentMode === 'poster' }"
            @click="switchMode('poster')"
            title="Poster Mode"
        >
          <i class="fas fa-image"></i>
        </button>

        <button
            :class="{ active: currentMode === 'footage' }"
            @click="switchMode('footage')"
            title="Footage Mode"
        >
          <i class="fas fa-film"></i>
        </button>
      </div>
    </div>

    <!-- POSTER MODE -->
    <div v-if="currentMode === 'poster'" class="gallery-section">
      <div class="gallery-track" ref="trackTop">
        <div
            v-for="(img, i) in galleryImages.slice(0, 10)"
            :key="i"
            class="gallery-item"
        >
          <img :src="img" alt="" />
        </div>
      </div>

      <div class="gallery-track reverse" ref="trackBottom">
        <div
            v-for="(img, i) in galleryImages.slice(10, 20)"
            :key="i + 10"
            class="gallery-item"
        >
          <img :src="img" alt="" />
        </div>
      </div>
    </div>

    <!-- FOOTAGE MODE -->
    <div
        v-else
        class="footage-section"
        ref="footageTrack"
        @mousedown="startDrag"
        @mouseup="stopDrag"
        @mouseleave="stopDrag"
        @mousemove="onDrag"
    >
      <div class="film-track" :style="{ transform: `translateX(${dragOffset}px)` }">
        <div
            v-for="film in films"
            :key="film.id"
            class="film-card"
            @click="openFootage(film)"
        >
          <img :src="film.thumbnail" alt="" class="film-poster" />
          <h3 class="film-title">{{ film.title }}</h3>
          <p class="film-meta">{{ film.category }} · {{ film.year }}</p>
        </div>
      </div>

      <!-- MODAL FOOTAGE -->
      <transition name="fade">
        <div v-if="selectedFilm" class="film-modal" @click.self="closeFootage">
          <div class="modal-content">
            <h2 class="film-modal-title">{{ selectedFilm.title }} — Footage View</h2>

            <div class="gallery-grid">
              <div
                  v-for="(img, i) in selectedFilm.gallery"
                  :key="i"
                  class="gallery-item"
              >
                <img :src="img" alt="" />
              </div>
            </div>

            <button class="close-btn" @click="closeFootage">Close</button>
          </div>
        </div>
      </transition>
    </div>

    <!-- EXPLORE BUTTON -->
    <div class="explore-button">
      <button @click="navigateToDetail">EXPLORE →</button>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from "vue";
import { useRouter } from "vue-router";
import HeaderTicket from "../components/HeaderTicket.vue";
import { films as filmsData } from "../data/films.js";

const router = useRouter();

const workRef = ref(null);
const trackTop = ref(null);
const trackBottom = ref(null);
const footageTrack = ref(null);

const currentMode = ref("poster");
const selectedFilm = ref(null);

let animationFrame;
let offsetTop = 0;
let offsetBottom = 0;
let speedTop = 0.3;
let speedBottom = 0.3;

const films = filmsData;
const galleryImages = computed(() => filmsData.flatMap((film) => film.gallery));

// 🎥 FOOTAGE DRAG SCROLL
const isDragging = ref(false);
const startX = ref(0);
const dragOffset = ref(0);
const prevOffset = ref(0);

const startDrag = (e) => {
  isDragging.value = true;
  startX.value = e.clientX;
};

const stopDrag = () => {
  isDragging.value = false;
  prevOffset.value = dragOffset.value;
};

const onDrag = (e) => {
  if (!isDragging.value) return;
  const dx = e.clientX - startX.value;
  dragOffset.value = prevOffset.value + dx;

  const trackWidth = footageTrack.value.scrollWidth;
  const containerWidth = footageTrack.value.clientWidth;
  if (dragOffset.value > 0) dragOffset.value = 0;
  if (dragOffset.value < containerWidth - trackWidth)
    dragOffset.value = containerWidth - trackWidth;
};

// 🎬 AUTO POSTER ANIMATION
const startAutoSlide = () => {
  stopAutoSlide();
  const animate = () => {
    if (trackTop.value && trackBottom.value) {
      offsetTop -= speedTop;
      offsetBottom += speedBottom;

      if (offsetTop < -trackTop.value.scrollWidth / 2) offsetTop = 0;
      if (offsetBottom > trackBottom.value.scrollWidth / 2) offsetBottom = 0;

      trackTop.value.style.transform = `translateX(${offsetTop}px)`;
      trackBottom.value.style.transform = `translateX(${offsetBottom}px)`;
    }
    animationFrame = requestAnimationFrame(animate);
  };
  animationFrame = requestAnimationFrame(animate);
};

const stopAutoSlide = () => {
  if (animationFrame) cancelAnimationFrame(animationFrame);
};

const openFootage = (film) => {
  selectedFilm.value = film;
  document.body.style.overflow = "hidden";
};

const closeFootage = () => {
  selectedFilm.value = null;
  document.body.style.overflow = "";
};

const switchMode = (mode) => {
  currentMode.value = mode;
  if (mode === "poster") startAutoSlide();
  else stopAutoSlide();
};

const navigateToDetail = () => {
  router.push("/film-detail");
};

onMounted(() => {
  startAutoSlide();
});
onBeforeUnmount(() => {
  stopAutoSlide();
});
</script>

<style scoped lang="scss">
.header {
  position: absolute;
  z-index: 99;
}

.work-page {
  padding: 180px 160px 125px;
  background: #000;
  color: #fff;
  height: auto;
  overflow: hidden;
  position: relative;
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: center;

  .work-header {
    display: flex;
    justify-content: center;
    margin-bottom: 50px;

    .mode-switch {
      display: flex;
      gap: 12px;

      button {
        background: transparent;
        border: 1px solid #444;
        color: #aaa;
        padding: 10px 14px;
        border-radius: 50%;
        cursor: pointer;
        transition: all 0.3s ease;
        font-size: 1.2rem;
        width: 44px;
        height: 44px;
        display: flex;
        align-items: center;
        justify-content: center;

        &:hover {
          color: #fff;
          border-color: #ff9a3c;
          transform: scale(1.1);
          box-shadow: 0 0 10px rgba(255, 154, 60, 0.4);
        }

        &.active {
          background: linear-gradient(135deg, #ff3c3c, #ff9a3c);
          color: #fff;
          border-color: transparent;
          box-shadow: 0 0 12px rgba(255, 60, 60, 0.5);
        }
      }
    }
  }

  /* 🎬 Poster Section */
  .gallery-section {
    overflow: hidden;
    .gallery-track {
      display: flex;
      gap: 1.5rem;
      will-change: transform;
      margin-bottom: 2rem;
      transition: transform 0.1s linear;

      &.reverse {
        justify-content: flex-end;
      }

      .gallery-item {
        min-width: 320px;
        border-radius: 12px;
        overflow: hidden;
        img {
          width: 100%;
          height: 220px;
          object-fit: cover;
          transition: transform 0.4s ease;
        }
        &:hover img {
          transform: scale(1.05);
        }
      }
    }
  }

  /* 🎥 Footage Section */
  .footage-section {
    overflow: hidden;
    cursor: grab;
    padding: 0 60px;

    .film-track {
      display: flex;
      gap: 20px;
      transition: transform 0.2s ease-out;
    }

    .film-card {
      min-width: 250px;
      background: #111;
      border-radius: 14px;
      overflow: hidden;
      transition: transform 0.4s ease, box-shadow 0.4s ease;

      &:hover {
        transform: translateY(-6px);
        box-shadow: 0 8px 30px rgba(255, 255, 255, 0.15);
      }

      .film-poster {
        width: 100%;
        height: 350px;
        object-fit: cover;
      }

      .film-title {
        margin: 12px 0 4px;
        color: #ff6666;
      }

      .film-meta {
        color: #aaa;
        font-size: 0.9rem;
        margin-bottom: 12px;
      }
    }
  }

  .explore-button {
    position: absolute;
    bottom: 80px;
    right: 160px;

    button {
      background: transparent;
      border: 1px solid #fff;
      color: #fff;
      padding: 14px 50px;
      border-radius: 10px;
      font-weight: bold;
      cursor: pointer;
      transition: all 0.3s ease;

      &:hover {
        background: #fff;
        color: #000;
      }
    }
  }
}

/* 🎞 Modal */
.film-modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.92);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;

  .modal-content {
    width: 90%;
    max-width: 1000px;
    background: #111;
    border-radius: 20px;
    padding: 30px 40px;
    box-shadow: 0 0 40px rgba(255, 255, 255, 0.1);
    text-align: center;

    .film-modal-title {
      color: #ff6666;
      font-size: 1.6rem;
      margin-bottom: 30px;
      font-family: "Orbitron", sans-serif;
      letter-spacing: 2px;
    }

    .gallery-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      .gallery-item {
        border-radius: 12px;
        overflow: hidden;
        img {
          width: 100%;
          height: 150px;
          object-fit: cover;
          transition: transform 0.3s ease;
        }
        &:hover img {
          transform: scale(1.07);
        }
      }
    }

    .close-btn {
      margin-top: 30px;
      background: transparent;
      border: 1px solid #ff6666;
      color: #ff6666;
      padding: 10px 30px;
      border-radius: 10px;
      cursor: pointer;
      transition: 0.3s ease;

      &:hover {
        background: #ff6666;
        color: #fff;
      }
    }
  }
}

/* ✨ Fade Transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* 📱 Responsive */
@media (max-width: 1024px) {
  .work-page {
    padding: 100px 60px;
    .explore-button {
      right: 60px;
    }
  }
}
@media (max-width: 600px) {
  .work-page {
    padding: 250px 20px 80px 20px;
    .work-header {
      margin-bottom: 30px;
    }
    .explore-button {
      right: 20px;
      bottom: 40px;
    }
  }
}
</style>
