<template>
  <div class="chat">
    <div
      class="messages"
      v-auto-scroll="messages.length"
      @click="closeContextMenu"
      @scroll.passive="onScroll"
      ref="messagesContainer"
    >
      <template v-for="group in groupedByDay" :key="group.dateKey">
        <div
          v-for="m in group.items"
          :key="m.id"
          class="message"
          :class="{ mine: m.sender.id===currentUserId }"
          @contextmenu.prevent="onContextMenu($event,m)"
        >
          <div v-if="editingId === m.id" class="edit-overlay">
            <textarea v-model="editingContent" class="edit-input"></textarea>
            <div class="edit-actions">
              <button @click="saveEdit" class="btn-small">{{ $t('chat.send') }}</button>
              <button @click="cancelEdit" class="btn-small">{{ $t('chat.cancel') }}</button>
            </div>
          </div>

          <div v-else>
            <div class="message-header">
              <strong class="sender">
                {{ m.sender.id === currentUserId ? $t('chat.me') : m.sender.username }}
              </strong>
              <em v-if="m.date_edited" class="edited">{{ $t('chat.edited') }}</em>
            </div>

            <p class="message-content">{{ m.content }}</p>

            <div class="attachments">
              <template v-if="images(m).length === 1">
                <img
                  :src="baseUrl + images(m)[0].url"
                  class="chat-image single"
                />
              </template>
              <template v-else>
                <div
                  v-for="a in images(m)"
                  :key="a.url"
                  class="grid-image"
                >
                  <img :src="baseUrl + a.url" class="chat-image multi" />
                </div>
              </template>

              <audio
                v-for="a in audios(m)"
                :key="a.url"
                controls
                :src="baseUrl + a.url"
                class="chat-audio"
              />

              <a
                v-for="a in files(m)"
                :key="a.url"
                :href="baseUrl + a.url"
                target="_blank"
                class="chat-file"
              >
                {{ a.originalName }}
              </a>
            </div>

            <div class="timestamp">
              {{ relTime(m.date_sent) }}
              <span
                v-if="
                  m.id === lastSentMessageId &&
                  otherLastRead &&
                  new Date(m.date_sent) < new Date(otherLastReadLocal)
                "
                class="read-receipt"
              >{{ $t('chat.read') }}</span>
            </div>
          </div>
        </div>
      </template>

      <!-- menu contextuel -->
      <div
        v-if="contextMenu.visible"
        class="context-menu"
        :style="{ top: contextMenu.y + 'px', left: contextMenu.x + 'px' }"
      >
        <button @click="startEditing(contextMenu.message)">{{ $t('chat.modify') }}</button>
      </div>
    </div>

    <!-- composer -->
    <div class="composer">
      <textarea
        v-model="draft"
        :disabled="isUploading"
        :placeholder="$t('chat.yourMessage')"
      ></textarea>

      <div class="file-input">
        <label for="file-upload" class="file-label">{{ $t('chat.attach') }}</label>
        <input
          id="file-upload"
          type="file"
          @change="onFile"
          :disabled="isUploading"
        />
      </div>

      <button
        class="send"
        @click="send"
        :disabled="isUploading || (!draft && !file)"
      >
        <span v-if="isUploading">{{ $t('chat.sending') }}</span>
        <span v-else>{{ $t('chat.send') }}</span>
      </button>
    </div>
  </div>
</template>

<script>
import axios from 'axios'
import { io } from 'socket.io-client'
import { useUserStore } from '@/stores/userStore'
import { format, isToday, isYesterday } from 'date-fns' 

