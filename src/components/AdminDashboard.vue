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

      <section>
        <h2>Patch Notes</h2>
        <!-- Formulaire pour créer une nouvelle patch note -->
        <form @submit.prevent="createPatchNote">
          <input v-model="newPatchNote.title" placeholder="Titre" required />
          <textarea v-model="newPatchNote.description" placeholder="Description" required></textarea>
          <select v-model="newPatchNote.status">
            <option value="in-progress">En cours</option>
            <option value="future">Futur</option>
          </select>
          <button type="submit">Ajouter</button>
        </form>

        <!-- Liste des patch notes actives -->
        <table>
          <thead>
            <tr>
              <th>Titre</th>
              <th>Description</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="patch in patchNotes" :key="patch.id">
              <td>{{ patch.title }}</td>
              <td>{{ patch.description }}</td>
              <td>{{ patch.status }}</td>
              <td>
                <button v-if="patch.status == 'in-progress'" @click="finishPatchNote(patch.id)">Marquer comme terminé</button>
                <button v-if="patch.status == 'future'" @click="startPatchNote(patch.id)">Marquer comme en cours</button>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>Accès aux logs</h2>
        <div v-if="logs.length === 0">
          <p>Aucun log disponible.</p>
        </div>
        <div v-else>
          <ul>
            <li v-for="log in logs" :key="log" @click="fetchLog(log)">{{ log }}</li>
          </ul>
        </div>
        <div v-if="selectedLog">
          <h3>Contenu du fichier : {{ selectedLog }}</h3>
          <textarea readonly rows="20" cols="80" v-model="logContent"></textarea>
        </div>
      </section>

      <section v-if="userS.role == 'superAdmin'">
        <h2>Gestion de la Blacklist</h2>
        <form @submit.prevent="banIP">
          <input v-model="newIP" placeholder="Entrez une adresse IP à bannir" required />
          <button type="submit">Bannir</button>
        </form>

        <h3>Liste des IP bannies :</h3>
        <ul>
          <li v-for="ip in bannedIPs" :key="ip">
            {{ ip }}
            <button @click="unbanIP(ip)">Débannir</button>
          </li>
        </ul>
      </section>

      <section v-if="userS.role == 'superAdmin'">
        <h2>Gestion des Mots Interdits</h2>
        <form @submit.prevent="addBannedWord">
          <input v-model="newBannedWord" placeholder="Entrez un mot interdit" required />
          <button type="submit">Ajouter</button>
        </form>
        <ul>
          <li v-for="word in bannedWords" :key="word">
            {{ word }}
            <button @click="deleteBannedWord(word)">Supprimer</button>
          </li>
        </ul>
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
      patchNotes: [],
      newPatchNote: {
        title: '',
        description: '',
        status: 'in-progress'
      },
      logs: [],
      selectedLog: null,
      logContent: "",
      bannedIPs: [],
      newIP: '',
      bannedWords: [],
      newBannedWord: '',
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
    },
    async fetchPatchNotes() {
      try {
        const res = await axios.get(`${process.env.VUE_APP_API_URL}/admin/patch-notes`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        this.patchNotes = res.data.patchNotes;
      } catch (error) {
        console.error("Erreur lors de la récupération des patch notes", error);
      }
    },
    async createPatchNote() {
      try {
        await axios.post(`${process.env.VUE_APP_API_URL}/admin/patch-notes`, this.newPatchNote, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        this.newPatchNote = { title: '', description: '', status: 'in-progress' };
        this.fetchPatchNotes();
      } catch (error) {
        console.error("Erreur lors de la création de la patch note", error);
      }
    },
    async finishPatchNote(id) {
      try {
        await axios.put(`${process.env.VUE_APP_API_URL}/admin/patch-notes/${id}/finish`, {}, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        this.fetchPatchNotes();
      } catch (error) {
        console.error("Erreur lors de la mise à jour de la patch note", error);
      }
    },
    async startPatchNote(id) {
      try {
        await axios.put(`${process.env.VUE_APP_API_URL}/admin/patch-notes/${id}/start`, {}, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        this.fetchPatchNotes();
      } catch (error) {
        console.error("Erreur lors de la mise à jour de la patch note", error);
      }
    },
    async fetchLogs() {
      try {
        const response = await axios.get(`${process.env.VUE_APP_API_URL}/admin/logs`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        this.logs = response.data.logs;
      } catch (error) {
        console.error("Erreur lors de la récupération des logs", error);
      }
    },
    async fetchLog(fileName) {
      this.selectedLog = fileName;
      try {
        const response = await axios.get(`${process.env.VUE_APP_API_URL}/admin/logs?file=${fileName}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        this.logContent = response.data;
      } catch (error) {
        console.error("Erreur lors du chargement du contenu du log", error);
      }
    },
    async fetchBannedIPs() {
      try {
        const response = await axios.get(`${process.env.VUE_APP_API_URL}/admin/ipBan`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        this.bannedIPs = response.data.bannedIPs;
      } catch (error) {
        console.error("Erreur lors de la récupération de la blacklist", error);
      }
    },
    async banIP() {
      try {
        await axios.post(`${process.env.VUE_APP_API_URL}/admin/ipBan`, { ip: this.newIP }, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        this.newIP = '';
        this.fetchBannedIPs();
      } catch (error) {
        console.error("Erreur lors de l'ajout de l'IP à la blacklist", error);
      }
    },
    async unbanIP(ip) {
      try {
        await axios.delete(`${process.env.VUE_APP_API_URL}/admin/ipBan/${ip}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        this.fetchBannedIPs();
      } catch (error) {
        console.error("Erreur lors de la suppression de l'IP de la blacklist", error);
      }
    },
    async fetchBannedWords() {
      try {
        const response = await axios.get(`${process.env.VUE_APP_API_URL}/admin/bannedWords`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        this.bannedWords = response.data.bannedWords;
      } catch (error) {
        console.error("Erreur lors de la récupération des mots interdits", error);
      }
    },
    async addBannedWord() {
      try {
        if (!confirm(`Êtes-vous sûr de vouloir ajouter "${this.newBannedWord}" à la liste des mots interdits ?`)) {
          return;
        }
        await axios.post(`${process.env.VUE_APP_API_URL}/admin/bannedWords`, { word: this.newBannedWord }, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        this.newBannedWord = '';
        this.fetchBannedWords();
      } catch (error) {
        console.error("Erreur lors de l'ajout du mot interdit", error);
      }
    },
    async deleteBannedWord(word) {
      try {
        await axios.delete(`${process.env.VUE_APP_API_URL}/admin/bannedWords/${word}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        this.fetchBannedWords();
      } catch (error) {
        console.error("Erreur lors de la suppression du mot interdit", error);
      }
    },
  },
  mounted() {
    this.fetchUsers();
    this.fetchMaintenance();
    this.fetchPatchNotes();
    this.fetchLogs();
    this.fetchBannedIPs();
    this.fetchBannedWords();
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
