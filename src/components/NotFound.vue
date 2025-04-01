<template>
  <div id="404-page">
    <div class="center-all column">
      <h1>{{ $t('error404.title') }}</h1>
      <p>{{ $t('error404.message') }}</p>
      <router-link to="/">{{ $t('error404.backHome') }}</router-link>
    </div>
  </div>
</template>
  
  <script>
  export default {
    name: "NotFound",
  };
  </script>


<style scoped>
#404 .center-all {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  height: 100vh;
  text-align: center;
}

#404 h1 {
  font-size: 100px;
  margin: 0;
  color: var(--error-color);
}

#404 p {
  font-size: 18px;
  margin: 10px 0;
}

@media (max-width: 768px) {
  #404 h1 {
    font-size: 70px;
  }

  #404 p {
    font-size: 16px;
  }
}

@media (max-width: 480px) {
  #404 h1 {
    font-size: 50px;
  }
}

</style>