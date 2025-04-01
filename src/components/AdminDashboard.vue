<template>
  <div v-if="isLoading" class="loading-container">
    <p>Chargement en cours...</p>
  </div>
  <div v-else>
    <div class="admin-dashboard" v-if="userS?.role == 'admin' || userS?.role == 'superAdmin'">
      <h1>Tableau de bord administrateur</h1>
      <!-- Section Gestion des Utilisateurs -->
      <section>
        <h2>Utilisateurs</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nom d'utilisateur</th>
              <th>Email</th>
              <th>Rôle</th>
              <th>Suspendu</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in users" :key="user.id">
              <td>{{ user.id }}</td>
              <td>{{ user.username }}</td>
              <td>{{ user.email }}</td>
              <td>
                <select v-model="user.role" @change="updateUserRole(user)" v-if="user.role !== 'superAdmin'">
                  <option value="etudiant">Étudiant</option>
                  <option value="professeur">Professeur</option>
                  <option value="admin">Admin</option>
                  <option value="superAdmin" v-if="userS.role == 'superAdmin'">Super Admin</option>
                </select>
              </td>
              <td>{{ user.isSuspended ? 'Oui' : 'Non' }}</td>
              <td>
                <button v-if="user.role === 'professeur' && !user.isApproved" @click="approveUser(user)">
                  Approuver
                </button>
                <button @click="toggleSuspend(user)" v-if="user.email !== userS.email && user.role !== 'superAdmin'">
                  {{ user.isSuspended ? 'Réactiver' : 'Suspendre' }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>Mode maintenance</h2>
        <label>
          <input type="checkbox" v-model="maintenanceMode" @change="toggleMaintenance" />
          Activer le mode maintenance
        </label>
        <div>
          <p>Sélectionnez les pages affectées :</p>
          <div v-for="page in availablePages" :key="page">
            <input type="checkbox" :value="page" v-model="selectedPages" /> {{ page }}
          </div>
        </div>
      </section>
    </div>
    <div v-else class="loading-container">
      <p>Vous n'avez pas accès à cette page.</p>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import { useUserStore } from "@/stores/userStore";

export default {
  name: 'AdminDashboard',
  computed: {
    userS() {
      return this.userStore.user;
    },
    isLoading() {
      return this.userStore.isLoading;
    },
  },
  data() {
    return {
      users: [],
      maintenanceMode: false,
      selectedPages: [],
      availablePages: [
        'Accueil',
        'Login',
        'Signup',
        'forgotPassword',
        'resetPassword',
        'VerifyEmail',
        'Profile',
        'RestrictedAccess',
        'DeleteAccount',
        'ProfesseurDashboard',
        'CoursesList',
        'CourseDetails',
        'StudentHomeworkList',
        'StudentSubmitHomework'
      ],
    };
  },
  methods: {
    async fetchUsers() {
      try {
        const response = await axios.get(
          `${process.env.VUE_APP_API_URL}/admin/users`,
          {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
          }
        );
        this.users = response.data.users;
      } catch (error) {
        console.error('Erreur lors du chargement des utilisateurs:', error);
      }
    },
    async toggleSuspend(user) {
      try {
        await axios.put(
          `${process.env.VUE_APP_API_URL}/admin/users/${user.id}/suspend`,
          { suspend: !user.isSuspended },
          { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
        );
        this.fetchUsers();
      } catch (error) {
        console.error("Erreur lors de la mise à jour du statut de l'utilisateur", error);
      }
    },
    async approveUser(user) {
      try {
        await axios.put(
          `${process.env.VUE_APP_API_URL}/admin/users/${user.id}/approve`,
          {},
          { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
        );
        this.fetchUsers();
      } catch (error) {
        console.error("Erreur lors de l'approbation de l'utilisateur", error);
      }
    },
    async updateUserRole(user) {
      try {
        await axios.put(
          `${process.env.VUE_APP_API_URL}/admin/users/${user.id}/role`,
          { role: user.role },
          { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
        );
        this.fetchUsers();
      } catch (error) {
        console.error("Erreur lors de la mise à jour du rôle de l'utilisateur", error);
      }
    },
    async fetchMaintenance() {
      try {
        const res = await axios.get(`${process.env.VUE_APP_API_URL}/maintenance`);
        this.maintenanceMode = res.data.maintenance;
        this.selectedPages = res.data.pages || [];
      } catch (error) {
        console.error("Erreur lors de la récupération du mode maintenance", error);
      }
    },
    async toggleMaintenance() {
      try {
        await axios.post(
          `${process.env.VUE_APP_API_URL}/maintenance`,
          { maintenance: this.maintenanceMode, pages: this.selectedPages },
          { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
        );
      } catch (error) {
        console.error("Erreur lors de la mise à jour du mode maintenance", error);
      }
    }
  },
  mounted() {
    this.fetchUsers();
    this.fetchMaintenance();
  },
  setup() {
    const userStore = useUserStore();
    return {
      userStore,
    };
  },
};
</script>

<style scoped>
.admin-dashboard {
  padding: 35px;
  background-color: var(--background-color);
  color: var(--text-color);
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 2rem;
}
th, td {
  padding: 0.5rem;
  border: 1px solid #ccc;
}
</style>
