<template>
    <div class="courses-list-container">
      <h1>Liste des Cours</h1>
  
      <input v-model="searchQuery" @input="fetchCourses" placeholder="Rechercher un cours par titre ou professeur..." />
  
      <div v-if="courses.length > 0">
        <ul>
          <li v-for="course in courses" :key="course.id">
            <h3>{{ course.title }}</h3>
            <p>{{ course.description }}</p>
            <p><strong>Professeur :</strong> {{ course.professor.username }}</p>
            <button @click="viewCourse(course.id)">Voir le cours</button>
          </li>
        </ul>
      </div>
      <p v-else>Aucun cours trouvé.</p>
    </div>
  </template>
  
  <script>
  import axios from "axios";
  
  export default {
    data() {
      return {
        courses: [],
        searchQuery: "",
      };
    },
    methods: {
      async fetchCourses() {
        try {
          const response = await axios.get(`${process.env.VUE_APP_API_URL}/user/courses`, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            params: { search: this.searchQuery },
          });
          this.courses = response.data.courses;
        } catch (error) {
          console.error("Erreur lors de la récupération des cours :", error.response?.data || error);
        }
      },
      viewCourse(courseId) {
        this.$router.push(`/course/${courseId}`);
      },
    },
    mounted() {
      this.fetchCourses();
    },
  };
  </script>
  
  <style scoped>
  .courses-list-container {
    padding: 20px;
  }
  input {
    width: 100%;
    margin-bottom: 20px;
  }
  ul {
    list-style-type: none;
    padding: 0;
  }
  li {
    border-bottom: 1px solid #ddd;
    padding: 10px 0;
  }
  button {
    padding: 8px 12px;
    background: #007bff;
    color: white;
    border: none;
    cursor: pointer;
    margin-top: 5px;
  }
  button:hover {
    background: #0056b3;
  }
  </style>
  