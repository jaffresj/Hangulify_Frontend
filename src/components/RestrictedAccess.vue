<template>
  <div class="restricted-access">
    <div class="rest-access-block">
      <h1>Accès Restreint</h1>
      <p>Vous devez être connecté pour accéder à cette page.</p>
      <button @click="goToLogin" class="btn">Aller à la connexion</button>
    </div>
  </div>
</template>

<script>
export default {
  name: "RestrictedAccessPage",
  methods: {
    goToLogin() {
      this.$router.push({ name: "Login", query: { redirect: this.$route.query.redirect } });
    },
  },
};
</script>
