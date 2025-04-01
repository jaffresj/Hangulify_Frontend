<template>
  <footer class="footer">
    <nav>
      <router-link to="/legal-notice">{{ $t('footer.legalNotice') }}</router-link>
      <router-link to="/terms-of-use">{{ $t('footer.termsOfUse') }}</router-link>
      <router-link to="/privacy-policy">{{ $t('footer.privacyPolicy') }}</router-link>
      <router-link to="/accessibility">{{ $t('footer.accessibility') }}</router-link>
      <router-link to="/cookies">{{ $t('footer.cookies') }}</router-link>
    </nav>
  </footer>
</template>
  
  <script>
  export default {
    name: "FooterPage"
  };
  </script>
  
  <style scoped>
  .footer {
    background-color: var(--background-color);
    padding: 1em;
    text-align: center;
  }
  .footer nav {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
  }
  .footer nav a {
    margin: 0 10px;
    text-decoration: none;
    color: var(--text-color);
  }
  </style>
  