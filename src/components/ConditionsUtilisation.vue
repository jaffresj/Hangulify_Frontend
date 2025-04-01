<template>
  <section class="conditions-utilisation">
    <h1>{{ $t('terms.title') }}</h1>

    <h2>{{ $t('terms.introductionTitle') }}</h2>
    <p>
      {{ $t('terms.introductionText') }}
    </p>

    <h2>{{ $t('terms.serviceDescriptionTitle') }}</h2>
    <p>
      {{ $t('terms.serviceDescriptionText') }}
    </p>

    <h2>{{ $t('terms.codeOfConductTitle') }}</h2>
    <ul>
      <li>{{ $t('terms.codeOfConductItem1') }}</li>
      <li>{{ $t('terms.codeOfConductItem2') }}</li>
      <li>{{ $t('terms.codeOfConductItem3') }}</li>
    </ul>

    <h2>{{ $t('terms.userAccountsTitle') }}</h2>
    <p>
      {{ $t('terms.userAccountsText') }}
    </p>

    <h2>{{ $t('terms.accountSuspensionTitle') }}</h2>
    <p>
      {{ $t('terms.accountSuspensionText') }}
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
  padding: 30px 30px 0 30px;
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
