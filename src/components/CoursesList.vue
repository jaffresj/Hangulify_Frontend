<template>
    <div class="block-formB">
      <h1 class="text-center">Liste des cours</h1>
      <input v-model="searchQuery" @input="fetchCourses" placeholder="Rechercher un cours par titre ou professeur..." class="form-control search-bar" />
      <div v-if="courses.length">
        <ul>
          <li v-for="course in courses" :key="course.id" class="course-item">
            <router-link :to="`/course/${course.id}`" class="course-link">
              <h2>{{ course.title }}</h2>
              <p>{{ course.description }}</p>
              <p><strong>Professeur :</strong> {{ course.professor.username }}</p>
            </router-link>
          </li>
        </ul>
      </div>
      <div v-else class="text-center">
        <p>Aucun cours disponible.</p>
      </div>
    </div>
  </template>
  
  <script>
  import axios from 'axios';
  
  export default {
    data() {
      return {
        courses: [],
        searchQuery: ""
      };
    },
    mounted() {
      this.fetchCourses();
    },
    methods: {
      async fetchCourses() {
        try {
          const response = await axios.get(`${process.env.VUE_APP_API_URL}/user/courses`, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            },
            params: { search: this.searchQuery },
          });
          this.courses = response.data.courses;
        } catch (error) {
          console.error("Erreur lors de la récupération des cours :", error);
        }
      }
    }
  };
  </script>
  
  <style scoped>
  .block-formB {
    padding: 35px;
    background-color: var(--background-color);
    color: var(--text-color);
  }
  
  .course-item {
    margin-bottom: 20px;
    padding: 15px;
    border: 1px solid var(--input-border);
    border-radius: 5px;
    transition: background-color 0.3s ease;
  }
  
  .course-item:hover {
    background-color: var(--menu-btn-hover);
  }
  
  .course-link {
    color: var(--text-color);
    text-decoration: none;
    display: block;
  }
  
  .course-link h2 {
    margin: 0 0 5px;
  }
  
  ul {
    list-style-type: none;
    padding: 0;
    max-height: 55vh;
    overflow-y: auto;
  }
  
  .course-link p {
    margin: 0;
    line-height: 1.4;
  }
  
  h1 {
    margin-bottom: 30px;
  }
  </style>