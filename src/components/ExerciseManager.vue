<template>
    <div>
      <h2>Gestion des exercices</h2>
      <button @click="showCreateExerciseForm = !showCreateExerciseForm">
        {{ showCreateExerciseForm ? "Annuler" : "Créer un nouvel exercice" }}
      </button>
  
      <div v-if="showCreateExerciseForm" class="form-section">
        <h3>Créer un exercice</h3>
        <input v-model="newExercise.title" placeholder="Titre de l'exercice" />
        <textarea v-model="newExercise.description" placeholder="Description"></textarea>
        <button @click="createExercise">Créer</button>
      </div>
  
      <ul>
        <li v-for="exercise in exercises" :key="exercise.id">
          <h4>{{ exercise.title }}</h4>
          <p>{{ exercise.description }}</p>
          <button @click="deleteExercise(exercise.id)">Supprimer</button>
          <button @click="startEditingExercise(exercise)">Modifier</button>
        </li>
      </ul>
  
      <div v-if="editingExercise" class="form-section">
        <h3>Modifier l'exercice</h3>
        <input v-model="editingExercise.title" placeholder="Titre de l'exercice" />
        <textarea v-model="editingExercise.description" placeholder="Description"></textarea>
        <button @click="updateExercise">Mettre à jour</button>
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
        exercises: [],
        newExercise: { title: "", description: "" },
        showCreateExerciseForm: false,
        editingExercise: null,
      };
    },
    computed: {
      userStore() {
        return useUserStore();
      },
    },
    methods: {
      async fetchExercises() {
        const response = await axios.get(`${process.env.VUE_APP_API_URL}/professor/exercises`,
            {
              headers: {
                Authorization: `Bearer ${this.userStore.token}`,
              },
            }
        );
        this.exercises = response.data;
      },
      async createExercise() {
        await axios.post(`${process.env.VUE_APP_API_URL}/professor/exercises`, 
            this.newExercise,
            {
              headers: {
                Authorization: `Bearer ${this.userStore.token}`,
              },
            }
        );
        this.newExercise = { title: "", description: "" };
        this.fetchExercises();
      },
      async deleteExercise(exerciseId) {
        await axios.delete(`${process.env.VUE_APP_API_URL}/professor/exercises/${exerciseId}`,
            {
              headers: {
                Authorization: `Bearer ${this.userStore.token}`,
              },
            }
        );
        this.fetchExercises();
      },
      startEditingExercise(exercise) {
        this.editingExercise = { ...exercise };
      },
      async updateExercise() {
        if (!this.editingExercise) return;
        await axios.put(`${process.env.VUE_APP_API_URL}/professor/exercises/${this.editingExercise.id}`, 
            this.editingExercise,
            {
              headers: {
                Authorization: `Bearer ${this.userStore.token}`,
              },
            }
        );
        this.editingExercise = null;
        this.fetchExercises();
      },
      cancelEditing() {
        this.editingExercise = null;
      },
    },
    mounted() {
      this.fetchExercises();
    },
  };
  </script>
  