import { defineStore } from 'pinia'

// Storage keys
const STORAGE_KEY = 'rural_clinic_data'
const APPOINTMENTS_KEY = 'rural_appointments'

// Default demo data
const defaultPatients = [
    { 
        id: '1', 
        name: 'Marianne Chebet', 
        dob: '12/05/1987', 
        phone: '+254712345678', 
        age: 36, 
        gender: 'Female', 
        status: 'Returning', 
        notes: 'Hypertension follow-up', 
        checkedIn: false, 
        checkinTime: null 
    },
    { 
        id: '2', 
        name: 'John Omondi', 
        dob: '03/11/1992', 
        phone: '+254722334455', 
        age: 31, 
        gender: 'Male', 
        status: 'NEW', 
        notes: 'First visit', 
        checkedIn: false, 
        checkinTime: null 
    },
    { 
        id: '3', 
        name: 'Grace Njoroge', 
        dob: '22/09/1965', 
        phone: '+254733556677', 
        age: 58, 
        gender: 'Female', 
        status: 'Returning', 
        notes: 'Diabetes review', 
        checkedIn: false, 
        checkinTime: null 
    }
]

const defaultAppointments = []

// Helper functions
const loadPatients = () => {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : defaultPatients
}

const loadAppointments = () => {
    const stored = localStorage.getItem(APPOINTMENTS_KEY)
    return stored ? JSON.parse(stored) : defaultAppointments
}

export const useClinicStore = defineStore('clinic', {
    state: () => ({
        patients: loadPatients(),
        appointments: loadAppointments(),
        toastMessage: null,
        toastTimeout: null
    }),

    getters: {
        // Dashboard stats
        totalPatients: (state) => state.patients.length,
        checkedInCount: (state) => state.patients.filter(p => p.checkedIn === true).length,
        returningCount: (state) => state.patients.filter(p => p.status === 'Returning').length,
        inQueueCount: (state) => state.patients.filter(p => p.checkedIn === true).length,
        
        // Recent check-ins (last 5)
        recentCheckins: (state) => state.patients.filter(p => p.checkedIn).slice(0, 5),
        
        // Queue patients
        cuePatients: (state) => state.patients.filter(p => p.checkedIn === true),
        
        // Reports stats
        newPatientsCount: (state) => state.patients.filter(p => p.status === 'NEW').length,
        maleCount: (state) => state.patients.filter(p => p.gender === 'Male').length,
        femaleCount: (state) => state.patients.filter(p => p.gender === 'Female').length,
        otherCount: (state) => state.patients.filter(p => p.gender === 'Other' || !p.gender).length
    },

    actions: {
        // Show toast notification
        showToast(message, duration = 2500) {
            if (this.toastTimeout) clearTimeout(this.toastTimeout)
            this.toastMessage = message
            this.toastTimeout = setTimeout(() => {
                this.toastMessage = null
            }, duration)
        },

        // Save patients to localStorage
        savePatients() {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(this.patients))
        },

        // Save appointments to localStorage
        saveAppointments() {
            localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(this.appointments))
        },

        // Add new patient (check-in)
        addPatient(patientData) {
            const newPatient = {
                id: Date.now().toString(),
                name: patientData.name,
                dob: patientData.dob || '',
                phone: patientData.phone || '',
                age: patientData.age || '',
                gender: patientData.gender || '',
                status: patientData.status || 'NEW',
                notes: patientData.notes || '',
                checkedIn: true,
                checkinTime: new Date().toLocaleString()
            }
            this.patients.unshift(newPatient)
            this.savePatients()
            this.showToast(`✅ ${patientData.name} checked-in successfully`)
        },

        // Toggle check-in status
        toggleCheckin(patientId) {
            const patient = this.patients.find(p => p.id === patientId)
            if (patient) {
                patient.checkedIn = !patient.checkedIn
                if (patient.checkedIn) {
                    patient.checkinTime = new Date().toLocaleString()
                } else {
                    patient.checkinTime = null
                }
                this.savePatients()
                this.showToast(`🔄 ${patient.name} updated`)
            }
        },

        // Add appointment
        addAppointment(appointmentData) {
            const newApp = {
                id: Date.now().toString(),
                patientName: appointmentData.patientName,
                date: appointmentData.date,
                time: appointmentData.time || '',
                reason: appointmentData.reason || ''
            }
            this.appointments.push(newApp)
            this.saveAppointments()
            this.showToast(`✅ Appointment added for ${appointmentData.patientName}`)
        },

        // Delete appointment by index
        deleteAppointment(index) {
            const deleted = this.appointments[index]
            this.appointments.splice(index, 1)
            this.saveAppointments()
            this.showToast(`🗑️ Appointment for ${deleted.patientName} deleted`)
        },

        // Reset all data (clear everything)
        resetAllData() {
            if (confirm('⚠️ WARNING: This will delete ALL patient data and appointments. Are you sure?')) {
                this.patients = [...defaultPatients]
                this.appointments = []
                this.savePatients()
                this.saveAppointments()
                this.showToast(`⚠️ All data has been reset to default`)
            }
        },

        // Export backup as JSON file
        exportBackup() {
            const backup = {
                exportDate: new Date().toISOString(),
                version: '1.0.0',
                patients: this.patients,
                appointments: this.appointments
            }
            const dataStr = JSON.stringify(backup, null, 2)
            const blob = new Blob([dataStr], { type: 'application/json' })
            const url = URL.createObjectURL(blob)
            const a = document.createElement('a')
            a.href = url
            a.download = `clinic_backup_${new Date().toISOString().slice(0, 19)}.json`
            a.click()
            URL.revokeObjectURL(url)
            this.showToast(`📥 Backup exported successfully`)
        },

        // Import backup from JSON file
        importBackup(backupData) {
            if (backupData.patients) {
                this.patients = backupData.patients
                this.savePatients()
            }
            if (backupData.appointments) {
                this.appointments = backupData.appointments
                this.saveAppointments()
            }
            this.showToast(`📂 Backup restored successfully`)
        }
    }
})