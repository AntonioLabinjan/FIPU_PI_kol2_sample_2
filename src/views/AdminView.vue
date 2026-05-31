<template>
  <h1>Admin</h1>
  <p><RouterLink to="/admin/add">Add Quiz</RouterLink></p>

  <div class="quiz-grid">
    <div class="quiz" v-for="quiz in store.quizzes" :key="quiz.id">
      <h3>{{ quiz.title }}</h3>
      <hr />
      <p>Broj pitanja: <strong>{{ quiz.questions.length }}</strong></p>
      <button class="button button-uredi" @click="editQuiz(quiz.id)">Uredi</button>
      <button class="button button-obrisi" @click="store.deleteQuiz(quiz.id)">Obriši</button>
    </div>
  </div>
</template>

<script setup>
import { RouterLink, useRouter } from 'vue-router'
import { useQuizStore } from '../stores/quizStore.js'

const store = useQuizStore()
const router = useRouter()

function editQuiz(id) {
  router.push(`/admin/${id}/edit`)
}
</script>
