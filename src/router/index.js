import { createRouter, createWebHistory } from 'vue-router'
import QuizListView from '../views/QuizListView.vue'
import QuizView from '../views/QuizView.vue'
import ResultsView from '../views/ResultsView.vue'
import AdminView from '../views/AdminView.vue'
import AddQuizView from '../views/AddQuizView.vue'
import EditQuizView from '../views/EditQuizView.vue'

const routes = [
  { path: '/', redirect: '/quiz' },
  { path: '/quiz', component: QuizListView },
  { path: '/quiz/results', component: ResultsView },
  { path: '/quiz/:quizId', component: QuizView },
  { path: '/admin', component: AdminView },
  { path: '/admin/add', component: AddQuizView },
  { path: '/admin/:quizId/edit', component: EditQuizView }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
