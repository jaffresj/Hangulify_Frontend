<template>
    <div class="maintenance">
      <h1>🚧 Site en maintenance</h1>
      <p>Le site est momentanément indisponible. Merci de revenir plus tard.</p>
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
    margin-top: 100px;
    max-height: calc(100vh - 131px);
  }
  </style>
  