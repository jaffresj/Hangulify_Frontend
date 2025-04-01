<template>
  <section class="legal-notice">
    <h1>{{ $t('legalNotice.title') }}</h1>

    <h2>{{ $t('legalNotice.publisherTitle') }}</h2>
    <p v-html="$t('legalNotice.publisherText')"></p>

    <h2>{{ $t('legalNotice.hostingTitle') }}</h2>
    <p v-html="$t('legalNotice.hostingText')"></p>

    <h2>{{ $t('legalNotice.privacyTitle') }}</h2>
    <p>{{ $t('legalNotice.privacyText') }}</p>
  </section>
</template>


<script>
export default {
  name: "MentionsLegales"
};
</script>

<style scoped>
.legal-notice {
  max-width: 800px;
  margin: 2em auto;
  font-family: Arial, sans-serif;
  padding: 30px;
}
</style>
