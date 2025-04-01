<template>
  <div>
    <section class="accessibility">
      <h1>{{ $t('accessibility.title') }}</h1>

      <p>{{ $t('accessibility.intro') }}</p>

      <h2>{{ $t('accessibility.principlesTitle') }}</h2>
      <ul>
        <li>{{ $t('accessibility.principle1') }}</li>
        <li>{{ $t('accessibility.principle2') }}</li>
        <li>{{ $t('accessibility.principle3') }}</li>
      </ul>

      <h2>{{ $t('accessibility.improvementsTitle') }}</h2>
      <p>
        {{ $t('accessibility.improvementsText') }}
        <a :href="'mailto:' + $t('accessibility.contactEmail')">
          {{ $t('accessibility.contactEmail') }}
        </a>.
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
.accessibility {
  max-width: 800px;
  margin: 2em auto;
  font-family: Arial, sans-serif;
  color: var(--text-color);
  padding: 30px;
}
.accessibility h1 {
  text-align: center;
  margin-bottom: 1em;
  font-size: 2em;
}
.accessibility h2 {
  margin-top: 1.5em;
  margin-bottom: 0.5em;
  font-size: 1.5em;
}
.accessibility p {
  line-height: 1.6;
}
.accessibility ul {
  padding-left: 1.2em;
  line-height: 1.6;
}
.accessibility a {
  color: #0066cc;
  text-decoration: underline;
}
</style>
