<template>
  <div class="space-y-6">
    <div class="border border-gray-300 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-900 rounded-xs">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Додати учня</h2>
      <p class="text-sm text-gray-600 dark:text-gray-400 mb-3">
        Розділяйте імена комами для масового додавання
      </p>
      <div class="flex gap-2">
        <input
          v-model="newStudentName"
          type="text"
          placeholder="Введіть ПІБ учня (наприклад: Іван Петренко, Марія Іванова)"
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
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Додати дату</h2>
      <p class="text-sm text-gray-600 dark:text-gray-400 mb-3">
        Виберіть категорію та додайте дати. Розділяйте дати комами (YYYY-MM-DD)
      </p>
      <div class="space-y-3">
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Категорія</label>
          <select
            v-model="selectedDateCategory"
            class="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-xs focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option v-for="category in journalStore.categories" :key="category.id" :value="category.id">
              {{ category.name }}
            </option>
          </select>
        </div>
        <div class="flex gap-2">
          <input
            v-model="newDate"
            type="text"
            placeholder="Введіть дату (2024-01-15) або змішайте дати (2024-01-15, 2024-01-16)"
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
    </div>

    <div class="border border-gray-300 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-900 rounded-xs">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Додати категорію</h2>
      <div class="flex gap-2">
        <input
          v-model="newCategoryName"
          type="text"
          placeholder="Назва категорії (наприклад: Практика)"
          @keydown.enter="addCategory"
          class="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-xs focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          @click="addCategory"
          class="bg-grade-good text-white px-4 py-2 rounded-xs font-medium hover:opacity-90 transition"
        >
          Додати
        </button>
      </div>
    </div>

    <div class="border border-gray-300 dark:border-gray-700 overflow-hidden rounded-xs">
      <div class="bg-gray-100 dark:bg-gray-800 px-4 py-3 border-b border-gray-300 dark:border-gray-700">
        <h3 class="font-semibold text-gray-900 dark:text-white">Категорії оцінок ({{ journalStore.categories.length }})</h3>
      </div>
      <div class="divide-y divide-gray-300 dark:divide-gray-700">
        <div
          v-for="category in journalStore.categories"
          :key="category.id"
          class="px-4 py-3 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition flex items-center justify-between gap-4"
        >
          <div class="flex items-center gap-3 flex-1">
            <div :class="[category.color, 'w-6 h-6 rounded']"></div>
            <span class="text-gray-900 dark:text-white">{{ category.name }}</span>
          </div>
          <button
            v-if="category.id !== 'current'"
            @click="removeCategory(category.id)"
            class="text-grade-poor hover:bg-grade-poor/10 px-2 py-1 rounded-xs transition font-medium"
          >
            Видалити
          </button>
          <span v-else class="text-gray-500 text-sm">Основна</span>
        </div>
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
        <h3 class="font-semibold text-gray-900 dark:text-white">Дати за категоріями</h3>
      </div>
      <div class="divide-y divide-gray-300 dark:divide-gray-700">
        <div
          v-for="category in journalStore.categories"
          :key="category.id"
          class="px-4 py-3 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
        >
          <div class="flex items-center gap-3 mb-3">
            <div :class="[category.color, 'w-4 h-4 rounded']"></div>
            <span class="font-medium text-gray-900 dark:text-white">{{ category.name }} ({{ getDatesCount(category.id) }})</span>
          </div>
          <div class="ml-7 space-y-1 text-sm">
            <div
              v-for="date in journalStore.getDates(category.id)"
              :key="date.id"
              class="flex items-center justify-between py-1 px-2 bg-gray-50 dark:bg-gray-800 rounded"
            >
              <span class="text-gray-700 dark:text-gray-300">{{ formatDate(date.date) }}</span>
              <button
                @click="removeDate(date.id, category.id)"
                class="text-grade-poor hover:bg-grade-poor/10 px-1 text-xs rounded transition"
              >
                Видалити
              </button>
            </div>
            <div v-if="getDatesCount(category.id) === 0" class="text-gray-500 italic">
              Немає дат
            </div>
          </div>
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
const newCategoryName = ref('')
const selectedDateCategory = ref('current')

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('uk-UA', { year: 'numeric', month: 'long', day: 'numeric' })
}

const addStudent = () => {
  const value = newStudentName.value.trim()
  if (value) {
    // Check if it's bulk or single
    if (value.includes(',')) {
      journalStore.addStudentsBulk(value)
    } else {
      journalStore.addStudent(value)
    }
    newStudentName.value = ''
  }
}

const removeStudent = (studentId) => {
  if (confirm('Ви впевнені? Всі оцінки цього учня будуть видалені.')) {
    journalStore.removeStudent(studentId)
  }
}

const addDate = () => {
  const value = newDate.value.trim()
  if (value) {
    // Check if it's bulk or single
    if (value.includes(',')) {
      journalStore.addDatesBulk(value, selectedDateCategory.value)
    } else {
      journalStore.addDate(value, selectedDateCategory.value)
    }
    newDate.value = ''
  }
}

const removeDate = (dateId, categoryId) => {
  if (confirm('Ви впевнені? Всі оцінки за цю дату будуть видалені.')) {
    journalStore.removeDate(dateId, categoryId)
  }
}

const getDatesCount = (categoryId) => {
  return journalStore.getDates(categoryId).length
}

const addCategory = () => {
  const name = newCategoryName.value.trim()
  if (name) {
    journalStore.addCategory(name)
    newCategoryName.value = ''
  }
}

const removeCategory = (categoryId) => {
  if (confirm('Ви впевнені? Всі оцінки в цій категорії будуть видалені.')) {
    journalStore.removeCategory(categoryId)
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
