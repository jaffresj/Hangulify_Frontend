<template>
    <div>
      <h2>Gestion des devoirs</h2>
      <button @click="showAssignHomeworkForm = !showAssignHomeworkForm">
        {{ showAssignHomeworkForm ? "Annuler" : "Assigner un nouveau devoir" }}
      </button>
  
      <div v-if="showAssignHomeworkForm" class="form-section">
        <h3>Assigner un devoir</h3>
        <input v-model="newHomework.title" placeholder="Titre du devoir" />
        <textarea v-model="newHomework.description" placeholder="Description"></textarea>
        <button @click="assignHomework">Assigner</button>
      </div>
  
      <ul>
        <li v-for="homework in homeworks" :key="homework.id">
          <h4>{{ homework.title }}</h4>
          <p>{{ homework.description }}</p>
        </li>
      </ul>
    </div>
  </template>
  
  <script>
  import axios from "axios";
  
  export default {
    data() {
      return {
        homeworks: [],
        newHomework: { title: "", description: "" },
        showAssignHomeworkForm: false,
      };
    },
    methods: {
      async fetchHomeworks() {
        const response = await axios.get(`${process.env.VUE_APP_API_URL}/professor/homeworks`);
        this.homeworks = response.data;
      },
      async assignHomework() {
        await axios.post(`${process.env.VUE_APP_API_URL}/professor/homeworks`, this.newHomework);
        this.newHomework = { title: "", description: "" };
        this.fetchHomeworks();
      },
    },
    mounted() {
      this.fetchHomeworks();
    },
  };
  </script>
  