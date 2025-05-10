<template>
  <div class="rooms-sidebar">
    <div class="rooms-container">
      <ul class="rooms-list">
        <li
          v-for="room in rooms"
          :key="room.id"
          @click="openRoom(room)"
          :class="{ active: room.id === selectedId }"
        >
          <span>{{ room.name }}</span>
          <span v-if="room.unreadCount > 0" class="badge">
            {{ $t('roomsList.unreadBadge', { count: room.unreadCount }) }}
          </span>
        </li>
      </ul>
      <p v-if="!rooms.length" class="no-rooms">{{ $t('roomsList.noRooms') }}</p>
    </div>
  </div>
</template>

<script>
import axios from 'axios'
import { io } from 'socket.io-client'

export default {
  name: 'RoomsList',
  data() {
    return {
      rooms: [],
      selectedId: null,
      socket: null
    }
  },
  async mounted() {
    await this.fetchRooms()
    this.initSocket()
  },
  beforeUnmount() {
    if (this.socket) this.socket.disconnect()
  },
  methods: {
    async fetchRooms() {
      try {
        const { data } = await axios.get(
          `${process.env.VUE_APP_API_URL}/chat/`,
          { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
        )
        this.rooms = data
        if (this.socket && this.socket.connected) {
          this.joinAllRooms();
        }
      } catch (error) {
        console.error('Erreur lors de la récupération des rooms :', error)
      }
    },
    initSocket() {
      this.socket = io(process.env.VUE_APP_API_URL, {
        auth: { token: localStorage.getItem('token') },
        transports: ['websocket']
      })

      this.socket.on('connect', () => {
        this.joinAllRooms()
      })

      this.socket.on('message:new', msg => {
        const room = this.rooms.find(r => r.id === msg.room_id)
        if (room && room.id !== this.selectedId) {
          room.unreadCount += 1
        }
      })
    },
    joinAllRooms() {
      this.rooms.forEach(r => {
        this.socket.emit('joinRoom', { roomId: r.id, markRead: false })
      })
    },
    openRoom(room) {
      this.selectedId = room.id
      room.unreadCount = 0
      this.$emit('room-selected', room)
      this.socket.emit('joinRoom', { roomId: room.id, markRead: true })
    }
  }
}
</script>

<style scoped>
.rooms-sidebar {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 20px;
}

.rooms-container {
  flex: 1;
  overflow-y: auto;
}

.rooms-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.rooms-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.6rem;
  margin-bottom: 0.3rem;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.rooms-list li:hover {
  background-color: var(--menu-btn-hover);
}

.rooms-list li.active {
  background-color: var(--accent-color);
  color: #fff;
}

.badge {
  background: #e33;
  color: #fff;
  font-size: 0.65rem;
  padding: 0 0.4rem;
  border-radius: 0.3rem;
}

.no-rooms {
  text-align: center;
  color: var(--text-color);
  margin-top: 1rem;
}
</style>
