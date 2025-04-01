<template>
  <div class="student-homeworks block-formB">
    <h2 class="text-center">{{ $t('studentHomeworks.title') }}</h2>
  
    <div v-if="loading" class="loading-container">
      <p>{{ $t('studentHomeworks.loading') }}</p>
    </div>
  
    <div v-else>
      <ul v-if="homeworks.length" class="homework-list">
        <li v-for="hw in homeworks" :key="hw.id" class="homework-item">
          <h3>{{ hw.title }}</h3>
          <p>{{ hw.description }}</p>
          <p>
            <strong>{{ $t('studentHomeworks.dueDateLabel') }}</strong>
            {{ formatDate(hw.due_date) }}
          </p>
          <div class="btn-group">
            <router-link :to="`/student-submit-homework/${hw.id}`" class="btn">
              {{ $t('studentHomeworks.submitButton') }}
            </router-link>
          </div>
        </li>
      </ul>
  
      <p v-else class="text-center">{{ $t('studentHomeworks.noHomework') }}</p>
    </div>
  </div>
</template>
  
  <script>
  import axios from 'axios';
  
  export default {
    name: 'StudentHomeworkList',
    data() {
      return {
        homeworks: [],
        loading: true
      };
    },
    methods: {
      async fetchHomeworks() {
        try {
          const res = await axios.get(`${process.env.VUE_APP_API_URL}/student/homeworks`, {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
          });
          this.homeworks = res.data.homeworks;
        } catch (error) {
          console.error("Erreur lors de la récupération des devoirs :", error);
        } finally {
          this.loading = false;
        }
      },
      formatDate(dateStr) {
        const date = new Date(dateStr);
        return date.toLocaleDateString();
      }
    },
    mounted() {
      this.fetchHomeworks();
    }
  };
  </script>
  
  <style scoped>
  .block-formB {
    padding: 20px;
    background-color: var(--background-color);
  }
  
  .homework-list {
    list-style: none;
    padding: 0;
    margin-top: 20px;
  }
  
  .homework-item {
    border: 1px solid var(--input-border);
    background-color: var(--background-color);
    border-radius: 8px;
    padding: 15px;
    margin-bottom: 15px;
    color: var(--text-color);
    box-shadow: 0 2px 4px var(--box-shadow);
  }
  
  .homework-item h3 {
    margin-top: 0;
    margin-bottom: 10px;
  }
  
  .download-link {
    display: inline-block;
    margin-top: 10px;
    padding: 8px 12px;
    background-color: var(--button-background);
    color: var(--text-color2);
    border-radius: 5px;
    text-decoration: none;
  }
  
  .download-link:hover {
    background-color: var(--button-hover);
  }
  </style>