export default {
  name: 'ChatPopup',
  props: { 
    roomId: {
      type: [String, Number],
      required: true
    },
    otherLastRead: { 
      type: String, 
      default: null 
    }
  },
  data() {
    return {
      messages: [],
      earliestLoaded: null,
      loadingOlder: false,
      noMoreHistory: false,
      lastSentMessageId: null,
      draft: '',
      file: null,
      isUploading: false,
      socket: null,
      contextMenu: { visible: false, x: 0, y: 0, message: null },
      editingId: null,
      editingContent: '',
      otherLastReadLocal: this.otherLastRead
    }
  },
  watch: {
    otherLastRead(newVal) {
      this.otherLastReadLocal = newVal
    }
  },
  computed: {
    baseUrl() { return process.env.VUE_APP_API_URL },
    currentUserId() { return useUserStore().user.id },
    groupedByDay() {
      const groups = []
      this.messages.forEach(m => {
        const d = new Date(m.date_sent)
        const key = d.toISOString().slice(0,10)
        let grp = groups.find(g => g.dateKey === key)
        if (!grp) {
          let label = format(d, 'dd/MM/yyyy')
          if (isToday(d))       label = "Aujourd’hui"
          else if (isYesterday(d)) label = "Hier"
          grp = { dateKey: key, label, items: [] }
          groups.push(grp)
        }
        grp.items.push(m)
      })
      return groups
    }
  },
  directives: {
    autoScroll: {
      mounted(el) {
        el.scrollTop = el.scrollHeight
      },
      updated(el, binding) {
        const vm = binding.instance
        if (vm.loadingOlder) return
        if (vm.editingId !== null || vm.contextMenu.visible) {
          return
        }
        if (binding.value > binding.oldValue) {
          el.scrollTop = el.scrollHeight
        }
      } 
    }
  },
  mounted() {
    this.fetchHistory()
    this.initSocket()
  },
  beforeUnmount() {
    if (this.socket) this.socket.disconnect()
  },
  methods: {
    images(m) {
      return (m.attachments || []).filter(a => a.type === 'image')
    },
    audios(m) {
      return (m.attachments || []).filter(a => a.type === 'audio')
    },
    files(m) {
      return (m.attachments || []).filter(a => a.type === 'file')
    },
    async fetchHistory() {
      const { data } = await axios.get(
        `${process.env.VUE_APP_API_URL}/chat/${this.roomId}/messages`,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
          params: { limit: 20 }
        }
      )
      this.messages = data.map(m => ({
        ...m,
        attachments: typeof m.attachments === 'string'
        ? JSON.parse(m.attachments)
        : (m.attachments || [])
     }))
      if (data.length) {
        this.earliestLoaded = data[0].date_sent
      }
      const mine = this.messages.filter(m => m.sender.id === this.currentUserId);
      if (mine.length) {
        this.lastSentMessageId = mine[mine.length - 1].id;
      }
    },

    initSocket() {
      this.socket = io(this.baseUrl, {
        auth: { token: localStorage.getItem('token') },
        transports: ['websocket']
      });

      this.socket.on('connect', () =>
        this.socket.emit('joinRoom', { roomId: this.roomId, markRead: true })
      );

      this.socket.on('message:read', ({ roomId, userId, last_read_at }) => {
        if (roomId === this.roomId && userId !== this.currentUserId) {
          this.otherLastReadLocal = last_read_at;
        }
      });

      this.socket.on('message:new', msg => {
        if (!msg.sender) {
          const me = useUserStore().user;
          msg.sender = { id: me.id, username: me.username };
        }
        this.messages.push(msg);
        if (msg.sender.id === this.currentUserId) {
          this.lastSentMessageId = msg.id
        }
        this.socket.emit('message:read', { roomId: this.roomId });
      });

      this.socket.on('message:edited', edited => {
        if (!edited.sender) {
          const me = useUserStore().user;
          edited.sender = { id: me.id, username: me.username };
        }
        const i = this.messages.findIndex(m => m.id === edited.id);
        if (i !== -1) {
          this.messages.splice(i, 1, edited);
        }
      });
    },

    onFile(e) {
      this.file = e.target.files[0]
    },

    async send() {
      let attachments = []
      if (this.file) {
        this.isUploading = true
        const form = new FormData()
        form.append('file', this.file)
        const { data } = await axios.post(
          `${process.env.VUE_APP_API_URL}/chat/upload`,
          form,
          {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            onUploadProgress: e => (this.isUploading = e.loaded < e.total)
          }
        )
        attachments.push({
          url: data.url,
          type: data.mimetype.startsWith('image') ? 'image'
               : data.mimetype.startsWith('audio') ? 'audio'
               : 'file',
          originalName: data.originalName
        })
        this.isUploading = false
      }
      this.socket.emit('message:new', {
        roomId: this.roomId,
        content: this.draft,
        attachments
      })
      this.draft = ''
      this.file = null
    },

    onContextMenu(evt, message) {
      if (message.sender.id !== this.currentUserId || !message.content) return
      this.contextMenu = {
        visible: true,
        x: evt.clientX,
        y: evt.clientY,
        message
      }
    },
    closeContextMenu() {
      this.contextMenu.visible = false
    },
    startEditing(message) {
      this.editingId      = message.id
      this.editingContent = message.content
      this.closeContextMenu()
    },
    saveEdit() {
      const id = this.editingId
      const idx = this.messages.findIndex(m => m.id === id)
      if (idx !== -1) {
        this.messages[idx].content      = this.editingContent
        this.messages[idx].date_edited  = new Date().toISOString()
      }
      this.socket.emit('message:edit', {
        messageId: id,
        newContent: this.editingContent
      })
      this.editingId = null
    },
    cancelEdit() {
      this.editingId = null
    },

    relTime(dateStr) {
      const d = new Date(dateStr).getTime()
      const diff = (Date.now() - d) / 1000
      if (diff < 60)   return `il y a ${Math.floor(diff)} s`
      if (diff < 3600) return `il y a ${Math.floor(diff/60)} min`
      if (diff < 86400) return `il y a ${Math.floor(diff/3600)} h`
      return `il y a ${Math.floor(diff/86400)} j`
    },
    async loadOlder() {
      if (this.loadingOlder || this.noMoreHistory) return;
      this.loadingOlder = true;

      const container = this.$refs.messagesContainer;
      const prevHeight = container.scrollHeight;

      const { data } = await axios.get(
        `${this.baseUrl}/chat/${this.roomId}/messages`,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
          params: { limit: 20, before: this.earliestLoaded }
        }
      );

      if (!data.length) {
        this.noMoreHistory = true;
      } else {
        this.earliestLoaded = data[0].date_sent;
        const older = data.map(m => ({
          ...m,
          attachments: typeof m.attachments === 'string'
            ? JSON.parse(m.attachments)
            : (m.attachments || [])
        }))
        this.messages = [...older, ...this.messages]
        await this.$nextTick();
        const newHeight = container.scrollHeight;
        container.scrollTop = newHeight - prevHeight;
      }

      this.loadingOlder = false;
    },
    onScroll() {
      const el = this.$refs.messagesContainer
      if (el.scrollTop < 100) {
        this.loadOlder()
      }
    },
  },
}
</script>

