<template>
  <section class="privacy-policy">
    <h1>{{ $t('privacyPolicy.title') }}</h1>

    <h2>{{ $t('privacyPolicy.dataCollectedTitle') }}</h2>
    <p>{{ $t('privacyPolicy.dataCollectedText') }}</p>

    <h2>{{ $t('privacyPolicy.dataUsageTitle') }}</h2>
    <p>{{ $t('privacyPolicy.dataUsageText') }}</p>

    <h2>{{ $t('privacyPolicy.retentionTitle') }}</h2>
    <p>{{ $t('privacyPolicy.retentionText') }}</p>

    <h2>{{ $t('privacyPolicy.securityTitle') }}</h2>
    <p>{{ $t('privacyPolicy.securityText') }}</p>

    <h2>{{ $t('privacyPolicy.rightsTitle') }}</h2>
    <p>
      {{ $t('privacyPolicy.rightsText') }}
      <a :href="'mailto:' + $t('privacyPolicy.contactEmail')">{{ $t('privacyPolicy.contactEmail') }}</a>.
    </p>
  </section>
</template>

  
  <script>
  export default {
    name: "PolitiqueConfidentialite"
  };
  </script>
  
  <style scoped>
  .privacy-policy {
    max-width: 800px;
    margin: 2em auto;
    font-family: Arial, sans-serif;
    padding: 30px;
  }
  </style>
  