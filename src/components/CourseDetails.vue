<template>
  <div class="block-formB">
    <div v-if="errorMessage" class="text-center">
      <p class="message error">{{ errorMessage }}</p>
      <button class="btn" @click="$router.go(-1)">{{ $t('courseDetails.back') }}</button>
    </div>
    <div v-else>
      <button class="btn btn-secondary no-width" @click="$router.go(-1)">{{ $t('courseDetails.back') }}</button>
      <p>
        <strong>{{ $t('courseDetails.professor') }}</strong> {{ course.professor.username }}
      </p>
      <h1 class="text-center">{{ course.title }}</h1>
      <p>
        <span v-for="(line, i) in course.description.split('/n')" :key="i">
          {{ line }}<br />
        </span>
      </p>

      <h2>{{ $t('courseDetails.courseContent') }}</h2>
      <div v-if="course.sections.length > 0">
        <div
          v-for="(section, index) in course.sections"
          :key="section.id"
          class="section-item"
          :class="{ 'section-title': section.section_type === 'title' && index > 0 }"
        >
          <h3 v-if="section.section_type === 'title'">{{ section.title }}</h3>
          <p v-if="section.section_type === 'text'">
            <span v-for="(line, i) in section.content.split('/n')" :key="i">
              {{ line }}<br />
            </span>
          </p>
          <div v-if="section.section_type === 'file'">
            <div class="section-image" v-if="section.file_type.includes('image')">
              <img
                :src="section.file_path"
                alt="Course image"
                class="course-image"
              />
            </div>
            <audio
              v-else-if="section.file_type.includes('audio')"
              :src="section.file_path"
              controls
            ></audio>
            <a
              v-else
              :href="section.file_path"
              target="_blank"
              class="download-link"
            >
              Download file
            </a>
          </div>
          <div v-if="section.section_type === 'youtube'" class="youtube-section">
            <div class="youtube-container">
              <iframe
                :src="`https://www.youtube.com/embed/${extractYouTubeID(section.youtube_url)}`"
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen>
              </iframe>
            </div>
          </div>
        </div>
      </div>
      <p v-else>{{ $t('courseDetails.noSection') }}</p>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      course: {
        title: "",
        description: "",
        professor: {},
        sections: [],
      },
      errorMessage: null,
    };
  },
  methods: {
    extractYouTubeID(url) {
      const m = url.match(/[?&]v=([^&#]+)/);
      return m ? m[1] : url.split('/').pop();
    },
    async fetchCourse() {
      try {
        const courseId = this.$route.params.id;
        const response = await axios.get(`${process.env.VUE_APP_API_URL}/user/courses/${courseId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        this.course = response.data.course;
      } catch (error) {
        console.error("Erreur lors de la récupération du cours :", error.response?.data.error);
        this.errorMessage = error.response?.data.error;
      }
    },
  },
  mounted() {
    this.fetchCourse();
  },
};
</script>

<style scoped>
.block-formB {
  padding: 35px;
  background-color: var(--background-color);
  color: var(--text-color);
}

.section-item {
  margin-bottom: 20px;
}

.section-title {
  margin-top: 60px;
}

.course-image {
  width: 100%;
  max-width: 800px;  
  height: auto;
  border-radius: 8px;
  margin-top: 10px;
}

audio {
  width: 100%;
  margin-top: 10px;
}

.download-link {
  display: inline-block;
  padding: 10px 15px;
  background-color: var(--button-background);
  color: white;
  text-decoration: none;
  border-radius: 5px;
  margin-top: 10px;
}

.download-link:hover {
  background-color: var(--button-hover);
}

h1, h2, h3 {
  margin-top: 20px;
}

p {
  line-height: 1.6;
  margin-bottom: 10px;
}

.youtube-section {
  display: flex;
  justify-content: center; 
  margin: 20px 0;    
}

.youtube-container {
  position: relative;
  width: 100%;
  max-width: 800px;  
  aspect-ratio: 16 / 9; 
  margin: 0 auto;   
}

.youtube-container iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: none;
  border-radius: 8px;
}

.section-image {
  display: flex;
  justify-content: center; 
  margin: 20px 0;    
}
</style>
