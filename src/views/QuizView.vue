<template>
  <div class="quiz" style="max-width: 400px;">
    <h1>Quiz</h1>
    <template v-if="quiz">
      <h3>{{ quiz.title }}</h3>
      <hr />
      <div v-for="(q, index) in quiz.questions" :key="index" style="margin-top: 12px;">
        <strong>{{ q.question }}</strong><br />
        <input
          type="text"
          v-model="store.userAnswers[index]"
          style="margin-top: 4px;"
        />
      </div>
      <br />
      <button class="button button-submit" @click="handleSubmit">Pošalji kviz</button>
    </template>
    <template v-else>
      <p>Kviz nije pronađen. <RouterLink to="/quiz">Povratak</RouterLink></p>
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { useQuizStore } from '../stores/quizStore.js'

const store = useQuizStore()
const route = useRoute()
const router = useRouter()

const quiz = computed(() => {
  // Use currentQuiz if id matches, otherwise find from list
  if (store.currentQuiz && store.currentQuiz.id === route.params.quizId) {
    return store.currentQuiz
  }
  const found = store.quizzes.find(q => q.id === route.params.quizId)
  if (found) store.currentQuiz = found
  return found || null
})

function handleSubmit() {
  store.submitQuiz()
  router.push('/quiz/results')
}
</script>
