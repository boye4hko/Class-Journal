<template>
  <div class="min-h-screen w-full bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors">
    <header class="sticky top-0 z-50 bg-white dark:bg-gray-950 border-b border-gray-300 dark:border-gray-800">
      <div class="max-w-7xl mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-4">
            <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
              Електронний класний журнал
            </h1>
          </div>
          <div class="flex items-center gap-4">
            <button
              @click="toggleDarkMode"
              class="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xs transition"
              :title="isDarkMode ? 'Світлий режим' : 'Темний режим'"
            >
              <svg v-if="!isDarkMode" class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path>
              </svg>
              <svg v-else class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.536l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.707.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zm5.657-9.193a1 1 0 00-1.414 0l-.707.707A1 1 0 005.05 13.536l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 000-1.414zM4 11a1 1 0 100-2H3a1 1 0 100 2h1z" clip-rule="evenodd"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>

    <nav class="bg-gray-50 dark:bg-gray-900 border-b border-gray-300 dark:border-gray-800 sticky top-16 z-40">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex gap-8">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            :class="[
              'px-4 py-3 font-medium text-sm border-b-2 transition whitespace-nowrap',
              activeTab === tab.id
                ? 'border-gray-900 dark:border-white text-gray-900 dark:text-white'
                : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            ]"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>
    </nav>

    <main class="max-w-7xl mx-auto px-4 py-6">
      <GradeGrid v-if="activeTab === 'journal'" />
      <Analytics v-if="activeTab === 'analytics'" />
      <ImportExport v-if="activeTab === 'import-export'" />
      <ManagementPanel v-if="activeTab === 'management'" />
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useJournalStore } from '@/stores/journal'
import GradeGrid from '@/components/GradeGrid.vue'
import Analytics from '@/components/Analytics.vue'
import ImportExport from '@/components/ImportExport.vue'
import ManagementPanel from '@/components/ManagementPanel.vue'

const journalStore = useJournalStore()
const activeTab = ref('journal')
const isDarkMode = ref(false)

const tabs = [
  { id: 'journal', label: 'Журнал' },
  { id: 'analytics', label: 'Аналітика' },
  { id: 'management', label: 'Керування' },
  { id: 'import-export', label: 'Імпорт/Експорт' }
]

const toggleDarkMode = () => {
  isDarkMode.value = !isDarkMode.value
  if (isDarkMode.value) {
    document.documentElement.classList.add('dark')
    localStorage.setItem('class-journal-dark-mode', 'true')
  } else {
    document.documentElement.classList.remove('dark')
    localStorage.removeItem('class-journal-dark-mode')
  }
}

onMounted(() => {
  document.documentElement.classList.remove('dark')
  
  journalStore.loadFromLocalStorage()
  
  const isDark = localStorage.getItem('class-journal-dark-mode') === 'true'
  if (isDark) {
    isDarkMode.value = true
    document.documentElement.classList.add('dark')
  }
})
</script>

<style scoped>
</style>
