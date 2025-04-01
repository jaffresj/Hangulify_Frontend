<template>
  <div class="block-formB">
    <h1 class="text-center">{{ $t('courseList.title') }}</h1>
    <input
      v-model="searchQuery"
      @input="goToPage(1)"
      :placeholder="$t('courseList.searchPlaceholder')"
      class="form-control search-bar"
    />
    <div v-if="courses.length">
      <ul>
        <li v-for="course in courses" :key="course.id" class="course-item">
          <router-link :to="`/course/${course.id}`" class="course-link">
            <h2>{{ course.title }}</h2>
            <p>{{ course.description }}</p>
            <p>
              <strong>{{ $t('courseList.professor') }}</strong>
              {{ course.professor.username }}
            </p>
          </router-link>
        </li>
      </ul>
      <div class="pagination">
        <button @click="prevPage" :disabled="currentPage === 1">&lt;</button>
        <span v-for="page in totalPages" :key="page">
          <button @click="goToPage(page)" :class="{ active: currentPage === page }">{{ page }}</button>
        </span>
        <button @click="nextPage" :disabled="currentPage === totalPages">&gt;</button>
      </div>
    </div>
    <div v-else class="text-center">
      <p>{{ $t('courseList.noCourses') }}</p>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      courses: [],
      searchQuery: "",
      currentPage: 1,
      totalPages: 1,
      limit: 10
    };
  },
  mounted() {
    this.fetchCourses();
  },
  methods: {
    async fetchCourses() {
      try {
        const response = await axios.get(`${process.env.VUE_APP_API_URL}/user/courses`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          },
          params: { 
            search: this.searchQuery,
            page: this.currentPage,
            limit: this.limit 
          },
        });
        this.courses = response.data.courses;
        this.totalPages = response.data.totalPages;
      } catch (error) {
        console.error("Erreur lors de la récupération des cours :", error);
      }
    },
    goToPage(page) {
      this.currentPage = page;
      this.fetchCourses();
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.fetchCourses();
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
        this.fetchCourses();
      }
    }
  }
};
</script>

<style scoped>
.block-formB {
  padding: 35px;
  background-color: var(--background-color);
  color: var(--text-color);
}

.course-item {
  margin-bottom: 20px;
  padding: 15px;
  border: 1px solid var(--input-border);
  border-radius: 5px;
  transition: background-color 0.3s ease;
}

.course-item:hover {
  background-color: var(--menu-btn-hover);
}

.course-link {
  color: var(--text-color);
  text-decoration: none;
  display: block;
}

.course-link h2 {
  margin: 0 0 5px;
}

ul {
  list-style-type: none;
  padding: 0;
  max-height: 55vh;
  overflow-y: auto;
}

.course-link p {
  margin: 0;
  line-height: 1.4;
}

h1 {
  margin-bottom: 30px;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 20px;
}

.pagination button {
  margin: 0 5px;
  padding: 5px 10px;
  border: none;
  background-color: var(--input-border);
  cursor: pointer;
}

.pagination button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.pagination button.active {
  font-weight: bold;
  text-decoration: underline;
}
</style>
