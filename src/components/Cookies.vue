<template>
  <section class="cookies">
    <h1>Politique de Cookies</h1>

    <p>
      Notre site utilise des cookies uniquement pour assurer le bon fonctionnement des services.
    </p>

    <h2>Qu’est-ce qu’un cookie ?</h2>
    <p>
      Un cookie est un petit fichier stocké sur votre appareil lors de votre visite sur notre site. Il ne permet pas de vous identifier directement, mais il facilite votre navigation.
    </p>

    <h2>Cookies utilisés</h2>
    <ul>
      <li>Cookies fonctionnels : nécessaires au fonctionnement du site.</li>
      <li>Cookies de mesure d’audience : anonymes, pour comprendre l’usage du site.</li>
    </ul>

    <h2>Gestion des cookies</h2>
    <p>
      Vous pouvez désactiver les cookies via les paramètres de votre navigateur. Notez que cela peut affecter certaines fonctionnalités du site.
    </p>
  </section>
</template>

<script>
export default {
  name: "CookiesPage"
};
</script>

<style scoped>
.cookies {
  max-width: 800px;
  margin: 2em auto;
  font-family: Arial, sans-serif;
  color: var(--text-color);
  padding: 30px;
}
.cookies h1 {
  text-align: center;
  margin-bottom: 1em;
  font-size: 2em;
}
.cookies h2 {
  margin-top: 1.5em;
  margin-bottom: 0.5em;
  font-size: 1.5em;
}
.cookies p {
  line-height: 1.6;
}
.cookies ul {
  padding-left: 1.2em;
  line-height: 1.6;
}
</style>
