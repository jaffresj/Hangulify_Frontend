import { ref, onMounted } from 'vue';
import axios from 'axios';

export function useRooms(token) {
  const rooms       = ref([]);
  const activeRoom  = ref(null);

  async function fetchRooms() {
    const { data } = await axios.get(`${process.env.VUE_APP_API_URL}/chat/`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    rooms.value = data;
  }

  async function createRoom({ name, isGroup, memberIds }) {
    const { data } = await axios.post(`${process.env.VUE_APP_API_URL}/chat/`, {
      name, is_group: isGroup, memberIds
    }, { headers: { Authorization: `Bearer ${token}` } });
    rooms.value.push(data);
    return data;
  }

  onMounted(fetchRooms);

  return {
    rooms, activeRoom,
    fetchRooms,
    createRoom,
    renameRoom,
    inviteMember,
    removeMember
  };
}
