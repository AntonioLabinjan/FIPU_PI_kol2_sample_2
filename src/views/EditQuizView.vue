<template>
  <h1>Quiz Edit</h1>
  <p><RouterLink to="/admin">Admin</RouterLink></p>
  <br />

  <div v-if="!quiz">
    <p>Kviz nije pronađen.</p>
  </div>

  <div v-else>
    <div>
      <label><strong>Id:</strong>
        <input type="text" v-model="editId" />
      </label>
      &nbsp;
      <label><strong>Naslov:</strong>
        <input type="text" v-model="editTitle" />
      </label>
    </div>

    <br />

    <div v-for="(q, index) in editQuestions" :key="index" style="margin-bottom: 12px;">
      <div>
        <strong>Pitanje {{ index + 1 }}:</strong>
        <input type="text" v-model="q.question" />
        <button class="button button-obrisi" @click="removeQuestion(index)">Izbriši pitanje</button>
      </div>
      <div style="margin-top: 4px;">
        Točan odgovor: <input type="text" v-model="q.answer" />
      </div>
      <hr style="margin-top: 12px;" />
    </div>

    <button class="button button-add" @click="addQuestion">Dodaj pitanje</button>
    <hr />
    <button class="button" @click="updateQuiz">Ažuriraj kviz</button>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useQuizStore } from '../stores/quizStore.js'

const store = useQuizStore()
const route = useRoute()
const router = useRouter()

const quiz = computed(() => store.quizzes.find(q => q.id === route.params.quizId))

const editId = ref(quiz.value?.id ?? '')
const editTitle = ref(quiz.value?.title ?? '')
const editQuestions = ref(quiz.value?.questions.map(q => ({ ...q })) ?? [])

function addQuestion() {
  editQuestions.value.push({ question: '', answer: '' })
}

function removeQuestion(index) {
  editQuestions.value.splice(index, 1)
}

function updateQuiz() {
  store.updateQuiz(route.params.quizId, {
    id: editId.value,
    title: editTitle.value,
    questions: editQuestions.value.map(q => ({ question: q.question, answer: q.answer }))
  })
  router.push('/admin')
}
</script>
