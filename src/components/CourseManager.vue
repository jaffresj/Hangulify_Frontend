<template>
  <div class="course-manager-container">
    <button v-if="!editingCourse" class="btn-create-course" @click="showCreateCourseForm = !showCreateCourseForm">
      {{ showCreateCourseForm ? "Annuler" : "Créer un nouveau cours" }}
    </button>

    <div v-if="showCreateCourseForm && !editingCourse" class="form-section">
      <h3>Créer un cours</h3>
      <input v-model="newCourseForm.title" placeholder="Titre du cours" />
      <textarea v-model="newCourseForm.description" placeholder="Description"></textarea>
      <p class="info-text">
        Le titre et la description du cours sont obligatoires.
      </p>
      <label>
        Public
        <input type="checkbox" v-model="newCourseForm.is_public" class="no-width" />
      </label>

      <h4>Sections du cours</h4>
      <div v-for="(section, index) in newCourseForm.sections" :key="index" class="section-item">
        <select v-model="section.type">
          <option value="text">Texte</option>
          <option value="file">Fichier</option>
          <option value="title">Titre</option>
          <option value="exercise">Exercice</option>
        </select>

        <div v-if="section.type === 'text'" class="section-item-div">
          <textarea v-model="section.content" placeholder="Contenu de la section"></textarea>
        </div>

        <div v-else-if="section.type === 'file'" class="section-item-div">
          <input
            type="file"
            accept="image/*,application/pdf,audio/*,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation"
            @change="handleFileUpload($event, section)"
          />
          <div v-if="section.file_path">
            <a :href="section.file_path" target="_blank">Voir le fichier actuel</a>
          </div>
        </div>

        <div v-else-if="section.type === 'title'" class="section-item-div">
          <input v-model="section.title" placeholder="Titre de la section" />
        </div>

        <div v-else-if="section.type === 'exercise'" class="section-item-div">
          <select v-model="section.exercise_id">
            <option value="" disabled>Choisir un exercice</option>
            <option v-for="ex in exercises" :key="ex.id" :value="ex.id">
              {{ ex.title }}
            </option>
          </select>
        </div>

        <div class="section-buttons">
          <button @click="moveSectionUp(index)" :disabled="index === 0">↑</button>
          <button @click="moveSectionDown(index)" :disabled="index === newCourseForm.sections.length - 1">↓</button>
        </div>

        <button @click="removeSection(index)">Supprimer la section</button>
      </div>

      <button @click="addSection('create')">Ajouter une section</button>
      <button @click="createCourse">Créer</button>
    </div>

    <ul v-if="!showCreateCourseForm">
      <li v-for="course in filteredCourses" :key="course.id">
        <h4>{{ course.title }}</h4>
        <p>{{ course.description }}</p>
        <p v-if="course.is_public">Ce cours est public.</p>
        <p v-else>Ce cours est privé.</p>
        <button @click="deleteCourse(course.id)">Supprimer</button>
        <button @click="startEditingCourse(course)">Modifier</button>
      </li>
    </ul>

    <div v-if="editingCourse && !showCreateCourseForm" class="form-section">
      <h3>Modifier le cours</h3>
      <input v-model="editingCourseForm.title" placeholder="Titre du cours" />
      <textarea v-model="editingCourseForm.description" placeholder="Description"></textarea>
      <p class="info-text">
        Le titre et la description du cours sont obligatoires.
      </p>
      <label>
        Public
        <input type="checkbox" v-model="editingCourseForm.is_public" class="no-width" />
      </label>

      <h4>Sections du cours</h4>
      <div v-for="(section, index) in editingCourseForm.sections" :key="index" class="section-item">
        <select v-model="section.type">
          <option value="text">Texte</option>
          <option value="file">Fichier</option>
          <option value="title">Titre</option>
          <option value="exercise">Exercice</option>
        </select>

        <div v-if="section.type === 'text'" class="section-item-div">
          <textarea v-model="section.content" placeholder="Contenu de la section"></textarea>
        </div>

        <div v-else-if="section.type === 'file'" class="section-item-div">
          <input
            type="file"
            accept="image/*,application/pdf,audio/*,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation"
            @change="handleFileUpload($event, section)"
          />
          <div v-if="section.file_path">
            <a :href="section.file_path" target="_blank">Voir le fichier actuel</a>
          </div>
        </div>

        <div v-else-if="section.type === 'title'" class="section-item-div">
          <input v-model="section.title" placeholder="Titre de la section" />
        </div>

        <div v-else-if="section.type === 'exercise'" class="section-item-div">
          <select v-model="section.exercise_id">
            <option value="" disabled>Choisir un exercice</option>
            <option v-for="ex in exercises" :key="ex.id" :value="ex.id">
              {{ ex.title }}
            </option>
          </select>
        </div>

        <div class="section-buttons">
          <button @click="moveSectionUp(index, 'edit')" :disabled="index === 0">↑</button>
          <button @click="moveSectionDown(index, 'edit')" :disabled="index === editingCourseForm.sections.length - 1">↓</button>
        </div>

        <button @click="removeSection(index, 'edit')">Supprimer la section</button>
      </div>

      <button @click="addSection('edit')">Ajouter une section</button>
      <button @click="updateCourse">Mettre à jour</button>
      <button @click="cancelEditing">Annuler</button>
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
      exercises: [],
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
    async fetchExercises() {
      try {
        const response = await axios.get(
          `${process.env.VUE_APP_API_URL}/professor/${this.professorId}/exercises`,
          { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
        );
        this.exercises = response.data.exercises;
      } catch (error) {
        console.error("Erreur lors de la récupération des exercices :", error.response?.data || error);
      }
    },
    async createCourse() {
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
            formData.append(`sections[${index}][content]`, section.content);
          } else if (section.type === "file") {
            formData.append(`sections[${index}][file_type]`, section.file_type);
            formData.append(`sections[${index}][file]`, section.file);
          } else if (section.type === "exercise") {
            formData.append(`sections[${index}][exercise_id]`, section.exercise_id);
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
      }
    },
    async updateCourse() {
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
            formData.append(`sections[${index}][content]`, section.content);
          } else if (section.type === "file") {
            formData.append(`sections[${index}][file_type]`, section.file_type);
            formData.append(`sections[${index}][file]`, section.file);
          } else if (section.type === "exercise") {
            formData.append(`sections[${index}][exercise_id]`, section.exercise_id);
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
          exercise_id: section.section_type === "exercise" ? section.exercise_id : null,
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
      targetForm.sections.push({ type: "title", title: "", content: "", file_path: null, file_type: null, file: null, exercise_id: null, id: null });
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
      const file = event.target.files[0];
      section.file_type = file.type;
      section.file = file;
    },
  },
  mounted() {
    this.fetchCourses();
    this.fetchExercises();
  },
};
</script>

<style scoped>
.course-manager-container {
  padding: 20px;
  background-color: var(--background-color);
  border-radius: 10px;
  box-shadow: 0 4px 8px var(--box-shadow);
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
</style>
