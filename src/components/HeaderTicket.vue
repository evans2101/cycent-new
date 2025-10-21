<template>
  <header class="ticket-header">
    <div class="ticket-left" @click="goToHome">
      <h1 class="logo">SIENA</h1>
      <p class="subtitle">FILM FOUNDATION</p>
    </div>

    <div class="ticket-right-combined">
      <div class="ticket-center" @click="toggleDropdown">
        <img :src="currentFilm.thumbnail" alt="thumb" class="film-thumb" />
        <span class="film-title">{{ currentFilm.title }}</span>
        <svg
            class="arrow"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
        >
          <path
              fill-rule="evenodd"
              d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.25 8.27a.75.75 0 01-.02-1.06z"
              clip-rule="evenodd"
          />
        </svg>

        <div v-if="showDropdown" class="film-dropdown">
          <div
              v-for="film in sortedFilms"
              :key="film.id"
              class="film-item"
              :class="{ active: film.id === currentFilm.id }"
              @click="goToDetail(film.id)"
          >
            <img :src="film.thumbnail" alt="" class="film-thumb" />
            <span class="film-title">{{ film.title }}</span>
          </div>
        </div>

        <div class="film-meta">
          <span>{{ currentFilm.category || "DOCUMENTARY" }}</span>
          <span>{{ currentFilm.year }}</span>
          <span>{{ currentFilm.duration || "1h 42m" }}</span>
        </div>
      </div>

      <div class="ticket-menu" @click.stop="toggleMenu">
        <svg
            v-if="!menuOpen"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="menu-icon"
        >
          <path
              fill-rule="evenodd"
              d="M3.75 6.75A.75.75 0 014.5 6h15a.75.75 0 010 1.5H4.5a.75.75 0 01-.75-.75zm0 5.25a.75.75 0 01.75-.75h15a.75.75 0 010 1.5H4.5a.75.75 0 01-.75-.75zm.75 4.5a.75.75 0 000 1.5h15a.75.75 0 000-1.5H4.5z"
              clip-rule="evenodd"
          />
        </svg>

        <svg
            v-else
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="menu-icon"
        >
          <path
              fill-rule="evenodd"
              d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z"
              clip-rule="evenodd"
          />
        </svg>
      </div>
    </div>

    <div v-if="menuOpen" class="menu-panel">
      <ul class="menu-list">
        <li @click="goToPage('work')">01 WORK</li>
        <li @click="goToPage('about')">02 ABOUT</li>
        <li @click="goToPage('contact')">03 CONTACT</li>
      </ul>
      <div class="menu-footer">
        <div class="links">
          <a href="#">COOKIE</a>
          <a href="#">TERMS</a>
          <a href="#">PRIVACY</a>
        </div>
        <div class="socials">
          <a href="#"><i class="fab fa-instagram"></i></a>
          <a href="#"><i class="fab fa-facebook-f"></i></a>
          <a href="#"><i class="fab fa-linkedin-in"></i></a>
        </div>
        <p>©2024. SIENA FILM FOUNDATION.</p>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { films } from "../data/films.js";

const router = useRouter();

const currentFilm = ref(films[0]);
const showDropdown = ref(false);
const menuOpen = ref(false);

const sortedFilms = computed(() => {
  return [currentFilm.value, ...films.filter((f) => f.id !== currentFilm.value.id)];
});

function toggleDropdown() {
  showDropdown.value = !showDropdown.value;
}

function toggleMenu() {
  menuOpen.value = !menuOpen.value;
}

function goToDetail(id) {
  showDropdown.value = false;
  router.push(`/film/${id}`);
}

function goToPage(pageName) {
  menuOpen.value = false;
  router.push(`/${pageName}`);
}

function goToHome() {
  router.push("/")
}
</script>

<style scoped>
.ticket-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: transparent;
  width: 171vh;
  margin: 0;
  color: #fff;
  padding: 6px 40px;
  font-family: "Archivo", sans-serif;
  position: fixed;
}

.ticket-left {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  cursor: pointer;
}
.logo {
  font-size: 1.8rem;
  font-weight: 800;
  letter-spacing: 2px;
}
.subtitle {
  font-size: 0.65rem;
  letter-spacing: 3px;
  color: #aaa;
  margin-top: -4px;
}

.ticket-right-combined {
  display: flex;
  align-items: center;
  gap: 16px;
}

.ticket-center {
  background: #f7f4ef;
  color: #000;
  border-radius: 8px;
  padding: 10px 20px;
  min-width: 300px;
  display: flex;
  align-items: center;
  gap: 10px;
  position: relative;
  cursor: pointer;
}
.film-thumb {
  width: 32px;
  height: 32px;
  border-radius: 4px;
  object-fit: cover;
}
.film-title {
  font-weight: 700;
  font-size: 0.9rem;
}
.arrow {
  width: 18px;
  height: 18px;
  margin-left: auto;
}
.film-meta {
  display: flex;
  align-items: center;
  font-size: 0.7rem;
  color: #555;
}
.film-meta span {
  margin-right: 10px;
  letter-spacing: 1px;
}

.film-dropdown {
  position: absolute;
  top: 60px;
  left: 0;
  background: #f7f4ef;
  border: 0.01rem solid white;
  border-radius: 8px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
  overflow: hidden;
  width: 280px;
  z-index: 50;
}
.film-item {
  display: flex;
  align-items: center;
  padding: 10px 14px;
  border-bottom: 1px dashed #ccc;
  transition: background 0.3s ease;
  cursor: pointer;
  gap: 8px;
}
.film-item:hover {
  background: #ece8e1;
}
.film-item.active {
  background: #000;
  color: #fff;
}

.ticket-menu .menu-icon {
  width: 24px;
  height: 24px;
  cursor: pointer;
}

.menu-panel {
  position: absolute;
  text-align: left;
  top: 100px;
  right: 40px;
  background: #f7f4ef;
  color: #000;
  border-radius: 10px;
  padding: 30px;
  width: 240px;
  z-index: 100;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
}
.menu-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.menu-list li {
  font-weight: 700;
  font-size: 1.1rem;
  margin-bottom: 16px;
}
.menu-footer {
  border-top: 1px dashed #aaa;
  margin-top: 20px;
  padding-top: 15px;
  font-size: 0.7rem;
  text-align: center;
}
.links {
  display: flex;
  justify-content: space-around;
  margin-bottom: 8px;
}
.socials a {
  margin: 0 6px;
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
    gap: 40px;
    padding: 0 60px;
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
  .film-title {
    font-size: 2.2rem;
    line-height: 1.1;
  }

  .film-meta {
    grid-template-columns: 1fr;
    gap: 6px;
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
    left: 0;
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
    width: 102%;
  }

  .ticket-center {
    min-width: unset;
    padding: 6px 10px;
    font-size: 0.8rem;
  }

  .film-title {
    font-size: 0.8rem !important;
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
    top: 150px;
    right: 0 !important;
    left: 10px !important;
    width: 80% !important;
    padding: 20px;
    z-index: 300;
  }

  .ticket-menu .menu-icon {
    width: 24px;
    height: 24px;
    cursor: pointer;
    position: relative;
    top: -65px;
    right: 30px;
  }

  .menu-list li {
    font-size: 0.6rem !important;
  }

  .menu-footer {
    font-size: 0.55rem;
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
