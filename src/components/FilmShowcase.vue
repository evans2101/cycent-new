<template>
  <section class="film-section">
    <h2 class="section-title">My Project Documentary</h2>

    <div class="film-grid">
      <div class="left-panel">
        <div class="showcase-card all-work">
          <h3>All Works</h3>
          <p>
            Explore our collection of cinematic works that showcase creativity,
            storytelling, and passion for visual art.
          </p>
          <button class="explore-btn" @click="goToWork">Explore →</button>
        </div>
      </div>

      <div class="right-panel">
        <div class="showcase-card">
          <div class="info-content">
            <div class="info-text">
              <h4 class="label">Showcase</h4>
              <h2 class="film-title">{{ currentFilm.title }}</h2>
              <p class="film-description">{{ currentFilm.description }}</p>

              <button class="next-btn" @click="goToDetail(currentFilm)">
                Next →
              </button>
            </div>

            <div class="info-image">
              <img
                  :src="currentFilm.thumbnail"
                  alt="Film Thumbnail"
                  class="film-image"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import {ref} from "vue";
import { useRouter } from "vue-router";

const router = useRouter()

const currentFilm = ref({
  id: 1,
  title: "The Edge of Reality",
  description:
      "A mind-bending journey through the blurred lines between dreams and truth, exploring human consciousness and cinematic storytelling.",
  thumbnail:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=80",
})

const goToDetail = (film) => {
  console.log("Go to film detail:", film.title)
  router.push(`/film/${film.id}`)
}

const goToWork = () => {
  console.log("Navigating to all works...")
  router.push('/work')
}
</script>

<style scoped>
.film-section {
  background: linear-gradient(135deg, #0d1117, #1c1f25);
  color: #fff;
  padding: 50px 0 150px 0;
  display: flex;
  justify-content: center;
  flex-direction: column;
  margin: 0 auto;
}

.section-title {
  font-size: 2.8rem;
  font-weight: 600;
  letter-spacing: 1px;
  background: linear-gradient(90deg, #ff6a3d, #ffc93c, #ffffff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 50px;
}

.film-grid {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 40px;
  width: 90%;
  max-width: 1300px;
  margin: 0 auto;
}

/* Left Panel - All Works Card */
.all-work {
  background: rgba(255, 255, 255, 0.07);
  border-radius: 24px;
  padding: 50px 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
  transition: all 0.3s ease;
}

.all-work:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 35px rgba(255, 255, 255, 0.1);
}

.all-work h3 {
  font-size: 32px;
  margin-bottom: 20px;
}

.all-work p {
  font-size: 18px;
  line-height: 1.6;
  opacity: 0.85;
  margin-bottom: 40px;
}

.explore-btn {
  background: #ffce00;
  color: #000;
  border: none;
  padding: 14px 28px;
  border-radius: 12px;
  font-weight: 600;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  align-self: flex-start;
}

.explore-btn:hover {
  background: #ffe347;
  transform: translateX(8px);
}

/* Right Panel - Showcase Card */
.showcase-card {
  background: rgba(255, 255, 255, 0.07);
  border-radius: 24px;
  text-align: left;
  padding: 40px 50px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
  transition: all 0.3s ease;
}

.info-content {
  display: flex;
  align-items: center;
  gap: 40px;
}

.info-text {
  flex: 1;
}

.label {
  color: #ffce00;
  font-size: 16px;
  text-transform: uppercase;
  letter-spacing: 2px;
  margin-bottom: 10px;
}

.film-title {
  font-size: 36px;
  margin-bottom: 20px;
  line-height: 1.2;
}

.film-description {
  font-size: 18px;
  line-height: 1.6;
  opacity: 0.85;
  margin-bottom: 40px;
}

.next-btn {
  background: #ffce00;
  color: #000;
  border: none;
  padding: 14px 28px;
  border-radius: 12px;
  font-weight: 600;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.next-btn:hover {
  background: #ffe347;
  transform: translateX(8px);
}

/* Right side image inside Showcase card */
.info-image {
  flex: 1;
  display: flex;
  justify-content: flex-end;
}

.film-image {
  width: 100%;
  max-width: 400px;
  height: auto;
  border-radius: 20px;
  object-fit: cover;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  transition: transform 0.4s ease;
}

.film-image:hover {
  transform: scale(1.03);
}

/* 📱 Tablet (<=1024px) */
@media (max-width: 1024px) {
  .film-section {
    padding: 60px 0 100px 0;
  }

  .section-title {
    font-size: 2.2rem;
    text-align: center;
    margin-bottom: 40px;
  }

  .film-grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .all-work {
    text-align: center;
    padding: 40px 30px;

    h3 {
      font-size: 26px;
    }

    p {
      font-size: 16px;
    }

    .explore-btn {
      align-self: center;
    }
  }

  .showcase-card {
    padding: 40px 30px;
  }

  .info-content {
    flex-direction: column;
    gap: 30px;
    text-align: center;
  }

  .info-text {
    order: 2;
  }

  .info-image {
    order: 1;
    justify-content: center;
  }

  .film-title {
    font-size: 28px;
  }

  .film-description {
    font-size: 16px;
  }

  .film-image {
    max-width: 85%;
  }

  .next-btn {
    align-self: center;
  }
}

/* 📱 Mobile (<=600px) */
@media (max-width: 600px) {
  .film-section {
    padding: 40px 0 80px 0;
  }

  .section-title {
    font-size: 1.8rem;
    margin-bottom: 30px;
    text-align: center;
  }

  .film-grid {
    width: 95%;
    gap: 20px;
  }

  .all-work {
    padding: 30px 20px;
    border-radius: 16px;

    h3 {
      font-size: 22px;
    }

    p {
      font-size: 15px;
      line-height: 1.5;
    }

    .explore-btn {
      width: 100%;
      font-size: 15px;
      padding: 12px 0;
      border-radius: 10px;
    }
  }

  .showcase-card {
    padding: 30px 20px;
    border-radius: 16px;
  }

  .info-content {
    flex-direction: column;
    gap: 24px;
  }

  .film-title {
    font-size: 24px;
  }

  .film-description {
    font-size: 15px;
    margin-bottom: 24px;
  }

  .next-btn {
    width: 100%;
    font-size: 15px;
    padding: 12px 0;
    border-radius: 10px;
  }

  .film-image {
    max-width: 100%;
    border-radius: 16px;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
  }
}

</style>
