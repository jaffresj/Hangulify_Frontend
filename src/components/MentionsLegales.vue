<template>
  <section class="legal-notice">
    <h1>{{ $t('legalNotice.title') }}</h1>

    <h2>{{ $t('legalNotice.publisherTitle') }}</h2>
    <p>
      {{ $t('legalNotice.publisherText') }}
      <a href="mailto:support@hangulify.fr">support@hangulify.fr</a>
    </p>

    <h2>{{ $t('legalNotice.hostingTitle') }}</h2> 
    <p>
      {{ $t('legalNotice.hostingText') }}
      <a href="https://www.ovh.com" target="_blank">www.ovh.com</a>
    </p>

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
