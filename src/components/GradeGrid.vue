<template>
  <div class="overflow-x-auto">
    <div class="inline-block min-w-full">
      <table class="min-w-full border-collapse">
        <thead>
          <tr>
            <th class="grid-header-cell sticky left-0 z-20 w-12 min-w-12 bg-gray-100 dark:bg-gray-800">
              №
            </th>
            <th class="grid-header-cell sticky left-12 z-20 min-w-48 bg-gray-100 dark:bg-gray-800 text-left">
              ПІБ учня
            </th>
            <th
              v-for="date in journalStore.dates"
              :key="date.id"
              class="grid-header-cell w-16 min-w-16 hover:bg-gray-200 dark:hover:bg-gray-700 transition cursor-pointer"
              @click="highlightedDateId = highlightedDateId === date.id ? null : date.id"
              :class="{ 'bg-blue-100 dark:bg-blue-900': highlightedDateId === date.id }"
            >
              <div class="text-xs font-medium">{{ formatDate(date.date) }}</div>
            </th>
            <th class="grid-header-cell sticky right-0 z-20 w-20 min-w-20 bg-gray-100 dark:bg-gray-800">
              Середній
            </th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="(student, studentIdx) in journalStore.students"
            :key="student.id"
            @mouseenter="highlightedStudentId = student.id"
            @mouseleave="highlightedStudentId = null"
            :class="{ 'bg-blue-50 dark:bg-blue-950': highlightedStudentId === student.id }"
          >
            <td class="grid-cell sticky left-0 z-10 w-12 min-w-12 bg-white dark:bg-gray-900 font-medium text-gray-900 dark:text-gray-100">
              {{ studentIdx + 1 }}
            </td>

            <td class="grid-cell sticky left-12 z-10 min-w-48 bg-white dark:bg-gray-900 text-left text-gray-900 dark:text-gray-100 truncate">
              {{ student.fullName }}
            </td>

            <td
              v-for="date in journalStore.dates"
              :key="`${student.id}-${date.id}`"
              class="grid-cell w-16 min-w-16 cursor-pointer hover:opacity-80 transition relative p-0"
              :class="[
                getGradeCellClass(journalStore.getGrade(student.id, date.id)),
                { 'ring-2 ring-offset-0 ring-blue-400': highlightedDateId === date.id }
              ]"
            >
              <div
                v-if="editingCell !== `${student.id}-${date.id}`"
                class="w-full h-full flex items-center justify-center py-2 px-1 min-h-10"
                @click="startEditing(student.id, date.id, journalStore.getGrade(student.id, date.id))"
              >
                {{ getGradeDisplay(journalStore.getGrade(student.id, date.id)) }}
              </div>
              <input
                v-else
                :ref="el => setInputRef(el, `${student.id}-${date.id}`)"
                :value="editingValue"
                type="text"
                placeholder="1-12, Н, П"
                class="w-full h-full text-center border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 font-medium min-h-10"
                @input="editingValue = $event.target.value"
                @keydown.enter="saveGrade(student.id, date.id)"
                @keydown.escape="cancelEditing"
                @blur="saveGrade(student.id, date.id)"
                maxlength="2"
              />
            </td>

            <td class="grid-cell sticky right-0 z-10 w-20 min-w-20 bg-white dark:bg-gray-900 font-medium text-gray-900 dark:text-gray-100 text-center">
              {{ studentAverage(student.id) }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue'
import { useJournalStore } from '@/stores/journal'

const journalStore = useJournalStore()
const editingCell = ref(null)
const editingValue = ref('')
const highlightedStudentId = ref(null)
const highlightedDateId = ref(null)
const inputRefs = new Map()

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('uk-UA', { day: '2-digit', month: '2-digit' })
}

const getGradeDisplay = (value) => {
  if (value === null || value === undefined || value === '') return '—'
  return String(value)
}

const getGradeCellClass = (value) => {
  if (value === null || value === undefined || value === '') {
    return 'bg-white dark:bg-gray-900'
  }
  
  if (value === 'Н') return 'grade-cell-absent'
  if (value === 'П') return 'grade-cell-excused'
  
  if (typeof value === 'number') {
    if (value >= 10) return 'grade-cell-excellent'
    if (value >= 7) return 'grade-cell-good'
    if (value >= 4) return 'grade-cell-satisfactory'
    return 'grade-cell-poor'
  }
  
  return 'bg-white dark:bg-gray-900'
}

const studentAverage = (studentId) => {
  const avg = journalStore.getStudentAverage(studentId)
  return avg ? parseFloat(avg).toFixed(2) : '—'
}

const setInputRef = (el, cellKey) => {
  if (el) {
    inputRefs.set(cellKey, el)
    nextTick(() => {
      el.focus()
      el.select()
    })
  }
}

const startEditing = (studentId, dateId, currentValue) => {
  const cellKey = `${studentId}-${dateId}`
  editingCell.value = cellKey
  editingValue.value = currentValue ? String(currentValue) : ''
}

const cancelEditing = () => {
  editingCell.value = null
  editingValue.value = ''
}

const saveGrade = (studentId, dateId) => {
  if (editingCell.value !== `${studentId}-${dateId}`) {
    return
  }

  let value = editingValue.value.trim().toUpperCase()

  if (value === '') {
    value = null
  } else if (value === 'Н') {
    value = 'Н'
  } else if (value === 'П') {
    value = 'П'
  } else {
    const num = parseInt(value, 10)
    if (isNaN(num) || num < 1 || num > 12) {
      editingCell.value = null
      editingValue.value = ''
      return
    }
    value = num
  }

  journalStore.setGrade(studentId, dateId, value)
  editingCell.value = null
  editingValue.value = ''
}
</script>

<style scoped>
table {
  border-collapse: collapse;
}
</style>
