<template>
  <div class="homework-manager">
    <h2>Gestion des travaux maison</h2>

    <!-- Formulaire d'assignation d'un nouveau devoir -->
    <div class="assignment-section">
      <h3>Assigner un nouveau devoir</h3>
      <!-- On précise l'enctype pour l'upload de fichier -->
      <form @submit.prevent="assignHomework" class="assignment-form" enctype="multipart/form-data">
        <div class="form-group">
          <input
            v-model="newHomework.title"
            placeholder="Titre du devoir"
            class="input-field"
            required
          />
        </div>
        <div class="form-group">
          <textarea
            v-model="newHomework.description"
            placeholder="Description du devoir"
            class="input-field"
            required
          ></textarea>
        </div>
        <div class="form-group">
          <input
            type="date"
            v-model="newHomework.due_date"
            class="input-field"
            required
          />
        </div>

        <!-- Choix du type de contenu -->
        <div class="form-group">
          <label>Type de contenu :</label>
          <div class="radio-group">
            <label>
              <input
                type="radio"
                value="exercise"
                v-model="newHomework.homeworkContentType"
              />
              Exercice
            </label>
            <label>
              <input
                type="radio"
                value="document"
                v-model="newHomework.homeworkContentType"
              />
              Document
            </label>
          </div>
        </div>

        <!-- Si l'option Exercice est sélectionnée -->
        <div class="form-group" v-if="newHomework.homeworkContentType === 'exercise'">
          <label>Choisir l'exercice :</label>
          <select v-model="newHomework.exercise_id" class="input-field" required>
            <option value="">Sélectionnez un exercice</option>
            <option v-for="exercise in exercises" :key="exercise.id" :value="exercise.id">
              {{ exercise.title }}
            </option>
          </select>
        </div>

        <!-- Si l'option Document est sélectionnée -->
        <div class="form-group" v-if="newHomework.homeworkContentType === 'document'">
          <label>Choisir un document (PDF) :</label>
          <input
            type="file"
            accept="application/pdf"
            @change="handleDocumentUpload"
            class="input-field"
            required
          />
        </div>

        <!-- Sélection des étudiants -->
        <div class="form-group">
          <label>Étudiants :</label>
          <div v-if="students.length">
            <div v-for="student in students" :key="student.id" class="checkbox-group">
              <input
                type="checkbox"
                :id="'student-' + student.id"
                :value="student.id"
                v-model="newHomework.student_ids"
              />
              <label :for="'student-' + student.id">
                {{ student.username }} ({{ student.email }})
              </label>
            </div>
          </div>
          <div v-else>
            <p>Chargement des étudiants...</p>
          </div>
        </div>

        <button type="submit" class="assign-btn">Assigner le devoir</button>
      </form>

      <!-- Affichage des messages -->
      <div v-if="message" class="message success">{{ message }}</div>
      <div v-if="error" class="message error">{{ error }}</div>
    </div>

    <!-- Liste des devoirs assignés -->
    <div class="homework-list-section">
      <h3>Liste des devoirs assignés</h3>
      <input
        v-model="searchQuery"
        placeholder="Rechercher..."
        class="search-bar"
      />
      <div v-if="loadingHomeworks">
        <p>Chargement des devoirs...</p>
      </div>
      <table v-else class="homeworks-table">
        <thead>
          <tr>
            <th>Titre</th>
            <th>Description</th>
            <th>Date limite</th>
            <th>Contenu</th>
            <th>Étudiant</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="homework in filteredHomeworks" :key="homework.id">
            <td>{{ homework.title }}</td>
            <td>{{ homework.description }}</td>
            <td>{{ formatDate(homework.due_date) }}</td>
            <td>
              <template v-if="homework.exercise">
                {{ homework.exercise.title }}
              </template>
              <template v-else-if="homework.file_path">
                <a :href="homework.file_path" target="_blank">Document PDF</a>
              </template>
            </td>
            <td>
              {{ homework.student.username }} ({{ homework.student.email }})
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'HomeworkManager',
  data() {
    return {
      students: [],
      homeworks: [],
      exercises: [],
      searchQuery: '',
      newHomework: {
        title: '',
        description: '',
        due_date: '',
        homeworkContentType: 'exercise', // Valeur par défaut
        exercise_id: '',
        documentFile: null, // Pour stocker le fichier sélectionné
        student_ids: []
      },
      message: '',
      error: '',
      loadingHomeworks: false
    };
  },
  computed: {
    filteredHomeworks() {
      if (!this.searchQuery) return this.homeworks;
      const query = this.searchQuery.toLowerCase();
      return this.homeworks.filter(hw => {
        return (
          hw.title.toLowerCase().includes(query) ||
          hw.description.toLowerCase().includes(query) ||
          (hw.student.username && hw.student.username.toLowerCase().includes(query)) ||
          (hw.student.email && hw.student.email.toLowerCase().includes(query))
        );
      });
    }
  },
  methods: {
    async fetchStudents() {
      try {
        const response = await axios.get(
          `${process.env.VUE_APP_API_URL}/professor/students`,
          {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
          }
        );
        this.students = response.data;
      } catch (err) {
        console.error("Erreur lors de la récupération des étudiants :", err);
      }
    },
    async fetchAssignedHomeworks() {
      this.loadingHomeworks = true;
      try {
        const response = await axios.get(
          `${process.env.VUE_APP_API_URL}/professor/homeworks`,
          {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
          }
        );
        this.homeworks = response.data.homeworks;
      } catch (err) {
        console.error("Erreur lors de la récupération des devoirs :", err);
      } finally {
        this.loadingHomeworks = false;
      }
    },
    async fetchExercises() {
      try {
        const response = await axios.get(
          `${process.env.VUE_APP_API_URL}/professor/exercises`,
          {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
          }
        );
        this.exercises = response.data.exercises;
      } catch (err) {
        console.error("Erreur lors de la récupération des exercices :", err);
      }
    },
    handleDocumentUpload(event) {
      const file = event.target.files[0];
      this.newHomework.documentFile = file;
    },
    async assignHomework() {
      this.message = '';
      this.error = '';

      if (!this.newHomework.student_ids.length) {
        this.error = "Veuillez sélectionner au moins un étudiant.";
        return;
      }
      if (this.newHomework.homeworkContentType === 'exercise' && !this.newHomework.exercise_id) {
        this.error = "Veuillez sélectionner un exercice.";
        return;
      }
      if (this.newHomework.homeworkContentType === 'document' && !this.newHomework.documentFile) {
        this.error = "Veuillez sélectionner un document.";
        return;
      }

      try {
        let payload, config;
        if (this.newHomework.homeworkContentType === 'document') {
          payload = new FormData();
          payload.append("title", this.newHomework.title);
          payload.append("description", this.newHomework.description);
          payload.append("due_date", this.newHomework.due_date);
          payload.append("student_ids", JSON.stringify(this.newHomework.student_ids));
          payload.append("exercise_id", "");
          payload.append("document", this.newHomework.documentFile);
          config = {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`,
              "Content-Type": "multipart/form-data"
            }
          };
        } else {
          payload = {
            title: this.newHomework.title,
            description: this.newHomework.description,
            due_date: this.newHomework.due_date,
            exercise_id: this.newHomework.exercise_id,
            student_ids: this.newHomework.student_ids
          };
          config = {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`,
              "Content-Type": "application/json"
            }
          };
        }

        const response = await axios.post(
          `${process.env.VUE_APP_API_URL}/professor/homeworks`,
          payload,
          config
        );
        this.message = response.data.message;
        this.newHomework.title = '';
        this.newHomework.description = '';
        this.newHomework.due_date = '';
        this.newHomework.exercise_id = '';
        this.newHomework.documentFile = null;
        this.newHomework.student_ids = [];
        this.newHomework.homeworkContentType = 'exercise';
        this.fetchAssignedHomeworks();
      } catch (err) {
        console.error("Erreur lors de l'assignation du devoir :", err);
        this.error =
          err.response?.data?.error ||
          "Erreur lors de l'assignation du devoir";
      }
    },
    formatDate(dateStr) {
      const date = new Date(dateStr);
      return date.toLocaleDateString();
    }
  },
  mounted() {
    this.fetchStudents();
    this.fetchAssignedHomeworks();
    this.fetchExercises();
  }
};
</script>

<style scoped>
/* Exemples de styles – à adapter selon vos besoins */
.input-field {
  width: 100%;
  padding: 8px;
  margin-top: 5px;
  box-sizing: border-box;
}
.assign-btn {
  background-color: #007bff;
  color: white;
  border: none;
  padding: 8px 12px;
  cursor: pointer;
}
.assign-btn:hover {
  background-color: #0056b3;
}
.message {
  margin-top: 10px;
  padding: 8px;
  border-radius: 4px;
}
.success {
  background-color: #d4edda;
  color: #155724;
}
.error {
  background-color: #f8d7da;
  color: #721c24;
}
</style>
