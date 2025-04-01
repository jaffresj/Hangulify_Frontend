<template>
  <section class="cookies">
    <h1>{{ $t('cookies.title') }}</h1>

    <p>
      {{ $t('cookies.intro') }}
    </p>

    <h2>{{ $t('cookies.whatIsCookieTitle') }}</h2>
    <p>
      {{ $t('cookies.whatIsCookieText') }}
    </p>

    <h2>{{ $t('cookies.cookiesUsedTitle') }}</h2>
    <ul>
      <li>{{ $t('cookies.functionalCookie') }}</li>
      <li>{{ $t('cookies.audienceCookie') }}</li>
    </ul>

    <h2>{{ $t('cookies.cookieManagementTitle') }}</h2>
    <p>
      {{ $t('cookies.cookieManagementText') }}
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
