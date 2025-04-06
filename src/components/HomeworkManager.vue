<template>
  <div class="block-formB">
    <h2 class="text-center">{{ $t('homeworkManager.title') }}</h2>

    <!-- Formulaire d'assignation d'un nouveau devoir -->
    <div class="homework-section">
      <h3>{{ $t('homeworkManager.assignmentSection.title') }}</h3>
      <form @submit.prevent="assignHomework" class="assignment-form" enctype="multipart/form-data">
        <div class="form-group-c">
          <label for="Homework title">{{ $t('homeworkManager.assignmentSection.assignmentForm.titlePlaceholder') }}</label>
          <input
            v-model="newHomework.title"
            :placeholder="$t('homeworkManager.assignmentSection.assignmentForm.titlePlaceholder')"
            class="form-control"
            required
          />
        </div>
        <div class="form-group-c">
          <label for="Homework title">{{ $t('homeworkManager.assignmentSection.assignmentForm.descriptionPlaceholder') }}</label>
          <textarea
            v-model="newHomework.description"
            :placeholder="$t('homeworkManager.assignmentSection.assignmentForm.descriptionPlaceholder')"
            class="form-control"
            required
          ></textarea>
        </div>
        <div class="form-group-c">
          <label for="Homework title">{{ $t('homeworkManager.assignmentSection.assignmentForm.due_date') }}</label>
          <input type="date" v-model="newHomework.due_date" class="form-control" required />
        </div>
        <div class="form-group">
          <label>{{ $t('homeworkManager.assignmentSection.assignmentForm.documentLabel') }}</label>
          <input
            type="file"
            accept="application/pdf"
            @change="handleDocumentUpload"
            class="form-control input-file"
            required
          />
        </div>
        <div class="form-group">
          <label>{{ $t('homeworkManager.students.label') }}</label>
          <div v-if="!loadingStudents">
            <div v-if="students.length === 0">
              <p>{{ $t('homeworkManager.students.noStudents') }}</p>
            </div>
            <div v-else v-for="student in students" :key="student.id" class="checkbox-group">
              <input type="checkbox" :id="'student-' + student.id" :value="student.id" v-model="newHomework.student_ids" />
              <label :for="'student-' + student.id">{{ student.username }} ({{ student.email }})</label>
            </div>
          </div>
          <div v-else>
            <p>{{ $t('homeworkManager.students.loading') }}</p>
          </div>
        </div>
        <button type="submit" class="btn btnSp" :disabled="assignHomeworkLoading">
          <span v-if="assignHomeworkLoading">{{ $t('homeworkManager.loadingText') }}</span>
          <span v-else>{{ $t('homeworkManager.assignmentSection.assignmentForm.submitButton') }}</span>
        </button>
      </form>
      <div v-if="message" class="message success">{{ message }}</div>
      <div v-if="error" class="message error">{{ error }}</div>
    </div>

    <!-- Liste des devoirs assignés -->
    <div class="homework-section">
      <h3 class="text-center">{{ $t('homeworkManager.homeworkListSection.title') }}</h3>
      <input v-model="searchQuery" :placeholder="$t('homeworkManager.homeworkListSection.searchPlaceholder')" class="form-control" />
      <div v-if="loadingHomeworks">
        <p>{{ $t('homeworkManager.homeworkListSection.loading') }}</p>
      </div>
      <table v-else class="homeworks-table">
        <thead>
          <tr>
            <th>{{ $t('homeworkManager.homeworkListSection.tableHeaders.title') }}</th>
            <th>{{ $t('homeworkManager.homeworkListSection.tableHeaders.description') }}</th>
            <th>{{ $t('homeworkManager.homeworkListSection.tableHeaders.dueDate') }}</th>
            <th>{{ $t('homeworkManager.homeworkListSection.tableHeaders.content') }}</th>
            <th>{{ $t('homeworkManager.homeworkListSection.tableHeaders.student') }}</th>
            <th>{{ $t('homeworkManager.homeworkListSection.tableHeaders.actions') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="homework in filteredHomeworks" :key="homework.id">
            <td>{{ homework.title }}</td>
            <td>{{ homework.description }}</td>
            <td>{{ formatDate(homework.due_date) }}</td>
            <td>
              <a :href="homework.file_path" target="_blank" class="download-link">
                {{ $t('homeworkManager.homeworkListSection.downloadLink') }}
              </a>
            </td>
            <td>{{ homework.student.username }} ({{ homework.student.email }})</td>
            <td class="action-buttons">
              <button @click="openEditForm(homework)" class="btn btn-secondary no-width">
                {{ $t('homeworkManager.homeworkListSection.actionButtons.edit') }}
              </button>
              <button @click="deleteHomework(homework.id)" class="btn delete-btn no-width">
                {{ $t('homeworkManager.homeworkListSection.actionButtons.delete') }}
              </button>
              <button @click="fetchSubmissions(homework)" class="btn btn-secondary no-width">
                {{ $t('homeworkManager.homeworkListSection.actionButtons.viewSubmissions') }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Rendus des élèves -->
    <div class="homework-section" v-if="selectedSubmissions.length">
      <h3>{{ $t('homeworkManager.submissionSection.title', { homeworkTitle: selectedHomeworkTitle }) }}</h3>
      <table class="submissions-table">
        <thead>
          <tr>
            <th>{{ $t('homeworkManager.submissionSection.tableHeaders.student') }}</th>
            <th>{{ $t('homeworkManager.submissionSection.tableHeaders.file') }}</th>
            <th>{{ $t('homeworkManager.submissionSection.tableHeaders.comment') }}</th>
            <th>{{ $t('homeworkManager.submissionSection.tableHeaders.actions') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="submission in selectedSubmissions" :key="submission.id">
            <td>{{ submission.student.username }} ({{ submission.student.email }})</td>
            <td>
              <a :href="submission.file_path" target="_blank">
                {{ $t('homeworkManager.homeworkListSection.downloadLink') }}
              </a>
            </td>
            <td>{{ submission.comment || $t('homeworkManager.submissionSection.noComment') }}</td>
            <td>
              <button @click="openCommentForm(submission)" class="btn btn-secondary no-width">
                {{ $t('homeworkManager.submissionSection.commentButton') }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      <button @click="selectedSubmissions = []" class="btn btn-secondary no-width">
        {{ $t('homeworkManager.submissionSection.closeButton') }}
      </button>
    </div>

    <!-- Modification du devoir -->
    <div class="homework-section" v-if="showEditForm">
      <h3>{{ $t('homeworkManager.editHomeworkSection.title') }}</h3>
      <form @submit.prevent="updateHomework" class="edit-form" enctype="multipart/form-data">
        <div class="form-group">
          <input
            v-model="editHomework.title"
            :placeholder="$t('homeworkManager.editHomeworkSection.editForm.titlePlaceholder')"
            class="form-control"
            required
          />
        </div>
        <div class="form-group">
          <textarea
            v-model="editHomework.description"
            :placeholder="$t('homeworkManager.editHomeworkSection.editForm.descriptionPlaceholder')"
            class="form-control"
            required
          ></textarea>
        </div>
        <div class="form-group">
          <input type="date" v-model="editHomework.due_date" class="form-control" required />
        </div>
        <div class="form-group">
          <label>{{ $t('homeworkManager.editHomeworkSection.editForm.documentLabel') }}</label>
          <input type="file" accept="application/pdf" @change="handleEditDocumentUpload" class="form-control input-file" />
        </div>
        <div class="action-buttons">
          <button type="submit" class="btn btnSp" :disabled="modifyHomeworkLoading">
            <span v-if="modifyHomeworkLoading">{{ $t('homeworkManager.loadingText') }}</span>
            <span v-else>{{ $t('homeworkManager.editHomeworkSection.editForm.submitButton') }}</span>
          </button>
          <button type="button" @click="cancelEdit" class="btn btn-secondary btnSp">
            {{ $t('homeworkManager.editHomeworkSection.editForm.cancelButton') }}
          </button>
        </div>
      </form>
    </div>

    <!-- Commentaire sur une soumission -->
    <div class="homework-section" v-if="showCommentForm">
      <h3>{{ $t('homeworkManager.submissionSection.commentButton') }}</h3>
      <form @submit.prevent="submitComment" class="comment-form">
        <div class="form-group">
          <textarea
            v-model="commentData.comment"
            :placeholder="$t('homeworkManager.submissionSection.commentButton')"
            class="form-control"
            required
          ></textarea>
        </div>
        <div class="action-buttons">
          <button type="submit" class="btn btnSp">
            {{ $t('homeworkManager.submissionSection.commentButton') }}
          </button>
          <button type="button" @click="cancelComment" class="btn btn-secondary btnSp">
            {{ $t('homeworkManager.editHomeworkSection.editForm.cancelButton') }}
          </button>
        </div>
      </form>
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
      searchQuery: '',
      newHomework: {
        title: '',
        description: '',
        due_date: '',
        documentFile: null,
        student_ids: []
      },
      // Objet pour stocker les informations du devoir à modifier
      editHomework: {
        id: null,
        title: '',
        description: '',
        due_date: '',
        documentFile: null,
      },
      showEditForm: false,
      // Pour afficher les rendus d'un devoir
      selectedSubmissions: [],
      selectedHomeworkTitle: '',
      selectedHomework: null,
      // Pour le formulaire de commentaire sur une soumission
      showCommentForm: false,
      commentData: {
        submissionId: null,
        comment: ''
      },
      message: '',
      error: '',
      loadingHomeworks: false,
      loadingStudents: false,
      assignHomeworkLoading: false,
      modifyHomeworkLoading: false,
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
      this.loadingStudents = true;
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
      } finally {
        this.loadingStudents = false;
      }
    },
    async fetchAssignedHomeworks() {
      this.loadingHomeworks = true;
      this.newHomework.title = '';
      this.newHomework.description = '';
      this.newHomework.due_date = '';
      this.newHomework.documentFile = null;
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
    handleDocumentUpload(event) {
      const maxSize = 12 * 1024 * 1024; // 12 MB

      const file = event.target.files[0];
      if (file && file.size > maxSize) {
        alert(`La taille du fichier dépasse la limite autorisée de 12 MB.`);
        event.target.value = null;
      } else {
        this.newHomework.documentFile = file;
      }
    },
    async assignHomework() {
      this.assignHomeworkLoading = true;
      this.message = '';
      this.error = '';
      if (!this.newHomework.student_ids.length) {
        this.error = "Veuillez sélectionner au moins un étudiant.";
        return;
      }
      if (!this.newHomework.documentFile) {
        this.error = "Veuillez sélectionner un document.";
        return;
      }
      try {
        let payload = new FormData();
        payload.append("title", this.newHomework.title);
        payload.append("description", this.newHomework.description);
        payload.append("due_date", this.newHomework.due_date);
        payload.append("student_ids", JSON.stringify(this.newHomework.student_ids));
        payload.append("sections[file]", this.newHomework.documentFile);
        const config = {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
            "Content-Type": "multipart/form-data"
          }
        };
        const response = await axios.post(
          `${process.env.VUE_APP_API_URL}/professor/homeworks`,
          payload,
          config
        );
        this.message = response.data.message;
        // Réinitialiser le formulaire d'assignation
        this.newHomework.title = '';
        this.newHomework.description = '';
        this.newHomework.due_date = '';
        this.newHomework.documentFile = null;
        this.newHomework.student_ids = [];
        this.fetchAssignedHomeworks();
      } catch (err) {
        console.error("Erreur lors de l'assignation du devoir :", err);
        this.error =
          err.response?.data?.error ||
          "Erreur lors de l'assignation du devoir";
      } finally {
        this.assignHomeworkLoading = false;
      }
    },
    // Ouvrir le formulaire d'édition prérempli avec les infos du devoir sélectionné
    openEditForm(homework) {
      this.cancelComment();
      this.selectedSubmissions = [];
      this.editHomework.id = homework.id;
      this.editHomework.title = homework.title;
      this.editHomework.description = homework.description;
      this.editHomework.due_date = homework.due_date ? homework.due_date.split('T')[0] : '';
      this.editHomework.documentFile = null;
      this.showEditForm = true;
    },
    handleEditDocumentUpload(event) {
      const file = event.target.files[0];
      this.editHomework.documentFile = file;
    },
    async updateHomework() {
      this.modifyHomeworkLoading = true;
      this.message = '';
      this.error = '';
      try {
        let payload = new FormData();
        payload.append("title", this.editHomework.title);
        payload.append("description", this.editHomework.description);
        payload.append("due_date", this.editHomework.due_date);
        if (this.editHomework.documentFile) {
          payload.append("sections[file]", this.editHomework.documentFile);
        }
        const config = {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
            "Content-Type": "multipart/form-data"
          }
        };
        const response = await axios.put(
          `${process.env.VUE_APP_API_URL}/professor/homeworks/${this.editHomework.id}`,
          payload,
          config
        );
        this.message = response.data.message;
        this.showEditForm = false;
        this.editHomework = { id: null, title: '', description: '', due_date: '', documentFile: null };
        this.fetchAssignedHomeworks();
      } catch (err) {
        console.error("Erreur lors de la mise à jour du devoir :", err);
        this.error =
          err.response?.data?.error ||
          "Erreur lors de la mise à jour du devoir";
      } finally {
        this.modifyHomeworkLoading = false;
      }
    },
    async deleteHomework(homeworkId) {
      this.message = '';
      this.error = '';
      if (!confirm("Êtes-vous sûr de vouloir supprimer ce devoir ?")) return;
      try {
        const response = await axios.delete(
          `${process.env.VUE_APP_API_URL}/professor/homeworks/${homeworkId}`,
          {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
          }
        );
        this.message = response.data.message;
        this.fetchAssignedHomeworks();
      } catch (err) {
        console.error("Erreur lors de la suppression du devoir :", err);
        this.error =
          err.response?.data?.error ||
          "Erreur lors de la suppression du devoir";
      }
    },
    async fetchSubmissions(homework) {
      this.message = '';
      this.error = '';
      try {
        const response = await axios.get(
          `${process.env.VUE_APP_API_URL}/professor/homeworks/${homework.id}/submissions`,
          {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
          }
        );
        this.selectedSubmissions = response.data.submissions;
        this.selectedHomeworkTitle = homework.title;
        this.selectedHomework = homework;
      } catch (err) {
        console.error("Erreur lors de la récupération des rendus :", err);
        this.error =
          err.response?.data?.error ||
          "Erreur lors de la récupération des rendus";
      }
    },
    // Ouvrir le formulaire pour ajouter/modifier un commentaire sur une soumission
    openCommentForm(submission) {
      this.commentData.submissionId = submission.id;
      this.commentData.comment = submission.comment || '';
      this.showCommentForm = true;
    },
    async submitComment() {
      this.message = '';
      this.error = '';
      try {
        const payload = { comment: this.commentData.comment };
        const config = {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        };
        const response = await axios.post(
          `${process.env.VUE_APP_API_URL}/professor/homeworks/${this.commentData.submissionId}/comments`,
          payload,
          config
        );
        this.message = response.data.message;
        this.showCommentForm = false;
        this.commentData = { submissionId: null, comment: '' };
        // Mettre à jour la liste des soumissions pour afficher le commentaire
        this.fetchSubmissions(this.selectedHomework);
      } catch (err) {
        console.error("Erreur lors de l'envoi du commentaire :", err);
        this.error =
          err.response?.data?.error ||
          "Erreur lors de l'envoi du commentaire";
      }
    },
    cancelEdit() {
      this.showEditForm = false;
      this.editHomework = { id: null, title: '', description: '', due_date: '', documentFile: null };
    },
    cancelComment() {
      this.showCommentForm = false;
      this.commentData = { submissionId: null, comment: '' };
    },
    formatDate(dateStr) {
      const date = new Date(dateStr);
      return date.toLocaleDateString();
    }
  },
  mounted() {
    this.fetchStudents();
    this.fetchAssignedHomeworks();
  }
};
</script>

<style scoped>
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
.cancel-btn {
  margin-left: 10px;
  background-color: #6c757d;
  color: white;
  border: none;
  padding: 8px 12px;
  cursor: pointer;
}
.cancel-btn:hover {
  background-color: #5a6268;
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
.action-btn {
  margin: 2px;
  padding: 4px 8px;
  border: none;
  cursor: pointer;
}
.edit-btn {
  background-color: #ffc107;
  color: white;
}
.edit-btn:hover {
  background-color: #e0a800;
}
.delete-btn {
  background-color: #dc3545;
  color: white;
}
.delete-btn:hover {
  background-color: #c82333;
}
.view-btn {
  background-color: #17a2b8;
  color: white;
}
.view-btn:hover {
  background-color: #138496;
}

.input-file {
  border: none !important;
}

td {
  text-align: center;
}

.action-buttons {
  display: flex;
  justify-content: center;
  gap: 15px;
}

.homeworks-table{
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
}

.submissions-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
}

.btnSp {
  width: auto !important;
}

.homework-section {
  margin-bottom: 50px;
}
</style>
