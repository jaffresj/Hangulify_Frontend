<template>
  <div class="exercise-manager-container">
    <!-- Bouton pour afficher/cacher le formulaire de création si l'on n'est pas en mode édition -->
    <button
      v-if="!editingExercise"
      class="btn-toggle-form"
      @click="toggleCreateForm"
    >
      {{ showCreateForm ? "Annuler" : "Créer un nouvel exercice" }}
    </button>

    <!-- Formulaire de création d'exercice -->
    <div v-if="showCreateForm && !editingExercise" class="form-section">
      <h3>Créer un exercice</h3>
      <input v-model="newExerciseForm.title" placeholder="Titre de l'exercice" />
      <textarea v-model="newExerciseForm.description" placeholder="Description de l'exercice"></textarea>
      <label>
        Public
        <input type="checkbox" v-model="newExerciseForm.is_public" />
      </label>

      <h4>Questions</h4>
      <div
        v-for="(question, qIndex) in newExerciseForm.questions"
        :key="qIndex"
        class="question-item"
      >
        <select v-model="question.type">
          <option value="text">Texte</option>
          <option value="multiple_choice">Choix multiple</option>
        </select>
        <textarea v-model="question.text" placeholder="Texte de la question"></textarea>

        <!-- Boutons pour changer l'ordre de la question -->
        <div class="question-order-buttons">
          <button @click="moveQuestionUp(qIndex, 'create')" :disabled="qIndex === 0">↑</button>
          <button @click="moveQuestionDown(qIndex, 'create')" :disabled="qIndex === newExerciseForm.questions.length - 1">↓</button>
        </div>

        <!-- Gestion des options pour les questions à choix multiple -->
        <div v-if="question.type === 'multiple_choice'">
          <h5>Options</h5>
          <div
            v-for="(option, optIndex) in question.options"
            :key="optIndex"
            class="option-item"
          >
            <input v-model="question.options[optIndex]" placeholder="Option" />
            <button @click="removeOption(qIndex, optIndex)">Supprimer l'option</button>
          </div>
          <button @click="addOption(qIndex)">Ajouter une option</button>
        </div>

        <h5>Réponses correctes</h5>
        <textarea
          v-model="question.correct_answers"
          placeholder="Réponses correctes (séparées par des virgules)"
        ></textarea>
        <button @click="removeQuestion(qIndex, 'create')">Supprimer la question</button>
      </div>
      <button @click="addQuestion('create')">Ajouter une question</button>
      <button @click="createExercise">Créer l'exercice</button>
    </div>

    <!-- Liste des exercices -->
    <ul v-if="!showCreateForm && !editingExercise">
      <li v-for="exercise in exercises" :key="exercise.id" class="exercise-item">
        <h4>{{ exercise.title }}</h4>
        <p>{{ exercise.description }}</p>
        <p>
          <strong>{{ exercise.is_public ? "Public" : "Privé" }}</strong>
        </p>
        <button @click="deleteExercise(exercise.id)">Supprimer</button>
        <button @click="startEditingExercise(exercise)">Modifier</button>
      </li>
    </ul>

    <!-- Formulaire d'édition d'exercice -->
    <div v-if="editingExercise && !showCreateForm" class="form-section">
      <h3>Modifier l'exercice</h3>
      <input v-model="editingExerciseForm.title" placeholder="Titre de l'exercice" />
      <textarea v-model="editingExerciseForm.description" placeholder="Description de l'exercice"></textarea>
      <label>
        Public
        <input type="checkbox" v-model="editingExerciseForm.is_public" />
      </label>

      <h4>Questions</h4>
      <div
        v-for="(question, qIndex) in editingExerciseForm.questions"
        :key="qIndex"
        class="question-item"
      >
        <select v-model="question.type">
          <option value="text">Texte</option>
          <option value="multiple_choice">Choix multiple</option>
        </select>
        <textarea v-model="question.text" placeholder="Texte de la question"></textarea>

        <!-- Boutons pour changer l'ordre de la question -->
        <div class="question-order-buttons">
          <button @click="moveQuestionUp(qIndex, 'edit')" :disabled="qIndex === 0">↑</button>
          <button @click="moveQuestionDown(qIndex, 'edit')" :disabled="qIndex === editingExerciseForm.questions.length - 1">↓</button>
        </div>

        <!-- Gestion des options pour les questions à choix multiple -->
        <div v-if="question.type === 'multiple_choice'">
          <h5>Options</h5>
          <div
            v-for="(option, optIndex) in question.options"
            :key="optIndex"
            class="option-item"
          >
            <input v-model="question.options[optIndex]" placeholder="Option" />
            <button @click="removeOption(qIndex, optIndex, 'edit')">Supprimer l'option</button>
          </div>
          <button @click="addOption(qIndex, 'edit')">Ajouter une option</button>
        </div>

        <h5>Réponses correctes</h5>
        <textarea v-model="question.correct_answers" placeholder="Réponses correctes (séparées par des virgules)"></textarea>
        <button @click="removeQuestion(qIndex, 'edit')">Supprimer la question</button>
      </div>
      <button @click="addQuestion('edit')">Ajouter une question</button>
      <button @click="updateExercise">Mettre à jour l'exercice</button>
      <button @click="cancelEditing">Annuler</button>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import { useUserStore } from "@/stores/userStore";

