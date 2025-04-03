import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./router";
import { useUserStore } from "@/stores/userStore";
import "./assets/global.css";
import i18n from "./i18n";
import { createHead } from "@vueuse/head"; 

const head = createHead();

async function initializeApp() {
  const app = createApp(App);

  app.use(createPinia());
  app.use(router);
  app.use(i18n); 
  app.use(head);

  const userStore = useUserStore();
  await userStore.autoLogin();

  app.mount("#app");
}

initializeApp().catch((err) => {
  console.error("Erreur lors de l'initialisation de l'application :", err);
});
