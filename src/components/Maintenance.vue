<template>
  <div class="maintenance">
    <h1>{{ $t('maintenance.title') }}</h1>
    <p>{{ $t('maintenance.message') }}</p>
  </div>
</template>

  <script>
export default {
  name: 'MaintenancePage',
};
</script>
  
  <style scoped>
  .maintenance {
    text-align: center;
    padding: 30px;
    padding-top: 90px;
    min-height: calc(100vh - 170px);
  }
  </style>
  