export default {
  name: "ExerciseManager",
  data() {
    return {
      exercises: [],
      newExerciseForm: {
        title: "",
        description: "",
        is_public: false,
        questions: [],
      },
      editingExerciseForm: {
        id: null,
        title: "",
        description: "",
        is_public: false,
        questions: [],
      },
      showCreateForm: false,
      editingExercise: false,
    };
  },
  computed: {
    professorId() {
      const userStore = useUserStore();
      return userStore.user?.id || null;
    },
  },
  methods: {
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

    async createExercise() {
      try {
        await axios.post(
          `${process.env.VUE_APP_API_URL}/professor/exercises`,
          this.newExerciseForm,
          { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
        );
        this.resetForm("create");
        this.fetchExercises();
      } catch (error) {
        console.error("Erreur lors de la création de l'exercice :", error.response?.data || error);
      }
    },

    async updateExercise() {
      try {
        await axios.put(
          `${process.env.VUE_APP_API_URL}/professor/exercises/${this.editingExerciseForm.id}`,
          this.editingExerciseForm,
          { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
        );
        this.resetForm("edit");
        this.fetchExercises();
      } catch (error) {
        console.error("Erreur lors de la mise à jour de l'exercice :", error.response?.data || error);
      }
    },

    async deleteExercise(exerciseId) {
      const resp = confirm("Êtes-vous sûr de vouloir supprimer cet exercice ?");
      if (!resp) return;
      try {
        await axios.delete(`${process.env.VUE_APP_API_URL}/professor/exercises/${exerciseId}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        this.fetchExercises();
      } catch (error) {
        console.error("Erreur lors de la suppression de l'exercice :", error.response?.data || error);
      }
    },

    toggleCreateForm() {
      this.showCreateForm = !this.showCreateForm;
    },

    startEditingExercise(exercise) {
      this.editingExercise = true;
      this.editingExerciseForm = {
        id: exercise.id,
        title: exercise.title,
        description: exercise.description,
        is_public: exercise.is_public,
        questions: exercise.ExerciseQuestions
          ? exercise.ExerciseQuestions.map((q) => ({
              type: q.question_type,
              text: q.question_text,
              options: q.options ? JSON.parse(q.options) : [],
              correct_answers: q.correct_answers ? JSON.parse(q.correct_answers) : "",
              order: q.question_order,
            }))
          : [],
      };
    },

    cancelEditing() {
      this.resetForm("edit");
    },

    addQuestion(mode = "create") {
      const targetForm = mode === "create" ? this.newExerciseForm : this.editingExerciseForm;
      targetForm.questions.push({
        type: "text",
        text: "",
        correct_answers: "",
        options: [],
        order: targetForm.questions.length + 1,
      });
    },

    removeQuestion(index, mode = "create") {
      const targetForm = mode === "create" ? this.newExerciseForm : this.editingExerciseForm;
      targetForm.questions.splice(index, 1);
      this.updateQuestionsOrder(targetForm.questions);
    },

    addOption(questionIndex, mode = "create") {
      const targetForm = mode === "create" ? this.newExerciseForm : this.editingExerciseForm;
      targetForm.questions[questionIndex].options.push("");
    },

    removeOption(questionIndex, optionIndex, mode = "create") {
      const targetForm = mode === "create" ? this.newExerciseForm : this.editingExerciseForm;
      targetForm.questions[questionIndex].options.splice(optionIndex, 1);
    },

    moveQuestionUp(index, mode = "create") {
      const targetForm = mode === "create" ? this.newExerciseForm : this.editingExerciseForm;
      if (index > 0) {
        [targetForm.questions[index - 1], targetForm.questions[index]] = [
          targetForm.questions[index],
          targetForm.questions[index - 1]
        ];
        this.updateQuestionsOrder(targetForm.questions);
      }
    },
    moveQuestionDown(index, mode = "create") {
      const targetForm = mode === "create" ? this.newExerciseForm : this.editingExerciseForm;
      if (index < targetForm.questions.length - 1) {
        [targetForm.questions[index], targetForm.questions[index + 1]] = [
          targetForm.questions[index + 1],
          targetForm.questions[index]
        ];
        this.updateQuestionsOrder(targetForm.questions);
      }
    },
    updateQuestionsOrder(questions) {
      questions.forEach((question, i) => {
        question.order = i + 1;
      });
    },

    resetForm(type) {
      if (type === "create") {
        this.newExerciseForm = {
          title: "",
          description: "",
          is_public: false,
          questions: [],
        };
        this.showCreateForm = false;
      } else if (type === "edit") {
        this.editingExerciseForm = {
          id: null,
          title: "",
          description: "",
          is_public: false,
          questions: [],
        };
        this.editingExercise = false;
      }
    },
  },
  mounted() {
    this.fetchExercises();
  },
};
</script>

<style scoped>
.exercise-manager-container {
  padding: 20px;
  background-color: #747474;
  border-radius: 10px;
}

.btn-toggle-form {
  padding: 10px 15px;
  background-color: #007bff;
  border: none;
  color: white;
  border-radius: 5px;
  cursor: pointer;
  margin-bottom: 15px;
}

.form-section {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 5px;
  margin-bottom: 20px;
  background-color: #5f5f5f;
}

.form-section input,
.form-section textarea,
.form-section select {
  width: 100%;
  margin-bottom: 15px;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  box-sizing: border-box;
}

.question-item,
.option-item {
  margin-bottom: 10px;
}

.question-order-buttons {
  display: flex;
  gap: 5px;
  margin-bottom: 10px;
}

.option-item {
  display: flex;
  align-items: center;
}

.option-item input {
  flex: 1;
  margin-right: 5px;
}

.exercise-item {
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 5px;
  margin-bottom: 10px;
  background-color: #000000;
}

.exercise-item h4 {
  margin: 0 0 10px;
}
</style>
