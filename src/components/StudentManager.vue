<template>
  <div class="student-manager block-formB">
    <h2 class="text-center">{{ $t('studentManager.title') }}</h2>

    <input 
      v-model="searchQuery" 
      :placeholder="$t('studentManager.searchPlaceholder')" 
      class="form-control" 
    />

    <ul class="student-list">
      <li 
        v-for="student in filteredStudents" 
        :key="student.id" 
        class="student-item"
      >
        {{ student.username }} ({{ student.email }})
        <button 
          @click="removeStudent(student.id)" 
          class="btn delete-btn btnSp"
          :disabled="removeStudentLoading"
        >
          <span v-if="removeStudentLoading">{{ $t('studentManager.loadingText') }}</span>
          <span v-else>{{ $t('studentManager.deleteButton') }}</span>
        </button>
      </li>
    </ul>

    <h3>{{ $t('studentManager.addStudentTitle') }}</h3>
    <input 
      v-model="newStudentEmail" 
      :placeholder="$t('studentManager.newStudentPlaceholder')" 
      class="form-control input-invite" 
    />
    <button 
      @click="inviteStudent" 
      class="btn btnSp"
      :disabled="inviteStudentLoading"
    >
      <span v-if="inviteStudentLoading">{{ $t('studentManager.loadingText') }}</span>
      <span v-else>{{ $t('studentManager.inviteButton') }}</span>
    </button>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      students: [],
      searchQuery: '',
      newStudentEmail: '',
      inviteStudentLoading: false,
      removeStudentLoading: false
    };
  },
  computed: {
    filteredStudents() {
      return this.students.filter(student =>
        student.username.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        student.email.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    }
  },
  methods: {
    async fetchStudents() {
      try {
        const response = await axios.get(`${process.env.VUE_APP_API_URL}/professor/students`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        this.students = response.data;
      } catch (error) {
        console.error('Erreur lors de la récupération des étudiants :', error);
      }
    },
    async inviteStudent() {
      this.inviteStudentLoading = true;
      try {
        if (!this.newStudentEmail) {
          alert("Veuillez entrer un email valide.");
          return;
        }

        await axios.post(`${process.env.VUE_APP_API_URL}/professor/students/invite`,
          { email: this.newStudentEmail },
          { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
        );
        this.newStudentEmail = '';
        this.fetchStudents();
      } catch (error) {
        console.error("Erreur lors de l'invitation de l'étudiant :", error);
      } finally {
        this.inviteStudentLoading = false;
      }
    },
    async removeStudent(studentId) {
      this.removeStudentLoading = true;
      try {
        await axios.put(`${process.env.VUE_APP_API_URL}/professor/students`,
          { studentIds: this.students.filter(s => s.id !== studentId).map(s => s.id) },
          { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
        );
        this.fetchStudents();
      } catch (error) {
        console.error("Erreur lors de la suppression de l'étudiant :", error);
      } finally {
        this.removeStudentLoading = false;
      }
    }
  },
  mounted() {
    this.fetchStudents();
  }
};
</script>

<style scoped>
.student-manager {
  background-color: var(--background-color);
}

.student-list {
  list-style: none;
  padding: 0;
  margin-top: 15px;
  margin-bottom: 25px;
}

.student-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  border: 1px solid var(--input-border);
  border-radius: 5px;
  margin-bottom: 10px;
  background-color: var(--background-color);
  color: var(--text-color);
}

h2, h3 {
  margin-bottom: 15px;
  margin-top: 30px;
}

.btnSp {
  width: auto !important;
}

.input-invite {
  box-sizing: border-box;
  width: 100%;
  margin-bottom: 10px;
}
</style>