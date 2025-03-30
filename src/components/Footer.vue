<template>
    <footer class="footer">
      <nav>
        <router-link to="/mentions-legales">Mentions légales</router-link>
        <router-link to="/conditions-utilisation">Conditions d'utilisation</router-link>
        <router-link to="/politique-confidentialite">Politique de confidentialité</router-link>
        <router-link to="/accessibilite">Accessibilite</router-link>
        <router-link to="/cookies">Cookies</router-link>
      </nav>
    </footer>
  </template>
  
  <script>
  export default {
    name: "FooterPage"
  };
  </script>
  
  <style scoped>
  .footer {
    background-color: #f8f8f8;
    padding: 1em;
    text-align: center;
  }
  .footer nav a {
    margin: 0 10px;
    text-decoration: none;
    color: #333;
  }
  </style>
  