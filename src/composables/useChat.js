import { ref, onMounted, onUnmounted } from 'vue';
import { io } from 'socket.io-client';
import axios from 'axios';
import { useUserStore } from '@/stores/userStore';

export function useChat(roomId, token) {
  const messages    = ref([]);
  const isUploading = ref(false);
  let socket        = null;
  const userStore   = useUserStore();

  onMounted(async () => {
    const { data } = await axios.get(
      `${process.env.VUE_APP_API_URL}/chat/${roomId}/messages`,
      {
        headers: { Authorization: `Bearer ${token}` },
        params: { limit: 100 }
      }
    );
    messages.value = data;

    socket = io(process.env.VUE_APP_API_URL, {
      auth: { token },
      transports: ['websocket']
    });

    socket.on('connect', () => {
      socket.emit('joinRoom', { roomId });
    });

    socket.on('connect_error', err => {
      console.error("Socket connect_error :", err.message);
    });

    socket.on('message:new', msg => {
      if (!msg.sender) {
        msg.sender = {
          id: userStore.user.id,
          username: userStore.user.username
        };
      }
      messages.value.push(msg);
    });

    socket.on('message:edited', edited => {
      if (!edited.sender) {
        edited.sender = {
          id: userStore.user.id,
          username: userStore.user.username
        };
      }
      const idx = messages.value.findIndex(m => m.id === edited.id);
      if (idx !== -1) {
        messages.value.splice(idx, 1, edited);
      }
    });
  });

  async function sendMessage({ content, file }) {
    let attachments = [];
    if (file) {
      isUploading.value = true;
      const form = new FormData();
      form.append('file', file);
      const { data } = await axios.post(
        `${process.env.VUE_APP_API_URL}/chat/upload`,
        form,
        {
          headers: { Authorization: `Bearer ${token}` },
          onUploadProgress: e => {
            const progress = Math.round((e.loaded * 100) / e.total);
            isUploading.value = progress < 100;
          }
        }
      );
      attachments.push({
        url: data.url,
        type: data.mimetype.startsWith('image') ? 'image'
             : data.mimetype.startsWith('audio') ? 'audio'
             : 'file',
        originalName: data.originalName
      });
      isUploading.value = false;
    }

    socket.emit('message:new', { roomId, content, attachments });
  }

  function editMessage(messageId, newContent) {
    socket.emit('message:edit', { messageId, newContent });
  }

  onUnmounted(() => {
    if (socket) socket.disconnect();
  });

  return { messages, isUploading, sendMessage, editMessage };
}
