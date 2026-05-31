<template>
  <header>
    <RouterLink to="/quiz" active-class="active-link">User</RouterLink> |
    <RouterLink to="/admin" active-class="active-link">Admin</RouterLink>
  </header>
  <RouterView />
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
body {
  font-family: Arial, sans-serif;
  padding: 16px;
}
header {
  margin-bottom: 16px;
}
header a {
  text-decoration: none;
  color: #333;
}
header a:hover {
  text-decoration: underline;
}
.active-link {
  color: green !important;
  font-weight: bold;
}
.quiz {
  border: 1px solid black;
  border-radius: 4px;
  padding: 2px 16px;
}
.button {
  cursor: pointer;
  border: none;
  border-radius: 4px;
  padding: 2px 8px;
  margin: 2px 4px 8px 4px;
}
.button-uredi {
  background: #97c1ff;
}
.button-uredi:hover {
  background: #3174da;
  color: rgb(224, 225, 255);
}
.button-obrisi {
  background: #ff9797;
}
.button-obrisi:hover {
  background: #da3131;
  color: rgb(255, 224, 224);
}
.button-start {
  background: #97c1ff;
}
.button-start:hover {
  background: #3174da;
  color: rgb(224, 225, 255);
}
.button-submit {
  background: #97c1ff;
}
.button-submit:hover {
  background: #3174da;
  color: rgb(224, 225, 255);
}
.button-add {
  background: #97c1ff;
}
.button-add:hover {
  background: #3174da;
  color: rgb(224, 225, 255);
}
.quiz-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 12px;
}
</style>
