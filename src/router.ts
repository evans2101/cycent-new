import { createRouter, createWebHistory } from "vue-router";
import Home from "./pages/Home.vue";
import FilmDetail from "./pages/FilmDetail.vue";

const routes = [
    { path: "/", name: "Home", component: Home },
    { path: "/film/:id", name: "FilmDetail", component: FilmDetail, props: true }
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;
