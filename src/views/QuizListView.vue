<template>
  <h1>Quiz List</h1>
  <p><RouterLink to="/quiz/results">Rezultati</RouterLink></p>

  <div class="quiz-grid">
    <div class="quiz" v-for="quiz in store.quizzes" :key="quiz.id">
      <h3>{{ quiz.title }}</h3>
      <hr />
      <p>Broj pitanja: <strong>{{ quiz.questions.length }}</strong></p>
      <button class="button button-start" @click="startQuiz(quiz)">Započni</button>
    </div>
  </div>
</template>

<script setup>
import { RouterLink, useRouter } from 'vue-router'
import { useQuizStore } from '../stores/quizStore.js'

const store = useQuizStore()
const router = useRouter()

function startQuiz(quiz) {
  store.currentQuiz = quiz
  store.userAnswers = {}
  router.push(`/quiz/${quiz.id}`)
}
</script>
