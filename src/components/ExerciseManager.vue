<template>
  <div class="professor-exercises">
    <h2>Mes Exercices</h2>
    
    <div class="exercise-list">
      <div v-for="exercise in exercises" :key="exercise.id" class="exercise-item">
        <h3>{{ exercise.title }}</h3>
        <p>{{ exercise.description }}</p>
        <button @click="editExercise(exercise)">Modifier</button>
        <button @click="deleteExercise(exercise.id)">Supprimer</button>
      </div>
    </div>

    <button @click="showCreateForm = !showCreateForm">
      {{ showCreateForm ? "Annuler" : "Créer un nouvel exercice" }}
    </button>

    <div v-if="showCreateForm" class="create-exercise-form">
      <h3>Créer un exercice</h3>
      <input v-model="newExercise.title" placeholder="Titre de l'exercice" />
      <textarea v-model="newExercise.description" placeholder="Description"></textarea>
      <label>
        Public
        <input type="checkbox" v-model="newExercise.is_public" />
      </label>

      <h4>Questions</h4>
      <div v-for="(question, index) in newExercise.questions" :key="index" class="question-item">
        <select v-model="question.type">
          <option value="text">Texte</option>
          <option value="multiple_choice">Choix multiple</option>
        </select>

        <textarea v-model="question.text" placeholder="Texte de la question"></textarea>

        <div v-if="question.type === 'multiple_choice'">
          <h5>Options</h5>
          <div v-for="(option, optIndex) in question.options" :key="optIndex">
            <input v-model="question.options[optIndex]" placeholder="Option" />
          </div>
          <button @click="addOption(index)">Ajouter une option</button>
        </div>

        <h5>Réponses correctes</h5>
        <textarea v-model="question.correct_answers" placeholder="Réponses correctes"></textarea>

        <button @click="removeQuestion(index)">Supprimer</button>
      </div>

      <button @click="addQuestion">Ajouter une question</button>
      <button @click="createExercise">Créer</button>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import { useUserStore } from "@/stores/userStore";

export default {
  data() {
    return {
      exercises: [],
      showCreateForm: false,
      newExercise: {
        title: "",
        description: "",
        is_public: false,
        questions: [],
      },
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
          {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
          }
        );
        this.exercises = response.data.exercises;
      } catch (error) {
        console.error("Erreur lors de la récupération des exercices :", error.response?.data || error);
      }
    },

    async createExercise() {
      try {
        await axios.post(
          `${process.env.VUE_APP_API_URL}/exercises`,
          this.newExercise,
          { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
        );
        this.showCreateForm = false;
        this.fetchExercises();
      } catch (error) {
        console.error("Erreur lors de la création de l'exercice :", error.response?.data || error);
      }
    },

    async deleteExercise(exerciseId) {
      try {
        await axios.delete(`${process.env.VUE_APP_API_URL}/exercises/${exerciseId}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        this.fetchExercises();
      } catch (error) {
        console.error("Erreur lors de la suppression de l'exercice :", error.response?.data || error);
      }
    },

    editExercise(exercise) {
      this.$router.push({ name: "EditExercise", params: { id: exercise.id } });
    },

    addQuestion() {
      this.newExercise.questions.push({ type: "text", text: "", correct_answers: "", options: [] });
    },

    removeQuestion(index) {
      this.newExercise.questions.splice(index, 1);
    },

    addOption(questionIndex) {
      this.newExercise.questions[questionIndex].options.push("");
    },
  },
  mounted() {
    this.fetchExercises();
  },
};
</script>

<style scoped>
.professor-exercises {
  padding: 20px;
}
.exercise-list {
  margin-top: 20px;
}
.exercise-item {
  border-bottom: 1px solid #ccc;
  margin-bottom: 10px;
  padding-bottom: 10px;
}
button {
  margin-top: 10px;
}
.create-exercise-form {
  margin-top: 20px;
  padding: 15px;
  border: 1px solid #ccc;
  border-radius: 5px;
}
</style>
