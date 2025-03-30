<template>
  <div class="restricted-access">
    <div class="rest-access-block">
      <h1>Accès restreint</h1>
      <p>Vous n'avez pas les permissions nécessaires pour accéder à cette page.</p>
      <button @click="goToLogin" class="btn">Aller à la connexion</button>
    </div>
  </div>
</template>

<script>
export default {
  name: "RestrictedAccess",
  methods: {
    goToLogin() {
      this.$router.push({ name: "Login", query: { redirect: this.$route.query.redirect } });
    },
  },
};
</script>

<style scoped>
.restricted-access {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  text-align: center;
}

.rest-access-block {
  max-width: 600px;
  padding: 30px;
  background-color: var(--background-color);
  color: var(--text-color);
  border-radius: 8px;
  box-shadow: 0 0 10px 5px var(--box-shadow);
}

h1 {
  font-size: 24px;
  margin-bottom: 10px;
}

p {
  font-size: 16px;
  margin-bottom: 20px;
  line-height: 1.6;
}

.btn {
  text-decoration: none;
}
</style>