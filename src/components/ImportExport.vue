<template>
  <div class="space-y-6">
    <div class="border border-gray-300 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-900 rounded-xs">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Експорт до CSV</h2>
      <button
        @click="exportToCSV"
        class="bg-grade-good text-white px-4 py-2 rounded-xs font-medium hover:opacity-90 transition"
      >
        Завантажити CSV
      </button>
      <p class="text-sm text-gray-600 dark:text-gray-400 mt-3">
        Експортує всі дані журналу в CSV файл для використання в Excel або інших програмах
      </p>
    </div>

    <div class="border border-gray-300 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-900 rounded-xs">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Імпорт з CSV</h2>
      <div class="space-y-4">
        <div>
          <input
            type="file"
            ref="fileInput"
            accept=".csv"
            @change="handleFileSelect"
            class="block w-full text-sm text-gray-600 dark:text-gray-400
                   file:mr-4 file:py-2 file:px-4
                   file:rounded-xs file:border-0
                   file:text-sm file:font-medium
                   file:bg-grade-good file:text-white
                   hover:file:opacity-90"
          />
        </div>
        <button
          @click="importFromCSV"
          :disabled="!selectedFile"
          class="bg-grade-good text-white px-4 py-2 rounded-xs font-medium hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Завантажити дані
        </button>
        <p class="text-sm text-gray-600 dark:text-gray-400">
          Завантажте CSV файл для заповнення журналу даними. Формат має відповідати експортованим файлам.
        </p>
      </div>
    </div>

    <div v-if="importWarning" class="border border-grade-poor bg-grade-poor/10 dark:bg-grade-poor/20 border-grade-poor p-4 rounded-xs">
      <p class="text-grade-poor dark:text-grade-poor font-medium">{{ importWarning }}</p>
    </div>

    <div v-if="importSuccess" class="border border-grade-excellent bg-grade-excellent/10 dark:bg-grade-excellent/20 border-grade-excellent p-4 rounded-xs">
      <p class="text-grade-excellent dark:text-grade-excellent font-medium">{{ importSuccess }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useJournalStore } from '@/stores/journal'

const journalStore = useJournalStore()
const fileInput = ref(null)
const selectedFile = ref(null)
const importWarning = ref('')
const importSuccess = ref('')

const exportToCSV = () => {
  const csv = journalStore.exportToCSV()
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  link.setAttribute('href', url)
  link.setAttribute('download', `journal_${new Date().toISOString().slice(0, 10)}.csv`)
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

const handleFileSelect = (event) => {
  selectedFile.value = event.target.files[0]
  importWarning.value = ''
  importSuccess.value = ''
}

const importFromCSV = async () => {
  if (!selectedFile.value) {
    importWarning.value = 'Будь ласка, виберіть файл'
    return
  }

  try {
    const text = await selectedFile.value.text()
    journalStore.importFromCSV(text)
    importSuccess.value = 'Дані успішно завантажені!'
    fileInput.value.value = ''
    selectedFile.value = null
    setTimeout(() => {
      importSuccess.value = ''
    }, 3000)
  } catch (error) {
    importWarning.value = `Помилка при імпорті: ${error.message}`
  }
}
</script>

<style scoped>
</style>
