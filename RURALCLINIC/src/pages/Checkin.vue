<template>
    <div class="card">
        <h2>📝 Patient Check-In</h2>
        <div class="form-grid">
            <div class="form-field">
                <label>Full name *</label>
                <input type="text" v-model="form.name" placeholder="Enter full name ...">
            </div>
            <div class="form-field">
                <label>Date of birth</label>
                <input type="text" v-model="form.dob" placeholder="DD/MM/YYYY">
            </div>
            <div class="form-field">
                <label>Phone Number</label>
                <input type="tel" v-model="form.phone" placeholder="Enter phone number...">
            </div>
        </div>
        <div class="form-grid">
            <div class="form-field">
                <label>Age</label>
                <input type="number" v-model="form.age" placeholder="Enter Age...">
            </div>
            <div class="form-field">
                <label>Gender</label>
                <select v-model="form.gender">
                    <option value="">Select gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                </select>
            </div>
            <div class="form-field">
                <label>Patient status</label>
                <div class="radio-group">
                    <label>
                        <input type="radio" value="NEW" v-model="form.status"> NEW
                    </label>
                    <label>
                        <input type="radio" value="Returning" v-model="form.status"> Returning
                    </label>
                </div>
            </div>
        </div>
        <div class="form-field">
            <label>Notes (optional)</label>
            <textarea v-model="form.notes" rows="2" placeholder="Enter notes about patient ..."></textarea>
        </div>
        <div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
            <button class="btn btn-primary" @click="checkIn">✅ Check-In Patient</button>
            <button class="btn btn-secondary" @click="clearForm">⟳ Clear Form</button>
        </div>
    </div>

    <div class="card">
        <h2>👥 Current Cue (Checked-in)</h2>
        <div v-if="store.cuePatients.length === 0">
            <em>No patients in cue currently.</em>
        </div>
        <table v-else>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Status</th>
                    <th>Check-in time</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="p in store.cuePatients" :key="p.id">
                    <td>{{ p.name }}</td>
                    <td>{{ p.phone || '—' }}</td>
                    <td><span class="status-badge">{{ p.status }}</span></td>
                    <td>{{ p.checkinTime }}</td>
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
    name: '',
    dob: '',
    phone: '',
    age: '',
    gender: '',
    status: 'NEW',
    notes: ''
})

const checkIn = () => {
    if (!form.name.trim()) {
        store.showToast('❌ Please enter patient name')
        return
    }
    store.addPatient({ ...form })
    clearForm()
}

const clearForm = () => {
    form.name = ''
    form.dob = ''
    form.phone = ''
    form.age = ''
    form.gender = ''
    form.status = 'NEW'
    form.notes = ''
}
</script>