<template>
  <header class="banner" v-if="film">
    <img :src="film.thumbnail" :alt="film.title" class="banner-img" />
    <div class="banner-overlay">
      <h1>{{ film.title }}</h1>
      <p>{{ film.year }} • Directed by {{ film.director }}</p>
    </div>
  </header>
</template>

<script setup>
import { onMounted } from "vue";
import gsap from "gsap";

const props = defineProps({
  film: {
    type: Object,
    required: true,
  },
});

onMounted(() => {
  // GSAP entry animation
  gsap.from(".banner-overlay", {
    opacity: 0,
    y: 60,
    duration: 1.2,
    ease: "power3.out",
  });

  gsap.from(".banner-img", {
    scale: 1.1,
    duration: 2,
    ease: "power2.out",
  });
});
</script>

<style scoped>
.banner {
  position: relative;
  height: 80vh;
  overflow: hidden;
  display: flex;
  align-items: flex-end;
  justify-content: flex-start;
  background: black;
}

.banner-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.7) saturate(1.15);
  transform: scale(1.05);
  transition: transform 6s ease;
}

.banner:hover .banner-img {
  transform: scale(1.1);
}

.banner-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(
      180deg,
      rgba(0, 0, 0, 0) 0%,
      rgba(0, 0, 0, 0.9) 100%
  );
  color: white;
  padding: 80px 60px 60px;
  backdrop-filter: blur(6px);
}

.banner-overlay h1 {
  font-size: 4rem;
  font-family: "Orbitron", sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  background: linear-gradient(90deg, #ffffff 0%, #00e5ff 50%, #006eff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 40px rgba(0, 229, 255, 0.4);
  margin-bottom: 12px;
  animation: glowPulse 3s ease-in-out infinite alternate;
}

@keyframes glowPulse {
  from {
    text-shadow: 0 0 10px rgba(0, 229, 255, 0.3);
  }
  to {
    text-shadow: 0 0 40px rgba(0, 229, 255, 0.8);
  }
}

.banner-overlay p {
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.85);
  font-family: "Roboto Condensed", sans-serif;
  letter-spacing: 1px;
}

/* 📱 Responsive */
@media (max-width: 1024px) {
  .banner {
    height: 70vh;
  }

  .banner-overlay {
    padding: 60px 40px;
  }

  .banner-overlay h1 {
    font-size: 3rem;
  }

  .banner-overlay p {
    font-size: 1rem;
  }
}

@media (max-width: 600px) {
  .banner {
    height: 60vh;
  }

  .banner-overlay {
    padding: 40px 24px;
    text-align: center;
  }

  .banner-overlay h1 {
    font-size: 2.2rem;
    line-height: 1.2;
  }

  .banner-overlay p {
    font-size: 0.9rem;
    letter-spacing: 0.5px;
  }
}
</style>
