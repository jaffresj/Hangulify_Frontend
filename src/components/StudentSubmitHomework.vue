<template>
  <div class="student-submit-homework block-formB">
    <h2 class="text-center">{{ $t('studentSubmitHomework.title') }}</h2>
    <div v-if="loading" class="loading-container">
      <p>{{ $t('studentSubmitHomework.loading') }}</p>
    </div>
    <div v-if="submitOk">
      {{ $t('studentSubmitHomework.alreadySubmitted') }}
      <div v-if="comment">
        <p>Comment:</p>
        <p>{{ comment }}</p>
      </div>
    </div>
    <div v-else-if="homework">
      <div v-if="isPastDue">
        <p>{{ $t('studentSubmitHomework.pastDue') }}</p>
      </div>
      <div v-else>
        <h3>{{ homework.title }}</h3>
        <p>{{ homework.description }}</p>
        <p>
          {{ $t('studentSubmitHomework.dueDateLabel') }}
          {{ formatDate(homework.due_date) }}
        </p>

        <div>
          <a :href="homework.file_path" target="_blank" class="download-link">
            {{ $t('studentSubmitHomework.downloadLink') }}
          </a>
          <p>{{ $t('studentSubmitHomework.uploadInstruction') }}</p>
          <input type="file" @change="handleFileUpload" class="form-control input-file" />
          <button @click="submitDocument" class="btn btnSp">
            {{ $t('studentSubmitHomework.submitButton') }}
          </button>
        </div>
      </div>
    </div>
    <div v-if="message" class="message success">{{ message }}</div>
    <div v-if="error" class="message error">{{ error }}</div>

    <div class="back-button btn-group">
      <button class="btn btn-secondary no-width" @click="$router.push('/student-homework-list')">
        {{ $t('studentSubmitHomework.backToList') }}
      </button>
    </div>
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
      answers: {},
      documentFile: null,
      message: '',
      error: '',
      submitOk: false,
      comment: '',
    };
  },
  computed: {
    isPastDue() {
      if (!this.homework || !this.homework.due_date) return false;
      const dueDate = new Date(this.homework.due_date);
      const now = new Date();
      return now > dueDate;
    }
  },
  methods: {
    async fetchHomework() {
      this.loading = true;

      try {
        const response = await axios.get(
            `${process.env.VUE_APP_API_URL}/student/homework/${this.$route.params.id}/submit`,
            { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
        );

        const message = response.data.message;

        if (message == "Devoir déja soumis") {
          this.submitOk = true;
          this.comment = response.data.comment;
        }
      } catch (err) {
        console.error("Erreur lors de la récupération du devoir", err);
        this.error = err.response?.data?.error || "Erreur lors du chargement du devoir.";
      }

      if (this.submitOk) {
        this.loading = false;
        return;
      }

      try {
        const response = await axios.get(
          `${process.env.VUE_APP_API_URL}/student/homework/${this.$route.params.id}`,
          { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
        );
        this.homework = response.data.homework;
      } catch (err) {
        console.error("Erreur lors de la récupération du devoir", err);
        this.error = err.response?.data?.error || "Erreur lors du chargement du devoir.";
      } finally {
        this.loading = false;
      }
    },
    handleFileUpload(event) {
      const maxSize = 12 * 1024 * 1024; // 12 MB

      this.documentFile = event.target.files[0];
      if (this.documentFile && this.documentFile.size > maxSize) {
        alert(`La taille du fichier dépasse la limite autorisée de 12 MB.`);
        event.target.value = null;
        this.documentFile = null;
      }
    },
    async submitDocument() {
      if (this.isPastDue) {
        window.alert("La date limite est dépassée, vous ne pouvez plus soumettre ce devoir.");
        return;
      }
      this.message = '';
      this.error = '';
      if (!this.documentFile) {
        this.error = "Veuillez sélectionner un document.";
        return;
      }

      try {
        const formData = new FormData();
        formData.append("homework_id", this.homework.id);
        formData.append("sections[file]", this.documentFile);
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
        this.error = err.response?.data?.error || "Erreur lors de la soumission.";
      } finally {
        this.fetchHomework();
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
.block-formB {
  padding: 20px;
  background-color: var(--background-color);
}

.download-link {
  display: inline-block;
  margin-top: 10px;
  padding: 8px 12px;
  background-color: var(--button-background);
  color: var(--text-color2);
  border-radius: 5px;
  text-decoration: none;
}

.download-link:hover {
  background-color: var(--button-hover);
}

.message {
  margin-top: 15px;
  padding: 10px;
  border-radius: 5px;
}

.success {
  background-color: #d4edda;
  color: #155724;
}

.error {
  background-color: #f8d7da;
  color: #721c24;
}

.btnSp {
  margin-top: 10px;
}

.input-file {
  border: none !important;
}
</style>
