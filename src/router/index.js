import { createRouter, createWebHistory } from "vue-router";
import Home from "../pages/Home.vue";
import FilmDetail from "../pages/FilmDetail.vue";
import Work from "../pages/Work.vue";
import About from "../pages/About.vue"

const routes = [
    { path: "/", name: "Home", component: Home },
    { path: "/film/:id", name: "FilmDetail", component: FilmDetail, props: true },
    { path: "/work", name: "Work", component: Work  },
    { path: "/about", name: "About", component: About }
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;
