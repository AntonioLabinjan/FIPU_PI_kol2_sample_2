import { defineStore } from 'pinia'
import { ref } from 'vue'
import { quizzesData } from '../quizzesData.js'

export const useQuizStore = defineStore('quizStore', () => {
  const quizzes = ref([...quizzesData])
  const currentQuiz = ref(null)
  const userAnswers = ref({})
  const results = ref([])

  function submitQuiz() {
    if (!currentQuiz.value) return

    const quiz = currentQuiz.value
    let score = 0
    const total = quiz.questions.length

    quiz.questions.forEach((q, index) => {
      const userAnswer = (userAnswers.value[index] || '').trim().toLowerCase()
      const correctAnswer = q.answer.trim().toLowerCase()
      if (userAnswer === correctAnswer) score++
    })

    // Remove previous result for this quiz if exists
    const existingIndex = results.value.findIndex(r => r.id === quiz.id)
    const result = {
      id: quiz.id,
      title: quiz.title,
      score,
      total,
      percentage: ((score / total) * 100).toFixed(2)
    }
    if (existingIndex >= 0) {
      results.value[existingIndex] = result
    } else {
      results.value.push(result)
    }

    userAnswers.value = {}
  }

  function addQuiz(quiz) {
    quizzes.value.push(quiz)
  }

  function updateQuiz(quizId, updatedQuiz) {
    const index = quizzes.value.findIndex(q => q.id === quizId)
    if (index >= 0) {
      quizzes.value[index] = updatedQuiz
    }
  }

  function deleteQuiz(quizId) {
    quizzes.value = quizzes.value.filter(q => q.id !== quizId)
  }

  return {
    quizzes,
    currentQuiz,
    userAnswers,
    results,
    submitQuiz,
    addQuiz,
    updateQuiz,
    deleteQuiz
  }
})
