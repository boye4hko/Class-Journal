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
  return Object.entries(journalStore.grades)
    .filter(([key, value]) => key.startsWith(studentId + '-') && typeof value === 'number')
    .length
}

const studentAbsenceCount = (studentId) => {
  return Object.entries(journalStore.grades)
    .filter(([key, value]) => key.startsWith(studentId + '-') && value === 'Н')
    .length
}
</script>

<style scoped>
</style>
