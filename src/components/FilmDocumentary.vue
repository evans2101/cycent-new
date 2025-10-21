<template>
  <section class="film-documentary" ref="sectionRef">
    <h2 class="section-title">My Project Documentary</h2>

    <div class="video-container" @click="openModal">
      <img
          class="video-poster"
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80"
          alt="Poster"
      />
      <div class="play-button">
        ▶
      </div>
    </div>

    <div v-if="showModal" class="video-modal" @click.self="closeModal">
      <div class="video-wrapper">
        <video controls autoplay>
          <source
              src="https://samplelib.com/lib/preview/mp4/sample-5s.mp4"
              type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
        <button class="close-btn" @click="closeModal">✕</button>
      </div>
    </div>

    <p class="description">
      Dokumenter ini menampilkan perjalanan produksi film dari awal hingga akhir —
      bagaimana ide tumbuh menjadi karya visual yang menginspirasi.
    </p>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const sectionRef = ref(null);
const showModal = ref(false);

const openModal = () => {
  showModal.value = true;
  document.body.style.overflow = "hidden"; // cegah scroll background
};

const closeModal = () => {
  showModal.value = false;
  document.body.style.overflow = "";
};

onMounted(() => {
  gsap.from(sectionRef.value.querySelector(".section-title"), {
    y: 80,
    opacity: 0,
    duration: 1.2,
    ease: "power4.out",
    scrollTrigger: {
      trigger: sectionRef.value,
      start: "top 80%",
    },
  });

  gsap.from(sectionRef.value.querySelector(".video-container"), {
    scale: 0.9,
    opacity: 0,
    duration: 1.4,
    ease: "power3.out",
    scrollTrigger: {
      trigger: sectionRef.value,
      start: "top 70%",
    },
  });

  gsap.from(sectionRef.value.querySelector(".description"), {
    y: 40,
    opacity: 0,
    delay: 0.3,
    duration: 1.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: sectionRef.value,
      start: "top 60%",
    },
  });
});
</script>

<style scoped lang="scss">
.film-documentary {
  padding: 100px 0;
  text-align: center;
  background: radial-gradient(circle at 30% 50%, #0a0a0a, #000);
  color: #fff;
  overflow: hidden;

  .section-title {
    font-size: 2.8rem;
    font-weight: 600;
    letter-spacing: 1px;
    background: linear-gradient(90deg, #ff6a3d, #ffc93c, #ffffff);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 50px;
  }

  .video-container {
    position: relative;
    width: 80%;
    margin: 0 auto;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
    transition: all 0.5s ease;

    &:hover {
      transform: scale(1.02);
    }

    .video-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.6));
      pointer-events: none;
      z-index: 2;
    }

    video {
      width: 100%;
      height: auto;
      display: block;
      filter: brightness(0.9);
    }
  }

  .description {
    margin-top: 40px;
    font-size: 1.15rem;
    color: #ddd;
    line-height: 1.8;
    max-width: 700px;
    margin-left: auto;
    margin-right: auto;
  }
}

.video-container {
  cursor: pointer;
  position: relative;
  .video-poster {
    width: 100%;
    display: block;
    border-radius: 20px;
  }

  .play-button {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(255, 255, 255, 0.15);
    border: 3px solid #fff;
    width: 60px;
    height: 60px;
    border-radius: 50%;
    color: #fff;
    font-size: 1.9rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    padding: 8px 5px 5px 11px;
    z-index: 3;
  }

  &:hover .play-button {
    background: rgba(255, 255, 255, 0.3);
    transform: translate(-50%, -50%) scale(1.1);
  }
}

.video-modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
  backdrop-filter: blur(6px);
}

.video-wrapper {
  position: relative;
  max-width: 900px;
  width: 90%;
  border-radius: 14px;
  overflow: hidden;

  video {
    width: 100%;
    height: auto;
    display: block;
    border-radius: 14px;
  }

  .close-btn {
    position: absolute;
    top: 10px;
    right: 10px;
    background: rgba(0, 0, 0, 0.5);
    border: none;
    color: #fff;
    font-size: 1.5rem;
    border-radius: 50%;
    width: 40px;
    height: 40px;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      background: rgba(255, 255, 255, 0.2);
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
