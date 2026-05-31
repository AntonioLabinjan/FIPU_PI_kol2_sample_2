<template>
  <h1>Add Quiz</h1>
  <p><RouterLink to="/admin">Admin</RouterLink></p>
  <br />

  <div>
    <label><strong>Id:</strong>
      <input type="text" v-model="quizId" placeholder="QuizId" />
    </label>
    &nbsp;
    <label><strong>Naslov:</strong>
      <input type="text" v-model="quizTitle" placeholder="New Quiz" />
    </label>
  </div>

  <br />

  <div v-for="(q, index) in questions" :key="index" style="margin-bottom: 12px;">
    <div>
      <strong>Pitanje {{ index + 1 }}:</strong>
      <input type="text" v-model="q.question" placeholder="Pitanje?" />
      <button class="button button-obrisi" @click="removeQuestion(index)">Izbriši pitanje</button>
    </div>
    <div style="margin-top: 4px;">
      Točan odgovor: <input type="text" v-model="q.answer" placeholder="Odgovor" />
    </div>
    <hr style="margin-top: 12px;" />
  </div>

  <button class="button button-add" @click="addQuestion">Dodaj pitanje</button>
  <hr />
  <button class="button" @click="saveQuiz">Spremi kviz</button>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useQuizStore } from '../stores/quizStore.js'

const store = useQuizStore()
const router = useRouter()

const quizId = ref('')
const quizTitle = ref('')
const questions = ref([{ question: '', answer: '' }])

function addQuestion() {
  questions.value.push({ question: '', answer: '' })
}

function removeQuestion(index) {
  questions.value.splice(index, 1)
}

function saveQuiz() {
  if (!quizId.value || !quizTitle.value) return alert('Unesite id i naslov!')
  store.addQuiz({
    id: quizId.value,
    title: quizTitle.value,
    questions: questions.value.map(q => ({ question: q.question, answer: q.answer }))
  })
  router.push('/admin')
}
</script>
