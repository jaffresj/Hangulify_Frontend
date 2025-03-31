<template>
  <section class="conditions-utilisation">
    <h1>Conditions d’Utilisation</h1>

    <h2>1. Introduction</h2>
    <p>
      L’utilisation de notre plateforme implique l’acceptation pleine et entière des présentes conditions. Si vous ne les acceptez pas, merci de ne pas utiliser nos services.
    </p>

    <h2>2. Description du service</h2>
    <p>
      Notre plateforme permet aux étudiants et enseignants d’accéder à des cours, de déposer ou corriger des devoirs, et de communiquer de manière sécurisée.
    </p>

    <h2>3. Règles de bonne conduite</h2>
    <ul>
      <li>Utiliser la plateforme dans le respect des lois françaises.</li>
      <li>Ne pas perturber le fonctionnement du service (spam, intrusion, etc.).</li>
      <li>Respecter les autres utilisateurs (pas de propos offensants).</li>
    </ul>

    <h2>4. Comptes utilisateurs</h2>
    <p>
      Les comptes sont personnels. Vous êtes responsable de la sécurité de vos identifiants. En cas de suspicion d’usage frauduleux, contactez-nous rapidement.
    </p>

    <h2>5. Suspension de compte</h2>
    <p>
      En cas de non-respect des règles, nous nous réservons le droit de suspendre ou supprimer votre accès à la plateforme.
    </p>
  </section>
</template>


<script>
export default {
  name: "ConditionsUtilisation"
};
</script>

<style scoped>
.conditions-utilisation {
  max-width: 800px;
  margin: 2em auto;
  font-family: Arial, sans-serif;
  color: var(--text-color);
  padding: 30px;
}
.conditions-utilisation h1 {
  text-align: center;
  margin-bottom: 1em;
  font-size: 2em;
}
.conditions-utilisation .section {
  margin-bottom: 1.5em;
}
.conditions-utilisation h2 {
  margin-bottom: 0.5em;
  font-size: 1.5em;
}
.conditions-utilisation p {
  line-height: 1.6;
}
</style>
