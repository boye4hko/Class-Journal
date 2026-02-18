import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useJournalStore = defineStore('journal', () => {
  const students = ref([])
  const dates = ref([])
  const grades = ref({})

  const STORAGE_KEY = 'class-journal-data'

  const loadFromLocalStorage = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const data = JSON.parse(stored)
        students.value = data.students || []
        dates.value = data.dates || []
        grades.value = data.grades || {}
      } else {
        initializeMockData()
      }
    } catch (error) {
      console.error('Failed to load from localStorage:', error)
      initializeMockData()
    }
  }

  const saveToLocalStorage = () => {
    try {
      const data = {
        students: students.value,
        dates: dates.value,
        grades: grades.value
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch (error) {
      console.error('Failed to save to localStorage:', error)
    }
  }


  const initializeMockData = () => {
    const mockStudents = [
      { id: '1', fullName: 'Андрій Павленко' },
      { id: '2', fullName: 'Вікторія Шевченко' },
      { id: '3', fullName: 'Гліб Коваленко' },
      { id: '4', fullName: 'Дарина Марченко' },
      { id: '5', fullName: 'Євген Петров' },
      { id: '6', fullName: 'Жанна Волкова' },
      { id: '7', fullName: 'Захар Орлов' },
      { id: '8', fullName: 'Ірина Соколова' },
      { id: '9', fullName: 'Ярослав Романов' },
      { id: '10', fullName: 'Карина Попова' },
      { id: '11', fullName: 'Лев Лебедєв' },
      { id: '12', fullName: 'Милана Смирнова' },
      { id: '13', fullName: 'Микита Федоров' },
      { id: '14', fullName: 'Оксана Васильєва' },
      { id: '15', fullName: 'Павло Михайлов' }
    ]

    const mockDates = [
      { id: 'd1', date: '2024-09-01' },
      { id: 'd2', date: '2024-09-05' },
      { id: 'd3', date: '2024-09-10' },
      { id: 'd4', date: '2024-09-15' },
      { id: 'd5', date: '2024-09-20' },
      { id: 'd6', date: '2024-10-01' },
      { id: 'd7', date: '2024-10-05' },
      { id: 'd8', date: '2024-10-10' },
      { id: 'd9', date: '2024-10-15' },
      { id: 'd10', date: '2024-10-20' },
      { id: 'd11', date: '2024-11-01' },
      { id: 'd12', date: '2024-11-05' }
    ]

    const mockGrades = {}
    mockStudents.forEach(student => {
      mockDates.forEach(date => {
        const rand = Math.random()
        let value = null
        if (rand < 0.1) {
          value = 'Н'
        } else if (rand < 0.15) {
          value = 'П'
        } else if (rand < 0.9) {
          value = Math.floor(Math.random() * 12) + 1
        }
        const key = `${student.id}-${date.id}`
        mockGrades[key] = value
      })
    })

    students.value = mockStudents
    dates.value = mockDates
    grades.value = mockGrades
    saveToLocalStorage()
  }

  const addStudent = (fullName) => {
    const id = 's' + Date.now()
    students.value.push({ id, fullName })
    saveToLocalStorage()
    return id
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

  const addDate = (dateString) => {
    const id = 'd' + Date.now()
    dates.value.push({ id, date: dateString })
    saveToLocalStorage()
    return id
  }

  const removeDate = (dateId) => {
    dates.value = dates.value.filter(d => d.id !== dateId)
    Object.keys(grades.value).forEach(key => {
      if (key.endsWith('-' + dateId)) {
        delete grades.value[key]
      }
    })
    saveToLocalStorage()
  }

  const setGrade = (studentId, dateId, value) => {
    const key = `${studentId}-${dateId}`
    if (value === null || value === '' || value === undefined) {
      delete grades.value[key]
    } else {
      grades.value[key] = value
    }
    saveToLocalStorage()
  }

  const getGrade = (studentId, dateId) => {
    const key = `${studentId}-${dateId}`
    return grades.value[key] || null
  }

  const getStudentAverage = (studentId) => {
    const studentGrades = Object.entries(grades.value)
      .filter(([key]) => key.startsWith(studentId + '-'))
      .map(([, value]) => value)
      .filter(v => typeof v === 'number')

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

  const exportToCSV = () => {
    let csv = '№,ПІБ учня,'
    csv += dates.value.map(d => d.date).join(',')
    csv += ',Середній\n'

    students.value.forEach((student, index) => {
      csv += `${index + 1},${student.fullName},`
      csv += dates.value
        .map(date => getGrade(student.id, date.id) || '')
        .join(',')
      csv += `,${getStudentAverage(student.id) || ''}\n`
    })

    return csv
  }

  const importFromCSV = (csvText) => {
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

        for (let colIndex = 2; colIndex < cells.length - 1; colIndex++) {
          const dateId = dates.value[colIndex - 2]?.id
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
            setGrade(studentId, dateId, value)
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
    dates.value = []
    grades.value = {}
    localStorage.removeItem(STORAGE_KEY)
  }

  return {
    students,
    dates,
    grades,
    loadFromLocalStorage,
    saveToLocalStorage,
    initializeMockData,
    addStudent,
    removeStudent,
    updateStudent,
    addDate,
    removeDate,
    setGrade,
    getGrade,
    getStudentAverage,
    getClassAverage,
    getTopStudent,
    getTotalGradesCount,
    getAbsenceCount,
    getExcusedCount,
    exportToCSV,
    importFromCSV,
    clearAllData
  }
})
