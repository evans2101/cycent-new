import { createApp } from "vue";
import App from "./App.vue";
import router from "../src/router/index.js";
import gsapDirective from "./directives/gsap.js";
import "./style.css";

const app = createApp(App);
app.directive("gsap", gsapDirective);
app.use(router);
app.mount("#app");
