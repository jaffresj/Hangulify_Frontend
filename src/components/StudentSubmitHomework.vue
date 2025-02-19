<template>
  <div class="student-submit-homework">
    <h2>Rendre le devoir</h2>
    <div v-if="loading">
      <p>Chargement...</p>
    </div>
    <div v-else-if="homework">
      <h3>{{ homework.title }}</h3>
      <p>{{ homework.description }}</p>
      <p>Date limite : {{ formatDate(homework.due_date) }}</p>

      <!-- Pour un exercice interactif, on affiche les questions -->
      <div v-if="homework.exercise">
        <p>Ceci est un exercice interactif. Veuillez répondre aux questions ci-dessous :</p>
        <div 
          v-for="(question, index) in homework.exercise.ExerciseQuestions" 
          :key="question.id" 
          class="question-item"
        >
          <p>{{ index + 1 }}. {{ question.question_text }}</p>
          
          <div v-if="question.question_type === 'text'">
            <input 
              v-model="answers[question.id]" 
              type="text" 
              placeholder="Votre réponse"
            />
          </div>
          
          <div v-else-if="question.question_type === 'multiple_choice'">
            <div v-for="option in parseOptions(question.options)" :key="option">
              <label>
                <input 
                  type="radio" 
                  :name="'question-' + question.id" 
                  :value="option" 
                  v-model="answers[question.id]"
                />
                {{ option }}
              </label>
            </div>
          </div>
        </div>
        <button @click="submitInteractive">Soumettre vos réponses</button>
      </div>

      <!-- Pour un devoir de document, on propose l'upload -->
      <div v-else-if="homework.file_path">
        <p>Ceci est un devoir document. Veuillez uploader votre document :</p>
        <input type="file" accept="application/pdf" @change="handleFileUpload" />
        <button @click="submitDocument">Soumettre le document</button>
      </div>
    </div>
    <div v-if="message" class="message success">{{ message }}</div>
    <div v-if="error" class="message error">{{ error }}</div>
  </div>
</template>

<script>
import axios from 'axios';
export default {
  name: "StudentSubmitHomework",
  data() {
    return {
      homework: null,
      loading: false,
      // On stocke les réponses dans un objet où la clé est l'id de la question
      answers: {},
      documentFile: null,
      message: '',
      error: ''
    };
  },
  methods: {
    async fetchHomework() {
      this.loading = true;
      try {
        const response = await axios.get(
          `${process.env.VUE_APP_API_URL}/student/homework/${this.$route.params.id}`,
          { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
        );
        this.homework = response.data.homework;
      } catch (err) {
        console.error("Erreur lors de la récupération du devoir", err);
        this.error = "Erreur lors de la récupération du devoir";
      } finally {
        this.loading = false;
      }
    },
    handleFileUpload(event) {
      this.documentFile = event.target.files[0];
    },
    async submitInteractive() {
      this.message = '';
      this.error = '';
      const unanswered = this.homework.exercise.ExerciseQuestions.some(question => {
        const answer = this.answers[question.id];
        return !answer || (typeof answer === "string" && answer.trim() === "");
      });
      if (unanswered) {
        window.alert("Veuillez répondre à toutes les questions avant de soumettre l'exercice.");
        return;
      }
      try {
        const payload = {
          homework_id: this.homework.id,
          answers: Object.keys(this.answers).map(qId => ({
            question_id: parseInt(qId),
            response: this.answers[qId]
          }))
        };
        const response = await axios.post(
          `${process.env.VUE_APP_API_URL}/student/homeworks/${this.$route.params.id}/submit-interactive`,
          payload,
          { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
        );
        this.message = response.data.message;
      } catch (err) {
        console.error("Erreur lors de la soumission interactive", err);
        this.error = "Erreur lors de la soumission interactive";
      }
    },
    async submitDocument() {
      this.message = '';
      this.error = '';
      if (!this.documentFile) {
        this.error = "Veuillez sélectionner un document.";
        return;
      }
      try {
        const formData = new FormData();
        formData.append("homework_id", this.homework.id);
        formData.append("document", this.documentFile);
        const response = await axios.post(
          `${process.env.VUE_APP_API_URL}/student/homeworks/${this.$route.params.id}/submit`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`,
              "Content-Type": "multipart/form-data"
            }
          }
        );
        this.message = response.data.message;
      } catch (err) {
        console.error("Erreur lors de la soumission du document", err);
        this.error = "Erreur lors de la soumission du document";
      }
    },
    parseOptions(options) {
      try {
        return options ? JSON.parse(options).map(opt => opt.trim()) : [];
      } catch (e) {
        return [];
      }
    },
    formatDate(dateStr) {
      const date = new Date(dateStr);
      return date.toLocaleDateString();
    }
  },
  mounted() {
    this.fetchHomework();
  }
};
</script>

<style scoped>
.student-submit-homework {
  padding: 20px;
}
.question-item {
  margin-bottom: 20px;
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
