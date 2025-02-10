<template>
  <div v-if="errorMessage" class="course-details-container">
    <p>{{ errorMessage }}</p>
    <button @click="$router.go(-1)">Retour</button>
  </div>
  <div v-else class="course-details-container">
    <button @click="$router.go(-1)">Retour</button>
    <p><strong>Professeur :</strong> {{ course.professor.username }}</p>
    <h1>{{ course.title }}</h1>
    <p>{{ course.description }}</p>

    <h2>Contenu du cours</h2>
    <div v-if="course.sections.length > 0">
      <div 
        v-for="(section, index) in course.sections" 
        :key="section.id" 
        class="section-item"
        :class="{ 'section-title': section.section_type === 'title' && index > 0 }"
      >
        <h3 v-if="section.section_type === 'title'">{{ section.title }}</h3>
        
        <p v-if="section.section_type === 'text'">{{ section.content }}</p>
        
        <div v-if="section.section_type === 'file'">
          <img v-if="section.file_type.includes('image')" :src="section.file_path" alt="Image du cours" class="course-image" />
          <audio v-else-if="section.file_type.includes('audio')" :src="section.file_path" controls></audio>
          <a v-else :href="section.file_path" target="_blank" class="download-link">
            Télécharger le fichier ({{ section.file_type }})
          </a>
        </div>
        
        <div v-else-if="section.section_type === 'exercise'" class="section-item-div exercise-section">
          <button 
            v-if="section.exercise" 
            @click="goToExercise(section.exercise)"
          >
            Faire l'exercice
          </button>
        </div>
      </div>
    </div>
    <p v-else>Aucune section disponible.</p>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      course: {
        title: "",
        description: "",
        professor: {},
        sections: [],
      },
      errorMessage: null,
    };
  },
  methods: {
    async fetchCourse() {
      try {
        const courseId = this.$route.params.id;
        const response = await axios.get(`${process.env.VUE_APP_API_URL}/user/courses/${courseId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        this.course = response.data.course;
      } catch (error) {
        console.error("Erreur lors de la récupération du cours :", error.response?.data.error);
        this.errorMessage = error.response?.data.error;
      }
    },
    goToExercise(exerciseId) {
      this.$router.push(`/course-exercise/${exerciseId}`);
    },
  },
  mounted() {
    this.fetchCourse();
  },
};
</script>

<style scoped>
.course-details-container {
  padding: 20px;
}
.section-item {
  margin-bottom: 5px;
}
.section-title {
  margin-top: 80px;
}
.course-image {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
  margin-top: 10px;
}
audio {
  width: 100%;
  margin-top: 10px;
}
.download-link {
  display: inline-block;
  padding: 10px 15px;
  background-color: #007bff;
  color: white;
  text-decoration: none;
  border-radius: 5px;
  margin-top: 10px;
}
.download-link:hover {
  background-color: #0056b3;
}
button {
  padding: 8px 12px;
  background: #007bff;
  color: white;
  border: none;
  cursor: pointer;
  margin-top: 20px;
}
button:hover {
  background: #0056b3;
}
.exercise-section {
  border: 1px solid #ccc;
  padding: 10px;
  border-radius: 5px;
  background: #070707;
}
</style>
