import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useJournalStore = defineStore('journal', () => {
  const students = ref([])
  const categoryDates = ref({}) // { categoryId: [{ id, date }, ...] }
  const grades = ref({})
  const categories = ref([])

  const STORAGE_KEY = 'class-journal-data'

  const DEFAULT_CATEGORIES = [
    { id: 'current', name: 'Поточна', color: 'bg-blue-100 dark:bg-blue-900' },
    { id: 'control', name: 'Контрольна робота', color: 'bg-purple-100 dark:bg-purple-900' },
    { id: 'semester', name: 'Семестрова', color: 'bg-green-100 dark:bg-green-900' },
    { id: 'attainment', name: 'Досяжень результатів', color: 'bg-yellow-100 dark:bg-yellow-900' },
    { id: 'test', name: 'Тест', color: 'bg-red-100 dark:bg-red-900' }
  ]

  const loadFromLocalStorage = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const data = JSON.parse(stored)
        students.value = data.students || []
        categoryDates.value = data.categoryDates || {}
        grades.value = data.grades || {}
        categories.value = data.categories || DEFAULT_CATEGORIES
        // Fallback for old format
        if (!data.categoryDates && data.dates) {
          const dates = data.dates
          DEFAULT_CATEGORIES.forEach(cat => {
            categoryDates.value[cat.id] = dates
          })
        }
      } else {
        categories.value = DEFAULT_CATEGORIES
        DEFAULT_CATEGORIES.forEach(cat => {
          categoryDates.value[cat.id] = []
        })
      }
    } catch (error) {
      console.error('Failed to load from localStorage:', error)
      categories.value = DEFAULT_CATEGORIES
      DEFAULT_CATEGORIES.forEach(cat => {
        categoryDates.value[cat.id] = []
      })
    }
  }

  const saveToLocalStorage = () => {
    try {
      const data = {
        students: students.value,
        categoryDates: categoryDates.value,
        grades: grades.value,
        categories: categories.value
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch (error) {
      console.error('Failed to save to localStorage:', error)
    }
  }

  const initializeMockData = () => {
    students.value = []
    categoryDates.value = {}
    grades.value = {}
    DEFAULT_CATEGORIES.forEach(cat => {
      categoryDates.value[cat.id] = []
    })
  }

  const addStudent = (fullName) => {
    const id = 's' + Date.now()
    students.value.push({ id, fullName })
    saveToLocalStorage()
    return id
  }

  const addStudentsBulk = (names) => {
    const trimmedNames = names
      .split(',')
      .map(n => n.trim())
      .filter(n => n.length > 0)
    
    const ids = []
    trimmedNames.forEach(name => {
      const id = 's' + Date.now() + Math.random()
      students.value.push({ id, fullName: name })
      ids.push(id)
    })
    saveToLocalStorage()
    return ids
  }

  const removeStudent = (studentId) => {
    students.value = students.value.filter(s => s.id !== studentId)
    Object.keys(grades.value).forEach(key => {
      if (key.startsWith(studentId + '-')) {
        delete grades.value[key]
      }
    })
    saveToLocalStorage()
  }

  const updateStudent = (studentId, fullName) => {
    const student = students.value.find(s => s.id === studentId)
    if (student) {
      student.fullName = fullName
      saveToLocalStorage()
    }
  }

  const addDate = (dateString, categoryId = 'current') => {
    const id = 'd' + Date.now()
    if (!categoryDates.value[categoryId]) {
      categoryDates.value[categoryId] = []
    }
    categoryDates.value[categoryId].push({ id, date: dateString })
    saveToLocalStorage()
    return id
  }

  const addDatesBulk = (dateStrings, categoryId = 'current') => {
    const dates = dateStrings
      .split(',')
      .map(d => d.trim())
      .filter(d => d.length > 0)
    
    if (!categoryDates.value[categoryId]) {
      categoryDates.value[categoryId] = []
    }

    const ids = []
    dates.forEach(dateStr => {
      const id = 'd' + Date.now() + Math.random()
      categoryDates.value[categoryId].push({ id, date: dateStr })
      ids.push(id)
    })
    saveToLocalStorage()
    return ids
  }

  const removeDate = (dateId, categoryId = 'current') => {
    if (categoryDates.value[categoryId]) {
      categoryDates.value[categoryId] = categoryDates.value[categoryId].filter(d => d.id !== dateId)
    }
    Object.keys(grades.value).forEach(key => {
      if (key.includes(`-${dateId}-`)) {
        delete grades.value[key]
      }
    })
    saveToLocalStorage()
  }

  const getDates = (categoryId = 'current') => {
    return categoryDates.value[categoryId] || []
  }

  const getAllDates = () => {
    const allDates = {}
    Object.entries(categoryDates.value).forEach(([catId, dates]) => {
      allDates[catId] = dates
    })
    return allDates
  }

  const setGrade = (studentId, dateId, value, categoryId = 'current') => {
    const key = `${studentId}-${dateId}-${categoryId}`
    if (value === null || value === '' || value === undefined) {
      delete grades.value[key]
    } else {
      grades.value[key] = value
    }
    saveToLocalStorage()
  }

  const getGrade = (studentId, dateId, categoryId = 'current') => {
    const key = `${studentId}-${dateId}-${categoryId}`
    return grades.value[key] || null
  }

  const getGradesByCategoryAndDate = (categoryId, dateId) => {
    return Object.entries(grades.value)
      .filter(([key]) => key.endsWith(`-${categoryId}`))
      .map(([, value]) => value)
      .filter(v => typeof v === 'number')
  }

  const getGradesByStudent = (studentId) => {
    return Object.entries(grades.value)
      .filter(([key]) => key.startsWith(studentId + '-'))
      .map(([, value]) => value)
      .filter(v => typeof v === 'number')
  }

  const getStudentAverage = (studentId) => {
    const studentGrades = getGradesByStudent(studentId)

    if (studentGrades.length === 0) return null
    const sum = studentGrades.reduce((a, b) => a + b, 0)
    return (sum / studentGrades.length).toFixed(2)
  }

  const getClassAverage = computed(() => {
    const allGrades = Object.values(grades.value).filter(v => typeof v === 'number')
    if (allGrades.length === 0) return null
    const sum = allGrades.reduce((a, b) => a + b, 0)
    return (sum / allGrades.length).toFixed(2)
  })

  const getTopStudent = computed(() => {
    let topStudent = null
    let maxAverage = 0

    students.value.forEach(student => {
      const avg = parseFloat(getStudentAverage(student.id) || 0)
      if (avg > maxAverage) {
        maxAverage = avg
        topStudent = student
      }
    })

    return topStudent
  })

  const getTotalGradesCount = computed(() => {
    return Object.values(grades.value).filter(v => typeof v === 'number').length
  })

  const getAbsenceCount = computed(() => {
    return Object.values(grades.value).filter(v => v === 'Н').length
  })

  const getExcusedCount = computed(() => {
    return Object.values(grades.value).filter(v => v === 'П').length
  })

  const exportToCSV = (categoryId = 'current') => {
    const dates = getDates(categoryId)
    let csv = '№,ПІБ учня,'
    csv += dates.map(d => d.date).join(',')
    csv += ',Середній\n'

    students.value.forEach((student, index) => {
      csv += `${index + 1},${student.fullName},`
      csv += dates
        .map(date => getGrade(student.id, date.id, categoryId) || '')
        .join(',')
      csv += `,${getStudentAverage(student.id) || ''}\n`
    })

    return csv
  }

  const importFromCSV = (csvText, categoryId = 'current') => {
    try {
      const lines = csvText.trim().split('\n')
      if (lines.length < 2) throw new Error('Невірний CSV формат')

      const dataLines = lines.slice(1)
      
      students.value = []
      grades.value = {}

      dataLines.forEach((line, rowIndex) => {
        const cells = line.split(',')
        if (cells.length < 2) return

        const fullName = cells[1].trim()
        if (!fullName) return

        const studentId = 's' + rowIndex
        students.value.push({ id: studentId, fullName })

        const dates = getDates(categoryId)
        for (let colIndex = 2; colIndex < cells.length - 1; colIndex++) {
          const dateId = dates[colIndex - 2]?.id
          if (!dateId) continue

          const gradeStr = cells[colIndex].trim()
          if (!gradeStr) continue

          let value = null
          if (gradeStr === 'Н') value = 'Н'
          else if (gradeStr === 'П') value = 'П'
          else {
            const num = parseInt(gradeStr)
            if (!isNaN(num) && num >= 1 && num <= 12) value = num
          }

          if (value !== null) {
            setGrade(studentId, dateId, value, categoryId)
          }
        }
      })

      saveToLocalStorage()
    } catch (error) {
      console.error('Failed to import CSV:', error)
      throw error
    }
  }

  const clearAllData = () => {
    students.value = []
    categoryDates.value = {}
    grades.value = {}
    DEFAULT_CATEGORIES.forEach(cat => {
      categoryDates.value[cat.id] = []
    })
    localStorage.removeItem(STORAGE_KEY)
  }

  const addCategory = (name, color = 'bg-gray-100 dark:bg-gray-900') => {
    const id = 'cat' + Date.now()
    categories.value.push({ id, name, color })
    categoryDates.value[id] = []
    saveToLocalStorage()
    return id
  }

  const removeCategory = (categoryId) => {
    categories.value = categories.value.filter(c => c.id !== categoryId)
    delete categoryDates.value[categoryId]
    Object.keys(grades.value).forEach(key => {
      if (key.endsWith('-' + categoryId)) {
        delete grades.value[key]
      }
    })
    saveToLocalStorage()
  }

  const updateCategory = (categoryId, name, color) => {
    const category = categories.value.find(c => c.id === categoryId)
    if (category) {
      category.name = name
      category.color = color
      saveToLocalStorage()
    }
  }

  const getCategoryById = (categoryId) => {
    return categories.value.find(c => c.id === categoryId)
  }

  const getStatsByCategory = (categoryId) => {
    const categoryGrades = getGradesByCategoryAndDate(categoryId, '')
      .concat(Object.entries(grades.value)
        .filter(([key]) => key.endsWith(`-${categoryId}`))
        .map(([, value]) => value)
        .filter(v => typeof v === 'number'))
    
    if (categoryGrades.length === 0) return { count: 0, average: null }
    const sum = categoryGrades.reduce((a, b) => a + b, 0)
    return {
      count: categoryGrades.length,
      average: (sum / categoryGrades.length).toFixed(2)
    }
  }

  return {
    students,
    categoryDates,
    grades,
    categories,
    loadFromLocalStorage,
    saveToLocalStorage,
    initializeMockData,
    addStudent,
    addStudentsBulk,
    removeStudent,
    updateStudent,
    addDate,
    addDatesBulk,
    removeDate,
    getDates,
    getAllDates,
    setGrade,
    getGrade,
    getGradesByCategoryAndDate,
    getGradesByStudent,
    getStudentAverage,
    getClassAverage,
    getTopStudent,
    getTotalGradesCount,
    getAbsenceCount,
    getExcusedCount,
    addCategory,
    removeCategory,
    updateCategory,
    getCategoryById,
    getStatsByCategory,
    exportToCSV,
    importFromCSV,
    clearAllData
  }
})
