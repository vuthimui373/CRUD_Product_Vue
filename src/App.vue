<template>
  <div id="app">
    <router-view />
  </div>
</template>
<script setup>

</script>

<style>
/* Global CSS to ensure full width */
* {
  box-sizing: border-box;
}

html, body {
  width: 100%;
  max-width: 100%;
  margin: 0;
  padding: 0;
}

#app {
  width: 100%;
  max-width: 100%;
  margin: 0;
  padding: 20px;
  font-family: Arial, sans-serif;
  box-sizing: border-box;
}

h1 {
  margin-bottom: 10px;
  color: #333;
  font-size: 28px;
  font-weight: 600;
}
</style>
