<template>
  <div>
    <section class="accessibilite">
      <h1>Accessibilité</h1>

      <p>
        Nous nous engageons à rendre notre plateforme accessible à tous les utilisateurs, quel que soit leur niveau de capacité ou leur équipement.
      </p>

      <h2>Principes suivis</h2>
      <ul>
        <li>Navigation claire avec un contraste suffisant pour tous les contenus.</li>
        <li>Compatibilité avec les lecteurs d’écran et la navigation clavier.</li>
        <li>Contenus structurés avec des balises sémantiques appropriées.</li>
      </ul>

      <h2>Améliorations continues</h2>
      <p>
        Nous travaillons en continu pour améliorer l’accessibilité. Si vous rencontrez un problème ou souhaitez nous faire une suggestion, vous pouvez nous écrire à
        <a href="mailto:support@hangulify.fr">support@hangulify.fr</a>.
      </p>
    </section>
  </div>
</template>

<script>
export default {
  name: "AccessibilitePage"
};
</script>

<style scoped>
.accessibilite {
  max-width: 800px;
  margin: 2em auto;
  font-family: Arial, sans-serif;
  color: var(--text-color);
  padding: 30px;
}
.accessibilite h1 {
  text-align: center;
  margin-bottom: 1em;
  font-size: 2em;
}
.accessibilite h2 {
  margin-top: 1.5em;
  margin-bottom: 0.5em;
  font-size: 1.5em;
}
.accessibilite p {
  line-height: 1.6;
}
.accessibilite ul {
  padding-left: 1.2em;
  line-height: 1.6;
}
.accessibilite a {
  color: #0066cc;
  text-decoration: underline;
}
</style>
