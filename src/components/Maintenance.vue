<template>
    <div class="maintenance">
      <h1>🚧 Page en maintenance</h1>
      <p>La page est momentanément indisponible. Merci de revenir plus tard.</p>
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
  