<style scoped>
.chat {
  display: flex;
  flex-direction: column;
  min-height: calc(100% - 1rem);
  max-height: calc(100% - 9rem);
}

.messages {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  background: var(--background-color);
  display: flex;
  flex-direction: column;
}

.message {
  position: relative;
  max-width: 70%;
  margin-bottom: 0.75rem;
  padding: 0.6rem 0.9rem;
  border-radius: 18px;
  background: #e5e5ea;
  color: #000;
  word-wrap: break-word;
}
.message.mine {
  margin-left: auto;
  border-radius: 18px 18px 0 18px;
  background: #6d6d6e;
  color: #fff;
}

.message-header {
  display: flex;
  align-items: baseline;
  margin-bottom: 0.3rem;
}
.sender {
  font-weight: bold;
  margin-right: 0.4rem;
}
.edited {
  font-size: 0.75rem;
  opacity: 0.7;
}

.message-content {
  margin: 0;
}

.attachments {
  margin-top: 0.5rem;
  display: grid;
  gap: 0.5rem;
}
.attachments .single {
  width: 100%;
  border-radius: 6px;
}
.attachments .grid-image {
  width: 100%;
}
.attachments .multi {
  width: 100%;
  object-fit: cover;
  border-radius: 6px;
}
.chat-audio {
  width: 100%;
}
.chat-file {
  color: var(--accent-color);
  text-decoration: underline;
}

.timestamp {
  margin-top: 0.3rem;
  font-size: 0.75rem;
  opacity: 0.6;
  text-align: right;
}

.read-receipt {
  margin-left: 0.5rem;
  font-weight: bold;
  color: var(--accent-color);
}

.context-menu {
  position: fixed;
  background: white;
  border: 1px solid black;
  border-radius: 4px;
  z-index: 1001;
}
.context-menu button {
  display: block;
  padding: 0.5rem 1rem;
  width: 100%;
  background: none;
  border: none;
  text-align: left;
  cursor: pointer;
}

.edit-overlay {
  background: #6d6d6e;
  padding: 0.6rem;
  border-radius: 8px;
}
.edit-overlay textarea {
  flex: 1;
  min-height: 3rem;
  padding: 0.5rem;
  border: 1px solid var(--input-border);
  border-radius: 4px;
  resize: none;
  margin-right: 0.5rem;
}
.edit-input {
  width: 100%;
  min-height: 3rem;
}
.edit-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 0.5rem;
}
.btn-small {
  padding: 0.5rem 1rem;
  background: var(--accent-color);
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.composer {
  display: flex;
  align-items: center;
  padding: 0.75rem 1rem;
  border-top: 1px solid var(--input-border);
  background: var(--input-background);
}
.composer textarea {
  flex: 1;
  min-height: 3rem;
  padding: 0.5rem;
  border: 1px solid var(--input-border);
  border-radius: 4px;
  resize: none;
  margin-right: 0.5rem;
}
.file-input {
  position: relative;
  margin-right: 0.5rem;
}
.file-input input[type='file'] {
  display: none;
}
.file-label {
  font-size: 1.25rem;
  cursor: pointer;
}
.send {
  padding: 0.5rem 1rem;
  background: var(--accent-color);
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.send[disabled] {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
