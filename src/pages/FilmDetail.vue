<template>
  <main class="film-detail" v-if="film">
    <div class="header">
      <HeaderTicket />
    </div>
    <FilmBanner :film="film" />

    <section class="film-intro container">
      <div class="intro-header">
        <div>
          <p class="meta">Film</p>
          <h2 class="title">{{ film.title }}</h2>
          <p class="cast">
            {{ film.cast || 'Cast information not available' }} — Written by {{ film.writer || 'Unknown' }}
          </p>
        </div>

        <div class="btn-group">
          <button @click="goBack" class="btn-border">Back</button>
          <button @click="scrollToBottom" class="btn-black">Explore</button>
        </div>
      </div>
    </section>

    <FilmDocumentary :film="film" />
    <FilmCrew :film="film" />
    <FilmGallery :images="film.gallery || []" />
    <FilmShowcase :currentFilm="film" :films="otherFilms" />

    <footer class="footer">© {{ new Date().getFullYear() }} — Film Archive</footer>
  </main>

  <div v-else class="loading">
    <p>Loading film details...</p>
  </div>
</template>

<script setup>
import { onMounted, ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { films } from '../data/films'
import FilmBanner from '../components/FilmBanner.vue'
import FilmDocumentary from '../components/FilmDocumentary.vue'
import FilmCrew from '../components/FilmCrew.vue'
import FilmGallery from '../components/FilmGallery.vue'
import FilmShowcase from '../components/FilmShowcase.vue'
import HeaderTicket from "../components/HeaderTicket.vue";

const route = useRoute()
const router = useRouter()
const film = ref(null)

onMounted(() => {
  const id = route.params.id
  console.log('Looking for film with ID:', id) // Debug

  // Convert id to number for comparison
  const found = films.find(f => f.id === Number(id))
  console.log('Found film:', found) // Debug

  if (!found) {
    console.log('Film not found, redirecting to home')
    router.push('/')
  } else {
    film.value = found
  }
})

const otherFilms = computed(() => {
  return films.filter(f => f.id !== film.value?.id).slice(0, 4)
})

const goBack = () => router.back()
const scrollToBottom = () => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700&family=Roboto+Condensed:wght@400;700&display=swap");
.film-detail {
  background: radial-gradient(ellipse at center, #020202 50%, #000 100%);
  color: white;
  min-height: 100vh;
  font-family: "Roboto Condensed", sans-serif;
  overflow-x: hidden;
}

.header {
  position: absolute;
  z-index: 99;
}

/* LOADING */
.loading {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  color: white;
  background: black;
  font-family: "Orbitron", sans-serif;
  font-size: 1.4rem;
  letter-spacing: 3px;
  text-transform: uppercase;
}

/* SECTION LAYOUT */
.container {
  max-width: 1250px;
  margin: 0 auto;
  padding: 0 40px;
}

.intro-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  padding: 100px 0 60px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

/* TEXT STYLES */
.meta {
  color: #77eaff;
  font-family: "Orbitron", sans-serif;
  font-size: 0.85rem;
  letter-spacing: 3px;
  text-transform: uppercase;
  text-shadow: 0 0 10px rgba(119, 234, 255, 0.4);
}

.title {
  font-size: 4rem;
  font-family: "Orbitron", sans-serif;
  font-weight: 700;
  margin: 10px 0;
  text-transform: uppercase;
  line-height: 1.1;
  background: linear-gradient(90deg, #ffffff, #00e5ff, #006eff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 30px rgba(0, 229, 255, 0.25);
  animation: titleFade 2s ease-in-out both;
}

@keyframes titleFade {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.cast {
  color: rgba(255, 255, 255, 0.75);
  font-size: 1.05rem;
  margin-top: 5px;
  letter-spacing: 0.5px;
  line-height: 1.6;
}

/* BUTTON GROUP */
.btn-group {
  display: flex;
  gap: 20px;
  align-items: center;
}

.btn-border,
.btn-black {
  font-family: "Orbitron", sans-serif;
  padding: 14px 40px;
  border-radius: 12px;
  cursor: pointer;
  font-size: 0.95rem;
  letter-spacing: 2px;
  transition: all 0.3s ease;
}

.btn-border {
  background: transparent;
  color: #00e5ff;
  border: 1px solid #00e5ff;
  box-shadow: 0 0 15px rgba(0, 229, 255, 0.3);
}

.btn-border:hover {
  background: #00e5ff;
  color: #000;
  box-shadow: 0 0 25px rgba(0, 229, 255, 0.8);
}

.btn-black {
  background: linear-gradient(90deg, #00e5ff, #006eff);
  color: #fff;
  border: none;
  box-shadow: 0 0 25px rgba(0, 229, 255, 0.4);
}

.btn-black:hover {
  transform: translateY(-4px) scale(1.03);
  box-shadow: 0 0 40px rgba(0, 229, 255, 0.8);
  background: linear-gradient(90deg, #007bff, #00e5ff);
}

/* FOOTER */
.footer {
  text-align: center;
  padding: 60px 0;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.45);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  letter-spacing: 1px;
  margin-top: 80px;
}

/* --- Responsive Detail Page --- */

/* Tablet */
@media (max-width: 1024px) {
  .intro-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 40px;
    text-align: left;
    padding: 80px 0 50px;
  }

  .title {
    font-size: 3rem;
    text-align: left;
  }

  .btn-group {
    align-self: flex-start;
  }

  .btn-border,
  .btn-black {
    padding: 12px 32px;
  }
}

/* Mobile */
@media (max-width: 600px) {
  .intro-header {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 30px;
    padding: 60px 0 40px;
  }

  .title {
    font-size: 2.2rem;
    line-height: 1.2;
    text-align: center;
  }

  .cast {
    font-size: 0.9rem;
  }

  .btn-group {
    flex-direction: column;
    width: 100%;
    gap: 12px;
  }

  .btn-border,
  .btn-black {
    width: 100%;
    font-size: 0.9rem;
    padding: 12px 0;
  }

  .container {
    padding: 0 20px;
  }

  .footer {
    padding: 40px 0;
    font-size: 0.8rem;
  }
}

</style>