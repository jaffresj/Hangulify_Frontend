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
    background-color: var(--background-color);
    padding: 1em;
    text-align: center;
  }
  .footer nav {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
  }
  .footer nav a {
    margin: 0 10px;
    text-decoration: none;
    color: var(--text-color);
  }
  </style>
  