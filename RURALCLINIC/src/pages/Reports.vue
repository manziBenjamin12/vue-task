<template>
    <div class="card">
        <h2>📊 Clinic Reports</h2>
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-number">{{ store.totalPatients }}</div>
                <div>Total Patients</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">{{ store.checkedInCount }}</div>
                <div>Currently Checked-in</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">{{ store.returningCount }}</div>
                <div>Returning Patients</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">{{ store.newPatientsCount }}</div>
                <div>New Patients</div>
            </div>
        </div>
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-number">{{ store.maleCount }}</div>
                <div>Male</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">{{ store.femaleCount }}</div>
                <div>Female</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">{{ store.otherCount }}</div>
                <div>Other</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">{{ store.appointments.length }}</div>
                <div>Total Appointments</div>
            </div>
        </div>
    </div>

    <div class="card">
        <h2>📋 Detailed Summary</h2>
        <p><strong>Gender Breakdown:</strong> Male: {{ store.maleCount }} | Female: {{ store.femaleCount }} | Other: {{ store.otherCount }}</p>
        <p><strong>Data Storage:</strong> All data is stored locally on this device using localStorage.</p>
        <p><strong>Last Updated:</strong> {{ new Date().toLocaleString() }}</p>
        <p><strong>Offline Status:</strong> ✅ Working completely offline - no internet required</p>
        <p><strong>State Management:</strong> 🗄️ Pinia</p>
    </div>
</template>

<script setup>
import { useClinicStore } from '../stores/clinicStore'

const store = useClinicStore()
</script>