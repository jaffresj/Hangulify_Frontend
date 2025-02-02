<template>
  <div class="student-manager">
    <h2>Gestion des étudiants</h2>
    
    <input v-model="searchQuery" placeholder="Rechercher un étudiant..." class="search-bar" />
    
    <ul>
      <li v-for="student in filteredStudents" :key="student.id">
        {{ student.username }} ({{ student.email }})
        <button @click="removeStudent(student.id)" class="remove-btn">Supprimer</button>
      </li>
    </ul>

    <h3>Ajouter un étudiant</h3>
    <input v-model="newStudentEmail" placeholder="Email de l'étudiant" class="input-email" />
    <button @click="inviteStudent" class="invite-btn">Inviter</button>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      students: [],
      searchQuery: '',
      newStudentEmail: ''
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
      try {
        await axios.post(`${process.env.VUE_APP_API_URL}/professor/students/invite`,
          { email: this.newStudentEmail },
          { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
        );
        this.newStudentEmail = '';
        this.fetchStudents();
      } catch (error) {
        console.error("Erreur lors de l'invitation de l'étudiant :", error);
      }
    },
    async removeStudent(studentId) {
      try {
        await axios.put(`${process.env.VUE_APP_API_URL}/professor/students`,
          { studentIds: this.students.filter(s => s.id !== studentId).map(s => s.id) },
          { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
        );
        this.fetchStudents();
      } catch (error) {
        console.error("Erreur lors de la suppression de l'étudiant :", error);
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
  padding: 20px;
}
.search-bar, .input-email {
  width: 100%;
  padding: 8px;
  margin-bottom: 10px;
}
.invite-btn, .remove-btn {
  background-color: #007bff;
  color: white;
  border: none;
  padding: 8px 12px;
  cursor: pointer;
  margin-top: 10px;
}
.invite-btn:hover, .remove-btn:hover {
  background-color: #0056b3;
}
</style>
