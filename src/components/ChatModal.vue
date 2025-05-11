<template>
  <div v-if="visible" class="chat-modal">
    <div class="modal">
      <header class="modal-header">
        <button
          v-if="selectedRoom || creatingRoom"
          class="btn-back"
          @click="backToList"
          :aria-label="$t('chatModal.back')"
        >←</button>

        <button
          v-else-if="!selectedRoom && !creatingRoom"
          class="btn-create"
          @click="creatingRoom = true"
          :aria-label="$t('chatModal.createDiscussion')"
        >✚</button>

        <button
          class="btn-close"
          @click="closeModal"
          :aria-label="$t('chatModal.close')"
        >×</button>

        <h3 class="modal-title">
          <template v-if="creatingRoom">{{ $t('chatModal.createDiscussion') }}</template>
          <template v-else-if="selectedRoom">{{ selectedRoom.name }}</template>
          <template v-else>{{ $t('chatModal.myDiscussions') }}</template>
        </h3>
      </header>

      <div class="chat-container">
        <NewRoom
          v-if="creatingRoom"
          @room-created="onRoomCreated"
        />

        <RoomsList
          v-else-if="!selectedRoom"
          ref="roomsList"
          @room-selected="onRoomSelected"
        />

        <ChatPopup
          v-else
          :roomId="selectedRoom.id"
          :other-last-read="selectedRoom.otherLastRead"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { useUserStore } from '@/stores/userStore'
import RoomsList     from '@/components/RoomsList.vue'
import ChatPopup     from '@/components/ChatPopup.vue'
import NewRoom       from '@/components/NewRoom.vue'

export default {
  name: 'ChatModal',
  components: { RoomsList, ChatPopup, NewRoom },
  props: {
    visible: { type: Boolean, required: true }
  },
  data() {
    return {
      creatingRoom:  false,
      selectedRoom:  null
    }
  },
  computed: {
    currentUserId() {
      return useUserStore().user.id
    },
    canManageGroup() {
      const r = this.selectedRoom
      if (!r || !r.is_group) return false
      return r.roomMembers.some(m =>
        m.user.id === this.currentUserId && m.is_admin
      )
    }
  },
  methods: {
    onRoomSelected(room) {
      this.selectedRoom  = room
      this.creatingRoom  = false
    },
    onRoomCreated(room) {
      this.creatingRoom = false
      this.selectedRoom = room
      this.$refs.roomsList.fetchRooms()
    },
    backToList() {
      this.creatingRoom = false
      this.selectedRoom = null
    },
    closeModal() {
      this.backToList()
      this.$emit('close')
    }
  }
}
</script>

<style scoped>
.chat-modal { position: fixed; bottom: 35px; right: 16px; z-index:1000; }
.modal {
  background: var(--background-color);
  border-radius: 12px;
  box-shadow: 0 2px 12px var(--text-color);
  display: flex; flex-direction: column;
  width: 34vw; max-width:345px; min-width: 315px;
  height:60vh; max-height:567px; min-height: 335px;
  overflow: hidden;
}
.modal-header {
  display:flex; align-items:center;
  position:relative;
  padding:0.5rem 1rem;
  background:var(--input-background);
  border-bottom:1px solid var(--input-border);
}
.modal-title {
  flex:1; text-align:center;
  margin:0;color:var(--text-color);
  font-size:1rem;
}
.btn-back, .btn-create, .btn-settings, .btn-close {
  background:none; border:none;
  font-size:1.5rem; cursor:pointer;
  color:var(--text-color);
  position:absolute;
}
.btn-back { left:1rem; }
.btn-create { left:1rem; }
.btn-close { right:1rem; }
.chat-container { flex:1; overflow:hidden; }
.chat-container > * { overflow:hidden; }
</style>
