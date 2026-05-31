<template>
  <div class="quiz" style="max-width: 400px;">
    <h1>Rezultati:</h1>
    <p><RouterLink to="/quiz">Početna</RouterLink></p>
    <br />
    <div v-if="store.results.length === 0">
      <p>Nema rezultata.</p>
    </div>
    <div v-for="result in store.results" :key="result.id">
      <p>
        <strong>{{ result.id }}</strong>: {{ result.score }} / {{ result.total }} =
        <strong>{{ result.percentage }}%</strong>
      </p>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { useQuizStore } from '../stores/quizStore.js'

const store = useQuizStore()
</script>
