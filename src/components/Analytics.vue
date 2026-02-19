<template>
  <div class="space-y-8">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="border border-gray-300 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-900 rounded-xs">
        <div class="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
          Середня оцінка класу
        </div>
        <div class="text-3xl font-bold text-gray-900 dark:text-white">
          {{ journalStore.getClassAverage || '—' }}
        </div>
      </div>

      <div class="border border-gray-300 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-900 rounded-xs">
        <div class="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
          Всього оцінок
        </div>
        <div class="text-3xl font-bold text-gray-900 dark:text-white">
          {{ journalStore.getTotalGradesCount }}
        </div>
      </div>

      <div class="border border-gray-300 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-900 rounded-xs">
        <div class="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
          Відсутності (Н)
        </div>
        <div class="text-3xl font-bold text-grade-absent">
          {{ journalStore.getAbsenceCount }}
        </div>
      </div>

      <div class="border border-gray-300 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-900 rounded-xs">
        <div class="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
          Виправдані (П)
        </div>
        <div class="text-3xl font-bold text-grade-excused">
          {{ journalStore.getExcusedCount }}
        </div>
      </div>
    </div>

    <div class="border border-gray-300 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-900 rounded-xs">
      <div class="text-sm font-medium text-gray-600 dark:text-gray-400 mb-4">
        Найкращий учень
      </div>
      <div v-if="journalStore.getTopStudent" class="space-y-2">
        <div class="text-lg font-semibold text-gray-900 dark:text-white">
          {{ journalStore.getTopStudent.fullName }}
        </div>
        <div class="text-2xl font-bold text-grade-excellent">
          {{ journalStore.getStudentAverage(journalStore.getTopStudent.id) }}
        </div>
      </div>
      <div v-else class="text-gray-600 dark:text-gray-400">
        Немає даних
      </div>
    </div>

    <div class="border border-gray-300 dark:border-gray-700 overflow-hidden rounded-xs">
      <div class="bg-gray-100 dark:bg-gray-800 px-4 py-3 border-b border-gray-300 dark:border-gray-700">
        <h3 class="font-semibold text-gray-900 dark:text-white">Статистика по категоріям</h3>
      </div>
      <div class="divide-y divide-gray-300 dark:divide-gray-700">
        <div
          v-for="category in journalStore.categories"
          :key="category.id"
          class="px-4 py-3 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition flex items-center justify-between"
        >
          <div class="flex items-center gap-3">
            <div :class="[category.color, 'w-6 h-6 rounded']"></div>
            <span class="text-gray-900 dark:text-white font-medium">{{ category.name }}</span>
          </div>
          <div class="flex gap-6">
            <div class="text-center">
              <div class="text-sm text-gray-600 dark:text-gray-400">Оцінок</div>
              <div class="text-lg font-semibold text-gray-900 dark:text-white">
                {{ getCategoryGradesCount(category.id) }}
              </div>
            </div>
            <div class="text-center">
              <div class="text-sm text-gray-600 dark:text-gray-400">Середня</div>
              <div class="text-lg font-semibold text-gray-900 dark:text-white">
                {{ getCategoryAverage(category.id) || '—' }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="border border-gray-300 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-900 rounded-xs">
        <div class="text-sm font-medium text-gray-600 dark:text-gray-400 mb-4">
          Статистика по учнях
        </div>
        <div class="space-y-2 text-sm">
          <div class="flex justify-between">
            <span class="text-gray-600 dark:text-gray-400">Всього учнів:</span>
            <span class="font-semibold text-gray-900 dark:text-white">{{ journalStore.students.length }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600 dark:text-gray-400">Учнів з оцінками:</span>
            <span class="font-semibold text-gray-900 dark:text-white">{{ studentsWithGrades }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600 dark:text-gray-400">Учнів без оцінок:</span>
            <span class="font-semibold text-gray-900 dark:text-white">{{ journalStore.students.length - studentsWithGrades }}</span>
          </div>
        </div>
      </div>

      <div class="border border-gray-300 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-900 rounded-xs">
        <div class="text-sm font-medium text-gray-600 dark:text-gray-400 mb-4">
          Розподіл оцінок
        </div>
        <div class="space-y-2 text-sm">
          <div class="flex justify-between">
            <span class="text-gray-600 dark:text-gray-400">Виліцених (10-12):</span>
            <span class="font-semibold text-grade-excellent">{{ excellentCount }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600 dark:text-gray-400">Добрих (7-9):</span>
            <span class="font-semibold text-grade-good">{{ goodCount }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600 dark:text-gray-400">Задовільних (4-6):</span>
            <span class="font-semibold text-grade-satisfactory">{{ satisfactoryCount }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600 dark:text-gray-400">Погіршених (1-3):</span>
            <span class="font-semibold text-grade-poor">{{ poorCount }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="border border-gray-300 dark:border-gray-700 overflow-hidden rounded-xs">
      <div class="bg-gray-100 dark:bg-gray-800 px-4 py-3 border-b border-gray-300 dark:border-gray-700">
        <h3 class="font-semibold text-gray-900 dark:text-white">Рейтинг учнів</h3>
      </div>
      <table class="w-full">
        <thead>
          <tr class="bg-gray-100 dark:bg-gray-800 border-b border-gray-300 dark:border-gray-700">
            <th class="px-4 py-3 text-left font-semibold text-gray-900 dark:text-white">ПІБ учня</th>
            <th class="px-4 py-3 text-center font-semibold text-gray-900 dark:text-white">Середня оцінка</th>
            <th class="px-4 py-3 text-center font-semibold text-gray-900 dark:text-white">Оцінок</th>
            <th class="px-4 py-3 text-center font-semibold text-gray-900 dark:text-white">Відсутність</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(student, idx) in sortedStudentsByAverage"
            :key="student.id"
            :class="[
              idx % 2 === 0 ? 'bg-white dark:bg-gray-900' : 'bg-gray-50 dark:bg-gray-800',
              'border-b border-gray-300 dark:border-gray-700 hover:bg-blue-50 dark:hover:bg-blue-950 transition'
            ]"
          >
            <td class="px-4 py-3 text-gray-900 dark:text-white">{{ student.fullName }}</td>
            <td class="px-4 py-3 text-center font-semibold text-gray-900 dark:text-white">
              {{ journalStore.getStudentAverage(student.id) }}
            </td>
            <td class="px-4 py-3 text-center text-gray-600 dark:text-gray-400">
              {{ studentGradeCount(student.id) }}
            </td>
            <td class="px-4 py-3 text-center text-gray-600 dark:text-gray-400">
              {{ studentAbsenceCount(student.id) }}
            </td>
          </tr>
          <tr v-if="sortedStudentsByAverage.length === 0" class="bg-white dark:bg-gray-900">
            <td colspan="4" class="px-4 py-3 text-center text-gray-600 dark:text-gray-400">
              Немає даних
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useJournalStore } from '@/stores/journal'

const journalStore = useJournalStore()

const sortedStudentsByAverage = computed(() => {
  return [...journalStore.students].sort((a, b) => {
    const avgA = parseFloat(journalStore.getStudentAverage(a.id) || 0)
    const avgB = parseFloat(journalStore.getStudentAverage(b.id) || 0)
    return avgB - avgA
  })
})

const studentGradeCount = (studentId) => {
  return journalStore.getGradesByStudent(studentId).length
}

const studentAbsenceCount = (studentId) => {
  return Object.entries(journalStore.grades)
    .filter(([key, value]) => key.startsWith(studentId + '-') && value === 'Н')
    .length
}

const getCategoryGradesCount = (categoryId) => {
  return Object.entries(journalStore.grades)
    .filter(([key, value]) => key.endsWith(`-${categoryId}`) && typeof value === 'number')
    .length
}

const getCategoryAverage = (categoryId) => {
  const grades = Object.entries(journalStore.grades)
    .filter(([key, value]) => key.endsWith(`-${categoryId}`) && typeof value === 'number')
    .map(([, value]) => value)

  if (grades.length === 0) return null
  const sum = grades.reduce((a, b) => a + b, 0)
  return (sum / grades.length).toFixed(2)
}

const studentsWithGrades = computed(() => {
  return journalStore.students.filter(student => 
    journalStore.getGradesByStudent(student.id).length > 0 ||
    Object.entries(journalStore.grades).some(([key]) => key.startsWith(student.id + '-') && key.includes('-Н')) ||
    Object.entries(journalStore.grades).some(([key]) => key.startsWith(student.id + '-') && key.includes('-П'))
  ).length
})

const excellentCount = computed(() => {
  return Object.values(journalStore.grades).filter(v => typeof v === 'number' && v >= 10).length
})

const goodCount = computed(() => {
  return Object.values(journalStore.grades).filter(v => typeof v === 'number' && v >= 7 && v < 10).length
})

const satisfactoryCount = computed(() => {
  return Object.values(journalStore.grades).filter(v => typeof v === 'number' && v >= 4 && v < 7).length
})

const poorCount = computed(() => {
  return Object.values(journalStore.grades).filter(v => typeof v === 'number' && v < 4).length
})
</script>

<style scoped>
</style>
