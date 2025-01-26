<template>
    <div>
      <h2>Gestion des étudiants</h2>
      <ul>
        <li v-for="student in students" :key="student.id">
          <h4>{{ student.username }}</h4>
          <p>{{ student.email }}</p>
        </li>
      </ul>
    </div>
  </template>
  
  <script>
  import axios from "axios";
  
  export default {
    data() {
      return {
        students: [],
      };
    },
    methods: {
      async fetchStudents() {
        const response = await axios.get(`${process.env.VUE_APP_API_URL}/professor/students`);
        this.students = response.data;
      },
    },
    mounted() {
      this.fetchStudents();
    },
  };
  </script>
  