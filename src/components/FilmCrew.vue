<template>
  <section class="film-crew" ref="crewSection">
    <h2 class="section-title">Crew & Production Team</h2>

    <div class="crew-grid">
      <div
          v-for="(member, index) in filmCrew"
          :key="member.role"
          class="crew-card"
          :style="{ '--delay': `${index * 0.15}s` }"
          ref="crewCards"
      >
        <div class="image-wrapper">
          <img :src="member.image" :alt="member.name" />
          <div class="overlay">
            <h4>{{ member.role }}</h4>
            <p>{{ member.name }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, nextTick, computed } from "vue";
import { useRoute } from "vue-router";
import { films } from "../data/films.js";

const route = useRoute();
const crewSection = ref(null);
const crewCards = ref([]);

const filmId = computed(() => Number(route.params.id));
const film = computed(() => films.find((f) => f.id === filmId.value));
const filmCrew = computed(() => film.value?.crew || []);

onMounted(async () => {
  await nextTick();
  const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
  );
  crewCards.value.forEach((el) => el && observer.observe(el));
});
</script>

<style scoped lang="scss">
.film-crew {
  padding: 30px 170px 120px 170px;
  text-align: center;
  background: linear-gradient(180deg, #000, #111 50%, #0a0a0a 100%);
  color: #fff;

  .section-title {
    font-size: 2.8rem;
    margin-bottom: 70px;
    background: linear-gradient(90deg, #ff3c3c, #ff9a3c, #ffffff);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    letter-spacing: 1px;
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

  .crew-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
    gap: 20px;
    justify-items: center;
  }

  .crew-card {
    width: 310px;
    border-radius: 18px;
    overflow: hidden;
    opacity: 0;
    transform: translateY(50px);
    transition: all 1s cubic-bezier(0.22, 1, 0.36, 1);
    transition-delay: var(--delay);

    &.in-view {
      opacity: 1;
      transform: translateY(0);
    }

    .image-wrapper {
      position: relative;
      border-radius: 14px;
      overflow: hidden;
      height: 280px;
      box-shadow: 0 10px 25px rgba(255, 100, 100, 0.2);

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: all 0.6s ease;
      }

      .overlay {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.65);
        opacity: 0;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        transition: opacity 0.4s ease;

        h4 {
          color: #ff6666;
          font-size: 1.1rem;
          margin-bottom: 5px;
        }

        p {
          color: #eee;
          font-size: 0.95rem;
        }
      }

      &:hover img {
        transform: scale(1.1);
        filter: brightness(0.8);
      }

      &:hover .overlay {
        opacity: 1;
      }
    }
  }
}
/* ============================= */
/* 📱 Responsive Styles */
/* ============================= */

/* Tablet (max-width: 1024px) */
@media (max-width: 1024px) {
  /* === Film Documentary === */
  .film-documentary {
    padding: 80px 0;

    .section-title {
      font-size: 2.2rem;
      margin-bottom: 40px;
    }

    .video-container {
      width: 90%;
      border-radius: 16px;
    }

    .description {
      font-size: 1rem;
      max-width: 600px;
      padding: 0 20px;
    }
  }

  .video-wrapper {
    max-width: 700px;
  }

  /* === Film Crew === */
  .film-crew {
    padding: 40px 60px 100px 60px;

    .section-title {
      font-size: 2.2rem;
      margin-bottom: 50px;
    }

    .crew-grid {
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 16px;
    }

    .crew-card {
      width: 100%;
      .image-wrapper {
        height: 240px;
      }
    }
  }
}

/* Mobile (max-width: 768px) */
@media (max-width: 768px) {
  /* === Film Documentary === */
  .film-documentary {
    padding: 60px 0;

    .section-title {
      font-size: 1.9rem;
      margin-bottom: 30px;
      line-height: 1.3;
      padding: 0 15px;
    }

    .video-container {
      width: 92%;
      border-radius: 14px;

      .play-button {
        width: 50px;
        height: 50px;
        font-size: 1.5rem;
        padding: 6px 4px 4px 9px;
      }
    }

    .description {
      font-size: 0.95rem;
      line-height: 1.6;
      padding: 0 18px;
      margin-top: 25px;
    }
  }

  .video-wrapper {
    max-width: 95%;
    border-radius: 10px;

    video {
      border-radius: 10px;
    }

    .close-btn {
      top: 8px;
      right: 8px;
      width: 32px;
      height: 32px;
      font-size: 1.2rem;
    }
  }

  /* === Film Crew === */
  .film-crew {
    padding: 30px 25px 80px 25px;

    .section-title {
      font-size: 1.9rem;
      margin-bottom: 40px;
    }

    .crew-grid {
      grid-template-columns: 1fr;
      gap: 25px;
    }

    .crew-card {
      width: 100%;
      .image-wrapper {
        height: 230px;
      }
      .overlay {
        h4 {
          font-size: 1rem;
        }
        p {
          font-size: 0.9rem;
        }
      }
    }
  }
}

/* Very small mobile (max-width: 480px) */
@media (max-width: 480px) {
  .film-documentary {
    padding: 50px 0;

    .section-title {
      font-size: 1.6rem;
    }

    .video-container {
      width: 95%;
      border-radius: 10px;

      .play-button {
        width: 45px;
        height: 45px;
        font-size: 1.3rem;
      }
    }

    .description {
      font-size: 0.9rem;
      padding: 0 15px;
    }
  }

  .film-crew {
    padding: 25px 15px 70px 15px;

    .section-title {
      font-size: 1.6rem;
    }

    .crew-card {
      .image-wrapper {
        height: 200px;
      }
    }
  }
}

</style>
