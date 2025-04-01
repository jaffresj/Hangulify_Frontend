<template>
  <div class="about-page">
    <div class="block-formB">
      <h1 class="text-center">{{ $t('aboutPage.title') }}</h1>
      <p v-html="$t('aboutPage.content')"></p>
    </div>
  </div>
</template>

<script>
export default {
  name: "AboutPage"
};
</script>

<style scoped>
p {
  line-height: 1.6;
  margin-top: 20px;
}
.about-page {
  padding: 30px;
}
</style>
  