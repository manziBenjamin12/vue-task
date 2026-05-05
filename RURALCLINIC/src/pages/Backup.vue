<template>
    <div class="card">
        <h2>💾 Export Backup</h2>
        <p>Download all clinic data as a JSON file for safekeeping.</p>
        <button class="btn btn-primary" @click="store.exportBackup">📥 Export Backup (.json)</button>
    </div>

    <div class="card">
        <h2>📂 Restore Backup</h2>
        <p>Import a previously exported backup file to restore your data.</p>
        <input type="file" ref="fileInput" accept=".json" style="margin-bottom: 1rem;">
        <button class="btn btn-secondary" @click="restoreBackup">📂 Restore from Backup</button>
    </div>

    <div class="card">
        <h2>💡 About Backups</h2>
        <ul style="margin-left: 1.5rem;">
            <li>All data is stored locally on this device</li>
            <li>Export regularly to prevent data loss</li>
            <li>Backup files contain all patients and appointments</li>
            <li>Works completely offline</li>
            <li>Backups include Pinia state data</li>
        </ul>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useClinicStore } from '../stores/clinicStore'

const store = useClinicStore()
const fileInput = ref(null)

const restoreBackup = () => {
    const file = fileInput.value.files[0]
    if (!file) {
        store.showToast('Please select a backup file first')
        return
    }
    const reader = new FileReader()
    reader.onload = (e) => {
        try {
            const backup = JSON.parse(e.target.result)
            store.importBackup(backup)
        } catch (err) {
            store.showToast('Invalid backup file')
        }
    }
    reader.readAsText(file)
}
</script>