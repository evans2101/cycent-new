<template>
  <section ref="galleryRef" class="gallery container" v-if="film && film.gallery">
    <h2 class="section-title animate-title">Gallery</h2>

    <div class="gallery-track" ref="trackTop">
      <div
          v-for="(img, i) in film.gallery.slice(0, 10)"
          :key="i"
          class="gallery-item"
      >
        <img :src="img" alt="Gallery Image" />
      </div>
    </div>

    <div class="gallery-track reverse" ref="trackBottom">
      <div
          v-for="(img, i) in film.gallery.slice(10, 20)"
          :key="i + 10"
          class="gallery-item"
      >
        <img :src="img" alt="Gallery Image" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useRoute } from "vue-router";
import { films } from "../data/films.js";

const route = useRoute();
const filmId = Number(route.params.id);
const film = films.find((f) => f.id === filmId);

const galleryRef = ref(null);
const trackTop = ref(null);
const trackBottom = ref(null);

let ticking = false;

const handleScroll = () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      const galleryEl = galleryRef.value;
      if (!galleryEl) return;

      const rect = galleryEl.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const progress = Math.min(
          Math.max((windowHeight - rect.top) / (windowHeight + rect.height), 0),
          1
      );

      if (trackTop.value)
        trackTop.value.style.transform = `translateX(${-progress * 40}%)`;

      if (trackBottom.value)
        trackBottom.value.style.transform = `translateX(${progress * 40}%)`;

      ticking = false;
    });
    ticking = true;
  }
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style scoped lang="scss">
.gallery {
  position: relative;
  padding: 60px 0 !important;
  background: radial-gradient(circle at center, #0d0d0d 0%, #000 100%);
  overflow: hidden;
  text-align: center;

  .section-title {
    font-size: 2.4rem;
    margin-bottom: 60px;
    font-weight: 600;
    background: linear-gradient(90deg, #ff3c3c, #ff9a3c, #ffffff);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: shimmer 5s infinite linear;
  }

  @keyframes shimmer {
    0% {
      background-position: -200px 0;
    }
    100% {
      background-position: 200px 0;
    }
  }

  .gallery-track {
    display: flex;
    gap: 1.5rem;
    will-change: transform;
    margin-bottom: 2rem;
    transition: transform 0.15s linear;
    padding: 0 40px;

    &.reverse {
      justify-content: flex-end;
    }
  }

  .gallery-item {
    min-width: 320px;
    border-radius: 18px;
    overflow: hidden;
    background: #111;
    box-shadow: 0 8px 25px rgba(255, 0, 0, 0.15);
    transform: perspective(800px) rotateY(0deg);
    transition: all 0.6s ease;

    &:hover {
      transform: perspective(800px) rotateY(5deg) scale(1.05);
      box-shadow: 0 12px 40px rgba(255, 120, 80, 0.25);
    }

    img {
      width: 100%;
      height: 200px;
      object-fit: cover;
      transition: transform 0.4s ease;
    }

    &:hover img {
      transform: scale(1.08);
    }
  }
}
/* 📱 Mobile & Tablet Responsive Styles */
@media (max-width: 1024px) {
  .gallery {
    padding: 40px 0 !important;

    .section-title {
      font-size: 2rem;
      margin-bottom: 40px;
    }

    .gallery-track {
      gap: 1rem;
      padding: 0 20px;
      margin-bottom: 1.5rem;
      flex-wrap: nowrap;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      -webkit-overflow-scrolling: touch;

      /* Hide scrollbar on mobile */
      &::-webkit-scrollbar {
        display: none;
      }

      .gallery-item {
        min-width: 260px;
        scroll-snap-align: start;
        border-radius: 14px;

        img {
          height: 160px;
        }
      }
    }
  }
}

/* 📱 Mobile Only (<= 600px) */
@media (max-width: 600px) {
  .gallery {
    .section-title {
      font-size: 1.6rem;
      margin-bottom: 30px;
    }

    .gallery-track {
      gap: 0.8rem;
      padding: 0 16px;
      margin-bottom: 1rem;
    }

    .gallery-item {
      min-width: 220px;
      border-radius: 12px;
      box-shadow: 0 5px 18px rgba(255, 60, 60, 0.15);

      img {
        height: 140px;
      }
    }
  }
}

</style>
