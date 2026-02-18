<template>
  <div class="space-y-6">
    <div class="border border-gray-300 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-900 rounded-xs">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Додати учня</h2>
      <div class="flex gap-2">
        <input
          v-model="newStudentName"
          type="text"
          placeholder="Введіть ПІБ учня"
          @keydown.enter="addStudent"
          class="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-xs focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          @click="addStudent"
          class="bg-grade-good text-white px-4 py-2 rounded-xs font-medium hover:opacity-90 transition"
        >
          Додати
        </button>
      </div>
    </div>

    <div class="border border-gray-300 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-900 rounded-xs">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Додати дату</h2>
      <div class="flex gap-2">
        <input
          v-model="newDate"
          type="date"
          class="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-xs focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          @click="addDate"
          class="bg-grade-good text-white px-4 py-2 rounded-xs font-medium hover:opacity-90 transition"
        >
          Додати
        </button>
      </div>
    </div>

    <div class="border border-gray-300 dark:border-gray-700 overflow-hidden rounded-xs">
      <div class="bg-gray-100 dark:bg-gray-800 px-4 py-3 border-b border-gray-300 dark:border-gray-700">
        <h3 class="font-semibold text-gray-900 dark:text-white">Учні ({{ journalStore.students.length }})</h3>
      </div>
      <div class="divide-y divide-gray-300 dark:divide-gray-700">
        <div
          v-for="student in journalStore.students"
          :key="student.id"
          class="px-4 py-3 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition flex items-center justify-between"
        >
          <span class="text-gray-900 dark:text-white">{{ student.fullName }}</span>
          <button
            @click="removeStudent(student.id)"
            class="text-grade-poor hover:bg-grade-poor/10 px-2 py-1 rounded-xs transition font-medium"
          >
            Видалити
          </button>
        </div>
        <div v-if="journalStore.students.length === 0" class="px-4 py-3 text-gray-600 dark:text-gray-400">
          Немає учнів
        </div>
      </div>
    </div>

    <div class="border border-gray-300 dark:border-gray-700 overflow-hidden rounded-xs">
      <div class="bg-gray-100 dark:bg-gray-800 px-4 py-3 border-b border-gray-300 dark:border-gray-700">
        <h3 class="font-semibold text-gray-900 dark:text-white">Дати ({{ journalStore.dates.length }})</h3>
      </div>
      <div class="divide-y divide-gray-300 dark:divide-gray-700">
        <div
          v-for="date in journalStore.dates"
          :key="date.id"
          class="px-4 py-3 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition flex items-center justify-between"
        >
          <span class="text-gray-900 dark:text-white">{{ formatDate(date.date) }}</span>
          <button
            @click="removeDate(date.id)"
            class="text-grade-poor hover:bg-grade-poor/10 px-2 py-1 rounded-xs transition font-medium"
          >
            Видалити
          </button>
        </div>
        <div v-if="journalStore.dates.length === 0" class="px-4 py-3 text-gray-600 dark:text-gray-400">
          Немає дат
        </div>
      </div>
    </div>

    <div class="border border-grade-poor border-dashed p-6 bg-grade-poor/5 dark:bg-grade-poor/10 rounded-xs">
      <h2 class="text-lg font-semibold text-grade-poor mb-4">Небезпечне</h2>
      <button
        @click="clearAllData"
        class="bg-grade-poor text-white px-4 py-2 rounded-xs font-medium hover:opacity-90 transition"
      >
        Очистити всі дані
      </button>
      <p class="text-sm text-grade-poor mt-3">
        Видалить всі учнів, дати та оцінки. Це неможливо буде повернути.
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useJournalStore } from '@/stores/journal'

const journalStore = useJournalStore()
const newStudentName = ref('')
const newDate = ref('')

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('uk-UA', { year: 'numeric', month: 'long', day: 'numeric' })
}

const addStudent = () => {
  const name = newStudentName.value.trim()
  if (name) {
    journalStore.addStudent(name)
    newStudentName.value = ''
  }
}

const removeStudent = (studentId) => {
  if (confirm('Ви впевнені? Всі оцінки цього учня будуть видалені.')) {
    journalStore.removeStudent(studentId)
  }
}

const addDate = () => {
  if (newDate.value) {
    journalStore.addDate(newDate.value)
    newDate.value = ''
  }
}

const removeDate = (dateId) => {
  if (confirm('Ви впевнені? Всі оцінки за цю дату будуть видалені.')) {
    journalStore.removeDate(dateId)
  }
}

const clearAllData = () => {
  if (confirm('УВАГА! Це видалить всі дані. Це неможливо буде повернути. Ви впевнені?')) {
    journalStore.clearAllData()
    alert('Всі дані очищені!')
  }
}
</script>

<style scoped>
</style>
