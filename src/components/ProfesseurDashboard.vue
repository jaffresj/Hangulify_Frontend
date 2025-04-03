<template>
  <div>
    <div v-if="isLoading" class="loading-container">
      <p>{{ $t('dashboard.loading') }}</p>
    </div>
    <div v-else>
      <div v-if="isLoggedIn && user?.role == 'professeur'" class="dashboard-container">
        <h1 class="text-center">{{ $t('dashboard.professorDashboard') }}</h1>

        <nav class="dashboard-nav">
          <button 
            class="btn" 
            :class="{ active: currentSection === 'courses' }" 
            @click="currentSection = 'courses'"
          >
            {{ $t('dashboard.nav.courses') }}
          </button>
          <button 
            class="btn" 
            :class="{ active: currentSection === 'homeworks' }" 
            @click="currentSection = 'homeworks'"
          >
            {{ $t('dashboard.nav.homeworks') }}
          </button>
          <button 
            class="btn" 
            :class="{ active: currentSection === 'students' }" 
            @click="currentSection = 'students'"
          >
            {{ $t('dashboard.nav.students') }}
          </button>
        </nav>

        <section v-if="currentSection === 'courses'">
          <CourseManager />
        </section>

        <section v-if="currentSection === 'homeworks'">
          <HomeworkManager />
        </section>

        <section v-if="currentSection === 'students'">
          <StudentManager />
        </section>
      </div>
      <div v-else class="loading-container">
        <p>{{ $t('dashboard.accessDenied') }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import CourseManager from "@/components/CourseManager.vue";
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
    HomeworkManager,
    StudentManager,
  },
  setup() {
    const userStore = useUserStore();
    return {
      userStore,
    };
  },
};
</script>

<style scoped>
.dashboard-container {
  padding: 35px;
  background-color: var(--background-color);
  color: var(--text-color);
}

.dashboard-nav {
  display: flex;
  gap: 20px;
  margin: 30px 0;
  justify-content: center;
}

.dashboard-nav .btn.active {
  background-color: var(--button-hover);
  color: var(--text-color2);
  border: 1px solid var(--button-hover);
}

.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  text-align: center;
  font-size: 18px;
  color: var(--text-color);
}

h1 {
  margin-bottom: 20px;
}
</style>