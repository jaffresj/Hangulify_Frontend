<template>
    <div class="patch-notes">
      <h1>{{ $t('patchNotes.title') }}</h1>
      <div v-if="errorMessage" class="text-center">
        <p class="message error">{{ errorMessage }}</p>
        <button class="btn" @click="$router.go(-1)">{{ $t('patchNotes.back') }}</button>
      </div>
      <div v-else>
        <button class="btn btn-secondary no-width" @click="$router.go(-1)">{{ $t('patchNotes.back') }}</button>
        <div v-if="isLoading" class="loading-container">
          <p>{{ $t('patchNotes.loading') }}</p>
        </div>
        <div v-else>
          <div v-if="patchNotes.length">
            <div v-for="patch in patchNotes" :key="patch.id" class="patch">
              <h2>{{ patch.title }}</h2>
              <p>{{ patch.description }}</p>
              <p>
                {{ $t('patchNotes.status') }}:
                {{ patch.status === 'in-progress' ? $t('patchNotes.inProgress') : $t('patchNotes.future') }}
              </p>
              <p>{{ $t('patchNotes.date') }}: {{ formatDate(patch.created_at) }}</p>
            </div>
          </div>
          <div v-else>
            <p>{{ $t('patchNotes.noPatchNotes') }}</p>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import axios from 'axios';
  
  export default {
    name: 'PatchNotes',
    data() {
      return {
        patchNotes: [],
        isLoading: true,
      };
    },
    methods: {
      async fetchPatchNotes() {
        try {
          const res = await axios.get(`${process.env.VUE_APP_API_URL}/admin/patch-notes`);
          this.patchNotes = res.data.patchNotes;
        } catch (error) {
          console.error("Erreur lors de la récupération des patch notes", error);
        } finally {
          this.isLoading = false;
        }
      },
      formatDate(dateStr) {
        const date = new Date(dateStr);
        return date.toLocaleDateString();
      },
    },
    mounted() {
      this.fetchPatchNotes();
    },
  };
  </script>
  
  <style scoped>
  .patch-notes {
    padding: 20px;
  }
  
  .patch {
    border-bottom: 1px solid #ccc;
    padding: 10px 0;
  }
  
  .loading-container {
    text-align: center;
  }
  </style>
  