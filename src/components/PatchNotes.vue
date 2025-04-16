<template>
  <div class="patch-notes">
    <h1>{{ $t('patchNotes.title') }}</h1>

    <div v-if="errorMessage" class="text-center">
      <p class="message error">{{ errorMessage }}</p>
    </div>

    <div v-else>
      <div v-if="isLoading" class="loading-container">
        <p>{{ $t('patchNotes.loading') }}</p>
      </div>

      <div v-else>
        <!-- Released Patch Notes -->
        <section v-if="released.length">
          <h2>{{ $t('patchNotes.releasedSection') }}</h2>
          <div v-for="patch in released" :key="patch.id" class="patch released">
            <h3>{{ patch.version }} – {{ patch.title }}</h3>
            <p>{{ patch.description }}</p>
            <p>{{ $t('patchNotes.releasedOn') }}: {{ formatDate(patch.release_date) }}</p>
          </div>
        </section>

        <!-- Upcoming Patch Notes -->
        <section v-if="upcoming.length">
          <h2>{{ $t('patchNotes.upcomingSection') }}</h2>
          <div v-for="patch in upcoming" :key="patch.id" class="patch upcoming">
            <h3>{{ patch.version }} – {{ patch.title }}</h3>
            <p>{{ patch.description }}</p>
            <p>
              {{ $t(`patchNotes.status.${patch.status}`) }}
              <template v-if="patch.planned_start">— {{ formatDate(patch.planned_start) }}</template>
              <span v-if="patch.planned_end">&nbsp;</span>
              <template v-if="patch.planned_end"> {{ $t('patchNotes.until') }} {{ formatDate(patch.planned_end) }}</template>
            </p>
            <div :class="patch.status == 'delayed' ? 'progress-bar redbar' : 'progress-bar'" v-if="patch.status != 'future'">
              <div class="fill" :style="{ width: patch.progress + '%' }"></div>
            </div>
            <button class="btn btn-link" @click="patch.showComments = !patch.showComments">
              {{ $t('patchNotes.toggleComments') }}
            </button>
            <ul v-if="patch.showComments" class="comments">
              <li v-for="c in patch.comments" :key="c.id">
                <strong>{{ c.author }}</strong> ({{ formatDate(c.created_at) }}): {{ c.message }}
              </li>
            </ul>
          </div>
        </section>

        <!-- No Patch Notes -->
        <div v-if="!released.length && !upcoming.length">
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
      released: [],
      upcoming: [],
      isLoading: true,
      errorMessage: ''
    };
  },
  methods: {
    async fetchPatchNotes() {
      this.isLoading = true;
      try {
        const [resRel, resUp] = await Promise.all([
          axios.get(`${process.env.VUE_APP_API_URL}/patchnote/released`),
          axios.get(`${process.env.VUE_APP_API_URL}/patchnote/upcoming`)
        ]);
        this.released = resRel.data;
        this.upcoming = resUp.data.map(p => ({ ...p, showComments: false }));
      } catch (error) {
        console.error('Erreur lors de la récupération des patch notes:', error);
        this.errorMessage = this.$t('patchNotes.errorFetch');
      } finally {
        this.isLoading = false;
      }
    },
    formatDate(dateStr) {
      const date = new Date(dateStr);
      return date.toLocaleDateString();
    }
  },
  mounted() {
    this.fetchPatchNotes();
  }
};
</script>

<style scoped>
.patch-notes {
  padding: 30px;
}
.version {
  font-weight: bold;
}
.patch {
  border-bottom: 1px solid var(--text-color);
  padding: 10px 0;
}
.released {
  background-color: var(--background-color);
}
.upcoming {
  background-color: var(--background-color);
}
.loading-container {
  text-align: center;
}
.progress-bar {
  width: 100%;
  background: #eee;
  height: 8px;
  margin: 5px 0;
  border-radius: 4px;
}
.progress-bar .fill {
  height: 100%;
  background: #458b48;
  border-radius: 4px 0 0 4px;
}
.redbar .fill {
  background: #b6453d !important;
}
.comments {
  list-style: none;
  padding-left: 0;
}
.comments li {
  margin: 5px 0;
}
</style>
