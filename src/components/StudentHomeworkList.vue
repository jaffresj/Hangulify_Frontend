<template>
    <div class="student-homework-list">
      <h2>Mes devoirs</h2>
      <div v-if="loading">
        <p>Chargement des devoirs...</p>
      </div>
      <div v-else>
        <ul>
          <li v-for="hw in homeworks" :key="hw.id">
            <h3>{{ hw.title }}</h3>
            <p>{{ hw.description }}</p>
            <p>Date limite : {{ formatDate(hw.due_date) }}</p>
            <p v-if="hw.exercise">
              Type : Exercice - {{ hw.exercise.title }}
            </p>
            <p v-else-if="hw.file_path">
              Type : Document
            </p>
            <button @click="goToSubmission(hw.id)">Rendre</button>
          </li>
        </ul>
      </div>
    </div>
  </template>
  
  <script>
  import axios from 'axios';
  export default {
    name: "StudentHomeworkList",
    data() {
      return {
        homeworks: [],
        loading: false,
      };
    },
    methods: {
      async fetchHomeworks() {
        this.loading = true;
        try {
          const response = await axios.get(
            `${process.env.VUE_APP_API_URL}/student/homeworks`,
            { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
          );
          this.homeworks = response.data.homeworks;
        } catch (error) {
          console.error("Erreur lors de la récupération des devoirs", error);
        } finally {
          this.loading = false;
        }
      },
      formatDate(dateStr) {
        const date = new Date(dateStr);
        return date.toLocaleDateString();
      },
      goToSubmission(homeworkId) {
        this.$router.push(`/student-submit-homework/${homeworkId}`);
      },
    },
    mounted() {
      this.fetchHomeworks();
    },
  };
  </script>
  
  <style scoped>
  /* Ajoutez vos styles ici */
  </style>
  