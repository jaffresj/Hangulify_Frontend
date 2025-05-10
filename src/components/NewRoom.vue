<template>
  <div class="block-formB new-room">
    <select v-model="selectedUserId" class="form-control">
      <option disabled value="">{{ $t('newRoom.selectUserPlaceholder') }}</option>
      <option
        v-for="user in availableUsers"
        :key="user.id"
        :value="user.id"
      >
        {{ user.username }}
      </option>
    </select>

    <div v-if="error" class="error">{{ $t('newRoom.error') }}</div>
    
    <button
      @click="createRoom"
      :disabled="!selectedUserId"
      class="btn btn-primary"
    >
      {{ $t('newRoom.startButton') }}
    </button>
  </div>
</template>

<script>
import axios from 'axios'
import { useUserStore } from '@/stores/userStore'

export default {
  name: 'NewRoom',
  data() {
    return {
      users: [],
      selectedUserId: '',
      error: ''
    }
  },
  computed: {
    meId() {
      return useUserStore().user.id
    },
    availableUsers() {
      return this.users.filter(u => u.id !== this.meId)
    }
  },
  async mounted() {
    try {
      const { data } = await axios.get(
        `${process.env.VUE_APP_API_URL}/user/list`,
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      )
      this.users = data
    } catch (e) {
      console.error('Impossible de charger la liste des utilisateurs', e)
      this.error = 'Échec de chargement des utilisateurs.'
    }
  },
  methods: {
    async createRoom() {
      this.error = ''
      if (!this.selectedUserId) return

      try {
        const { data } = await axios.post(
          `${process.env.VUE_APP_API_URL}/chat/`,
          { memberIds: [this.selectedUserId] },
          { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
        )
        this.$emit('room-created', data)
      } catch (e) {
        console.error('Erreur création de la discussion', e)
        this.error = "Impossible de démarrer la discussion."
      }
    }
  }
}
</script>

<style scoped>
.block-formB.new-room {
  padding: 2rem;
  background: var(--background-color);
  color: var(--text-color);
  max-width: 360px;
  margin: auto;
  border-radius: 6px;
}
.form-control {
  width: 100%;
  padding: 0.5rem;
  margin-bottom: 1rem;
  border: 1px solid var(--input-border);
  border-radius: 4px;
}
.btn {
  padding: 0.5rem 1rem;
  border: none;
  cursor: pointer;
}
.btn-primary {
  background: var(--accent-color);
  color: #fff;
  width: 100%;
}
.error {
  color: #e33;
  margin-bottom: 1rem;
  text-align: center;
}
.text-center {
  text-align: center;
  margin-bottom: 1rem;
}
</style>
