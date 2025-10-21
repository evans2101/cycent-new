<!--<template>-->
<!--  <div>-->
<!--    <Hero :videoSrc="heroVideo" />-->
<!--    <ProjectsGrid :projects="projects" @open="openModal" />-->
<!--    <ProjectModal :project="activeProject" @close="activeProject=null" />-->
<!--  </div>-->
<!--</template>-->

<!--<script>-->
<!--import Hero from '../components/Hero.vue'-->
<!--import ProjectsGrid from '../components/ProjectsGrid.vue'-->
<!--import ProjectModal from '../components/ProjectModal.vue'-->
<!--import axios from 'axios'-->
<!--import { ref, onMounted } from 'vue'-->

<!--export default {-->
<!--  components: { Hero, ProjectsGrid, ProjectModal },-->
<!--  setup() {-->
<!--    const projects = ref([])-->
<!--    const activeProject = ref(null)-->
<!--    const heroVideo = '/placeholder-assets/hero-loop.mp4'-->

<!--    onMounted(async () => {-->
<!--      const res = await axios.get('/api/projects')-->
<!--      projects.value = res.data-->
<!--    })-->

<!--    function openModal(p) { activeProject.value = p }-->

<!--    return { projects, activeProject, heroVideo, openModal }-->
<!--  }-->
<!--}-->
<!--</script>-->

<template>
  <main>
    <div class="header">
      <HeaderTicket />
    </div>
    <FilmSection />
  </main>
</template>

<script setup>
import FilmSection from '../components/FilmSection.vue';
import HeaderTicket from "../components/HeaderTicket.vue";
</script>

<style scoped>
main {
  background: black;
}
.header {
  position: absolute;
  z-index: 99;
}
</style>
