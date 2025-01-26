<template>
    <div v-if="isLoading" class="loading">
      <p>Chargement en cours...</p>
    </div>
    <div v-else>
      <div v-if="isLoggedIn && user?.role == 'professeur'" class="dashboard-container">
        <h1>Tableau de bord - Professeur</h1>
    
        <nav class="dashboard-nav">
          <button @click="currentSection = 'courses'">Cours</button>
          <button @click="currentSection = 'exercises'" disabled>Exercices</button>
          <button @click="currentSection = 'homeworks'" disabled>Travaux Maison</button>
          <button @click="currentSection = 'students'" disabled>Gestion des étudiants</button>
        </nav>
    
        <section v-if="currentSection === 'courses'">
          <h2>Gestion des cours</h2>
          <CourseManager />
        </section>
    
        <section v-if="currentSection === 'exercises'">
          <h2>Gestion des exercices</h2>
          <ExerciseManager />
        </section>
    
        <section v-if="currentSection === 'homeworks'">
          <h2>Gestion des travaux maison</h2>
          <HomeworkManager />
        </section>
    
        <section v-if="currentSection === 'students'">
          <h2>Gestion des étudiants</h2>
          <StudentManager />
        </section>
      </div>
      <div v-else class="loading">
        <p>Vous n'avez pas accès à cette page.</p>
      </div>
    </div>
  </template>
  
  <script>
  import CourseManager from "@/components/CourseManager.vue";
  import ExerciseManager from "@/components/ExerciseManager.vue";
  import HomeworkManager from "@/components/HomeworkManager.vue";
  import StudentManager from "@/components/StudentManager.vue";
  import { useUserStore } from "@/stores/userStore";
  
  export default {
    name: "ProfessorDashboard",
    computed: {
      isLoggedIn() {
        return this.userStore.token && this.userStore.user;
      },
      user() {
        return this.userStore.user;
      },
      isLoading() {
        return this.userStore.isLoading;
      },
    },
    data() {
      return {
        currentSection: "courses",
      };
    },
    components: {
      CourseManager,
      ExerciseManager,
      HomeworkManager,
      StudentManager,
    },
    setup() {
      const userStore = useUserStore();
  
      return {
        userStore,
      };
    }
  };
  </script>
  