<template>
    <div class="card">
        <h2>⚙️ System Settings</h2>
        <p>All data is stored locally on this device using browser localStorage.</p>
        <div style="background: #eef2f5; padding: 1rem; border-radius: 20px; margin-top: 1rem;">
            <strong>📀 Storage Information:</strong><br>
            Data never leaves your device. No internet connection required.<br>
            Works completely offline.<br>
            <strong>State Management:</strong> Pinia
        </div>
    </div>

    <div class="card">
        <h2>⚠️ Danger Zone</h2>
        <button class="btn btn-danger" @click="store.resetAllData">Reset All Clinic Data</button>
        <p style="margin-top: 0.8rem; font-size: 0.8rem; color: #666;">
            This will delete all patients, appointments, and check-in history. This action cannot be undone.
        </p>
    </div>
</template>

<script setup>
import { useClinicStore } from '../stores/clinicStore'

const store = useClinicStore()
</script>