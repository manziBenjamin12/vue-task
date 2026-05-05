<template>
    <div class="card">
        <h2>📅 Schedule New Appointment</h2>
        <div class="form-grid">
            <div class="form-field">
                <label>Patient Name</label>
                <input type="text" v-model="form.patientName" placeholder="Enter patient name">
            </div>
            <div class="form-field">
                <label>Date</label>
                <input type="date" v-model="form.date">
            </div>
            <div class="form-field">
                <label>Time</label>
                <input type="time" v-model="form.time">
            </div>
            <div class="form-field">
                <label>Reason</label>
                <input type="text" v-model="form.reason" placeholder="Reason for visit">
            </div>
        </div>
        <button class="btn btn-primary" @click="addAppointment">+ Add Appointment</button>
    </div>

    <div class="card">
        <h2>📋 Upcoming Appointments</h2>
        <div v-if="store.appointments.length === 0">
            <em>No appointments scheduled</em>
        </div>
        <table v-else>
            <thead>
                <tr>
                    <th>Patient</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Reason</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="(a, index) in store.appointments" :key="a.id">
                    <td>{{ a.patientName }}</td>
                    <td>{{ a.date }}</td>
                    <td>{{ a.time || '—' }}</td>
                    <td>{{ a.reason || '—' }}</td>
                    <td>
                        <button class="action-icon" @click="store.deleteAppointment(index)">
                            🗑️ Delete
                        </button>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useClinicStore } from '../stores/clinicStore'

const store = useClinicStore()

const form = reactive({
    patientName: '',
    date: new Date().toISOString().slice(0, 10),
    time: '',
    reason: ''
})

const addAppointment = () => {
    if (!form.patientName.trim()) {
        store.showToast('Please enter patient name')
        return
    }
    store.addAppointment({ ...form })
    form.patientName = ''
    form.time = ''
    form.reason = ''
    form.date = new Date().toISOString().slice(0, 10)
}
</script>