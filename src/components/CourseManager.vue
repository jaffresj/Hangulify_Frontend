<template>
  <div class="course-manager-container">
    <h2 class="text-center">{{ $t('courseManager.title') }}</h2>

    <button v-if="!editingCourse" class="btn-create-course" @click="showCreateCourseForm = !showCreateCourseForm">
      {{ showCreateCourseForm ? $t('courseManager.cancelButton') : $t('courseManager.createCourseButton') }}
    </button>

    <div v-if="showCreateCourseForm && !editingCourse" class="form-section create-course">
      <h3>{{ $t('courseManager.createCourseForm.title') }}</h3>
      <input v-model="newCourseForm.title" :placeholder="$t('courseManager.createCourseForm.courseTitlePlaceholder')" />
      <textarea v-model="newCourseForm.description" :placeholder="$t('courseManager.createCourseForm.courseDescriptionPlaceholder')"></textarea>
      <p class="info-text">{{ $t('courseManager.createCourseForm.infoText') }}</p>
      <label>
        {{ $t('courseManager.createCourseForm.publicLabel') }}
        <input type="checkbox" v-model="newCourseForm.is_public" class="no-width" />
      </label>

      <h4>{{ $t('courseManager.createCourseForm.sectionsTitle') }}</h4>
      <div v-for="(section, index) in newCourseForm.sections" :key="index" class="section-item">
        <select v-model="section.type">
          <option value="text">{{ $t('courseManager.section.optionText') }}</option>
          <option value="file">{{ $t('courseManager.section.optionFile') }}</option>
          <option value="title">{{ $t('courseManager.section.optionTitle') }}</option>
          <option value="youtube">{{ $t('courseManager.section.optionYoutube') }}</option>
        </select>

        <div v-if="section.type === 'text'" class="section-item-div">
          <textarea v-model="section.content" :placeholder="$t('courseManager.section.textPlaceholder')"></textarea>
        </div>

        <div v-else-if="section.type === 'file'" class="section-item-div">
          <input
            type="file"
            accept="image/*,application/pdf,audio/*,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation"
            @change="handleFileUpload($event, section)"
          />
          <div v-if="section.file_path">
            <a :href="section.file_path" target="_blank">{{ $t('courseManager.section.fileUploadLabel') }}</a>
          </div>
        </div>

        <div v-else-if="section.type === 'title'" class="section-item-div">
          <input v-model="section.title" :placeholder="$t('courseManager.section.titlePlaceholder')" />
        </div>

        <div v-else-if="section.type === 'youtube'" class="section-item-div">
          <input
            type="url"
            v-model="section.youtubeUrl"
            :placeholder="$t('courseManager.section.youtubePlaceholder')"
          />
          <p v-if="section.youtubeUrl">{{ section.youtubeUrl }}</p>
        </div>

        <div class="section-buttons">
          <button @click="moveSectionUp(index)" :disabled="index === 0">{{ $t('courseManager.section.moveUp') }}</button>
          <button @click="moveSectionDown(index)" :disabled="index === newCourseForm.sections.length - 1">{{ $t('courseManager.section.moveDown') }}</button>
        </div>

        <button @click="removeSection(index)">{{ $t('courseManager.section.removeSection') }}</button>
      </div>

      <div class="button-collone">
        <button @click="addSection('create')">{{ $t('courseManager.createCourseForm.addSectionButton') }}</button>
          <button @click="createCourse" :disabled="createCourseLoading">
            <span v-if="createCourseLoading">{{ $t('courseManager.loadingText') }}</span>
            <span v-else>{{ $t('courseManager.createCourseForm.createButton') }}</span>
          </button>
      </div>
    </div>

    <ul v-if="!showCreateCourseForm">
      <li v-for="course in filteredCourses" :key="course.id">
        <h4>{{ course.title }}</h4>
        <p>{{ course.description }}</p>
        <p v-if="course.is_public">{{ $t('courseManager.courseList.courseItem.publicText') }}</p>
        <p v-else>{{ $t('courseManager.courseList.courseItem.privateText') }}</p>
        <button @click="deleteCourse(course.id)">{{ $t('courseManager.courseList.courseItem.deleteButton') }}</button>
        <button @click="startEditingCourse(course)">{{ $t('courseManager.courseList.courseItem.editButton') }}</button>
      </li>
    </ul>

    <div v-if="editingCourse && !showCreateCourseForm" class="form-section">
      <h3>{{ $t('courseManager.editCourseForm.title') }}</h3>
      <input v-model="editingCourseForm.title" :placeholder="$t('courseManager.editCourseForm.courseTitlePlaceholder')" />
      <textarea v-model="editingCourseForm.description" :placeholder="$t('courseManager.editCourseForm.courseDescriptionPlaceholder')"></textarea>
      <p class="info-text">{{ $t('courseManager.editCourseForm.infoText') }}</p>
      <label>
        {{ $t('courseManager.editCourseForm.publicLabel') }}
        <input type="checkbox" v-model="editingCourseForm.is_public" class="no-width" />
      </label>

      <h4>{{ $t('courseManager.editCourseForm.sectionsTitle') }}</h4>
      <div v-for="(section, index) in editingCourseForm.sections" :key="index" class="section-item">
        <select v-model="section.type">
          <option value="text">{{ $t('courseManager.section.optionText') }}</option>
          <option value="file">{{ $t('courseManager.section.optionFile') }}</option>
          <option value="title">{{ $t('courseManager.section.optionTitle') }}</option>
          <option value="youtube">{{ $t('courseManager.section.optionYoutube') }}</option>
        </select>

        <div v-if="section.type === 'text'" class="section-item-div">
          <textarea v-model="section.content" :placeholder="$t('courseManager.section.textPlaceholder')"></textarea>
        </div>

        <div v-else-if="section.type === 'file'" class="section-item-div">
          <input
            type="file"
            accept="image/*,application/pdf,audio/*,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation"
            @change="handleFileUpload($event, section)"
          />
          <div v-if="section.file_path">
            <a :href="section.file_path" target="_blank">{{ $t('courseManager.section.fileUploadLabel') }}</a>
          </div>
        </div>

        <div v-else-if="section.type === 'title'" class="section-item-div">
          <input v-model="section.title" :placeholder="$t('courseManager.section.titlePlaceholder')" />
        </div>

        <div v-else-if="section.type === 'youtube'" class="section-item-div">
          <input
            type="url"
            v-model="section.youtubeUrl"
            :placeholder="$t('courseManager.section.youtubePlaceholder')"
          />
          <p v-if="section.youtubeUrl">{{ section.youtubeUrl }}</p>
        </div>

        <div class="section-buttons">
          <button @click="moveSectionUp(index, 'edit')" :disabled="index === 0">{{ $t('courseManager.section.moveUp') }}</button>
          <button @click="moveSectionDown(index, 'edit')" :disabled="index === editingCourseForm.sections.length - 1">{{ $t('courseManager.section.moveDown') }}</button>
        </div>

        <button @click="removeSection(index, 'edit')">{{ $t('courseManager.section.removeSection') }}</button>
      </div>

      <div class="button-collone">
        <button @click="addSection('edit')">{{ $t('courseManager.editCourseForm.addSectionButton') }}</button>
        <div>
          <button @click="updateCourse" :disabled="updateCourseLoading">
            <span v-if="updateCourseLoading">{{ $t('courseManager.loadingText') }}</span>
            <span v-else>{{ $t('courseManager.editCourseForm.updateButton') }}</span>
          </button>
          <button @click="cancelEditing">{{ $t('courseManager.editCourseForm.cancelButton') }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import { useUserStore } from "@/stores/userStore";

export default {
  data() {
    return {
      courses: [],
      newCourseForm: {
        title: "",
        description: "",
        is_public: false,
        sections: [],
      },
      editingCourseForm: {
        id: null,
        title: "",
        description: "",
        is_public: false,
        sections: [],
      },
      showCreateCourseForm: false,
      editingCourse: false,
      createCourseLoading: false,
      updateCourseLoading: false,
    };
  },
  computed: {
    userStore() {
      return useUserStore();
    },
    filteredCourses() {
      return this.courses.filter((course) => course.id !== this.editingCourseForm.id);
    },
    professorId() {
      const userStore = useUserStore();
      return userStore.user?.id || null;
    },
  },
  methods: {
    async fetchCourses() {
      try {
        const response = await axios.get(`${process.env.VUE_APP_API_URL}/professor/courses`, {
          headers: {
            Authorization: `Bearer ${this.userStore.token}`,
          },
        });
        this.courses = response.data.map((course) => {
          course.sections = course.sections.sort((a, b) => a.section_order - b.section_order);
          return course;
        });
      } catch (error) {
        console.error("Erreur lors de la récupération des cours :", error.response?.data || error);
      }
    },
    async createCourse() {
      this.createCourseLoading = true;
      try {
        if (this.newCourseForm.title === "" || this.newCourseForm.description === "") {
          alert("Veuillez remplir tous les champs obligatoires.");
          return;
        }
        const formData = new FormData();
        formData.append("title", this.newCourseForm.title);
        formData.append("description", this.newCourseForm.description);
        formData.append("is_public", this.newCourseForm.is_public);

        this.newCourseForm.sections.forEach((section, index) => {
          formData.append(`sections[${index}][type]`, section.type);
          if (section.type === "title") {
            formData.append(`sections[${index}][title]`, section.title);
          } else if (section.type === "text") {
            formData.append(`sections[${index}][content]`, section.content.replace(/\\n/g, "/n"));
          } else if (section.type === "file") {
            formData.append(`sections[${index}][file_type]`, section.file_type);
            formData.append(`sections[${index}][file]`, section.file);
          } else if (section.type === "youtube") {
            formData.append(`sections[${index}][youtube_url]`, section.youtubeUrl);
          }
        });

        await axios.post(
          `${process.env.VUE_APP_API_URL}/professor/courses`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${this.userStore.token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );

        this.resetForm("create");
        this.fetchCourses();
      } catch (error) {
        console.error("Erreur lors de la création du cours :", error.response?.data || error);
      } finally {
        this.createCourseLoading = false;
      }
    },
    async updateCourse() {
      this.updateCourseLoading = true;
      try {
        const formData = new FormData();
        formData.append("title", this.editingCourseForm.title);
        formData.append("description", this.editingCourseForm.description);
        formData.append("is_public", this.editingCourseForm.is_public);

        this.editingCourseForm.sections.forEach((section, index) => {
          formData.append(`sections[${index}][type]`, section.type);
          formData.append(`sections[${index}][id]`, section.id);
          if (section.type === "title") {
            formData.append(`sections[${index}][title]`, section.title);
          } else if (section.type === "text") {
            formData.append(`sections[${index}][content]`, section.content.replace(/\\n/g, "/n"));
          } else if (section.type === "file") {
            formData.append(`sections[${index}][file_type]`, section.file_type);
            formData.append(`sections[${index}][file]`, section.file);
          } else if (section.type === "youtube") {
            formData.append(`sections[${index}][youtube_url]`, section.youtubeUrl);
          }
        });

        await axios.put(
          `${process.env.VUE_APP_API_URL}/professor/courses/${this.editingCourseForm.id}`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${this.userStore.token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );

        this.resetForm("edit");
        this.fetchCourses();
      } catch (error) {
        console.error(
          "Erreur lors de la mise à jour du cours :",
          error.response?.data || error
        );
      } finally {
        this.updateCourseLoading = false;
      }
    },
    async deleteCourse(courseId) {
      const resp = confirm("Êtes-vous sûr de vouloir supprimer ce cours ?");
      if (!resp) return;
      try {
        await axios.delete(`${process.env.VUE_APP_API_URL}/professor/courses/${courseId}`, {
          headers: {
            Authorization: `Bearer ${this.userStore.token}`,
          },
        });
        this.fetchCourses();
      } catch (error) {
        console.error("Erreur lors de la suppression du cours :", error.response?.data || error);
      }
    },
    startEditingCourse(course) {
      this.editingCourse = true;
      this.editingCourseForm = {
        id: course.id,
        title: course.title,
        description: course.description,
        is_public: course.is_public,
        sections: course.sections.map((section) => ({
          type: section.section_type,
          id: section.id,
          title: section.section_type === "title" ? section.title : null,
          content: section.section_type === "text" ? section.content : null,
          file_path: section.section_type === "file" ? section.file_path : null,
          file_type: section.section_type === "file" ? section.file_type : null,
          file: section.section_type === "file" ? section.file : null,
          youtubeUrl: section.section_type === "youtube" ? section.youtube_url : null,
        })),
      };
    },
    cancelEditing() {
      this.resetForm("edit");
    },
    resetForm(type) {
      if (type === "create") {
        this.newCourseForm = {
          title: "",
          description: "",
          is_public: false,
          sections: [],
        };
        this.showCreateCourseForm = false;
      } else if (type === "edit") {
        this.editingCourseForm = {
          id: null,
          title: "",
          description: "",
          is_public: false,
          sections: [],
        };
        this.editingCourse = false;
      }
    },
    addSection(type = "create") {
      const targetForm = type === "create" ? this.newCourseForm : this.editingCourseForm;
      targetForm.sections.push({ type: "title", title: "", content: "", file_path: null, file_type: null, file: null, id: null, youtubeUrl: null });
    },
    removeSection(index, type = "create") {
      const targetForm = type === "create" ? this.newCourseForm : this.editingCourseForm;
      targetForm.sections.splice(index, 1);
    },
    moveSectionUp(index, type = "create") {
      const targetForm = type === "create" ? this.newCourseForm : this.editingCourseForm;
      if (index > 0) {
        [targetForm.sections[index], targetForm.sections[index - 1]] = [
          targetForm.sections[index - 1],
          targetForm.sections[index],
        ];
      }
    },
    moveSectionDown(index, type = "create") {
      const targetForm = type === "create" ? this.newCourseForm : this.editingCourseForm;
      if (index < targetForm.sections.length - 1) {
        [targetForm.sections[index], targetForm.sections[index + 1]] = [
          targetForm.sections[index + 1],
          targetForm.sections[index],
        ];
      }
    },
    handleFileUpload(event, section) {
      const maxSize = 12 * 1024 * 1024; // 12 MB

      const file = event.target.files[0];
      if (file && file.size > maxSize) {
        alert(`La taille du fichier dépasse la limite autorisée de 12 MB.`);
        event.target.value = null;
      } else {
        section.file_type = file.type;
        section.file = file;
      }
    },
  },
  mounted() {
    this.fetchCourses();
  },
};
</script>

<style scoped>
.course-manager-container {
  background-color: var(--background-color);
}

.course-manager-container h3,
.course-manager-container h4 {
  color: var(--text-color);
  margin-bottom: 15px;
}

.course-manager-container .form-section {
  margin-bottom: 20px;
  padding: 20px;
  border-radius: 10px;
  background-color: var(--background-color);
  box-shadow: 0 2px 4px var(--box-shadow);
}

.course-manager-container .form-section input,
.course-manager-container .form-section textarea,
.course-manager-container .form-section select {
  width: 100%;
  margin-bottom: 15px;
  padding: 10px;
  border: 1px solid var(--input-border);
  border-radius: 5px;
  background-color: var(--background-color);
  color: var(--text-color);
  box-sizing: border-box;
}

.course-manager-container .section-item-div {
  width: 100%;
}

.btn-create-course {
  padding: 10px 15px;
  background-color: var(--button-background);
  color: var(--text-color2);
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.btn-create-course:hover {
  background-color: var(--button-hover);
}

.course-manager-container .form-section button {
  padding: 10px 15px;
  margin-right: 10px;
  border-radius: 5px;
  border: none;
  background-color: var(--button-background);
  color: var(--text-color2);
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.course-manager-container .form-section button:hover {
  background-color: var(--button-hover);
}

.course-manager-container .form-section button:disabled {
  background-color: #666666;
  color: #ccc;
}

.course-manager-container .form-section button:disabled:hover {
  background-color: #666666;
  color: #ccc;
  cursor: default;
}

.course-manager-container .section-item {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 15px;
  padding: 15px;
  background-color: var(--background-color);
  border: 1px solid var(--input-border);
  border-radius: 5px;
}

.course-manager-container .section-buttons {
  display: flex;
  gap: 5px;
}

.course-manager-container .section-buttons button {
  background-color: var(--button-secondary);
  color: var(--button-secondary-border);
  border: 1px solid var(--button-secondary-border);
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;
}

.course-manager-container .section-buttons button:hover {
  background-color: var(--button-secondary-hover);
  color: var(--text-color2);
}

.course-manager-container ul {
  list-style: none;
  padding: 0;
  margin-top: 20px;
}

.course-manager-container ul li {
  margin-bottom: 20px;
  padding: 15px;
  background-color: var(--background-color);
  border-radius: 10px;
  box-shadow: 0 2px 4px var(--box-shadow);
}

.course-manager-container ul li h4 {
  margin: 0;
  color: var(--text-color);
}

.course-manager-container ul li p {
  margin: 10px 0;
  color: var(--text-color);
}

.course-manager-container ul li button {
  padding: 8px 12px;
  margin-right: 10px;
  border-radius: 5px;
  border: none;
  cursor: pointer;
}

.course-manager-container ul li button:first-of-type {
  background-color: var(--error-color);
  color: var(--text-color2);
}

.course-manager-container ul li button:first-of-type:hover {
  background-color: #cc0000;
}

.course-manager-container ul li button:last-of-type {
  background-color: var(--button-background);
  color: var(--text-color2);
}

.course-manager-container ul li button:last-of-type:hover {
  background-color: var(--button-hover);
}

.course-manager-container label {
  display: flex;
}

.create-course {
  margin-top: 20px;
}

.button-collone {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 28px;
}
</style>
