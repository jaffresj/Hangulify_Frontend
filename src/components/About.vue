<template>
  <div class="about-page">
    <div class="block-formB">
      <h1 class="text-center">{{ $t('aboutPage.title') }}</h1>
      <p class="text-center">{{ $t('aboutPage.line1') }} <br /> {{ $t('aboutPage.line2') }} <br /> {{ $t('aboutPage.line3') }}</p>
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
  