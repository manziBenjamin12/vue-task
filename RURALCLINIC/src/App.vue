<template>
    <div class="app-wrapper">
        <!-- Header -->
        <div class="header">
            <div class="logo">
                <h1>🏥 Rural Care Clinic Centre</h1>
                <p>Digital Patient Check-in System (offline) with Pinia</p>
            </div>
            <div class="offline-indicator">
                <span class="offline-badge">⚠️ You are working OFFLINE</span>
                <span class="storage-note">📀 All data is stored locally on this device</span>
            </div>
        </div>

        <!-- Navigation -->
        <NavBar />

        <!-- Main Content -->
        <div class="main-content">
            <router-view />
        </div>

        <!-- Global Toast -->
        <div v-if="clinicStore.toastMessage" class="toast">
            {{ clinicStore.toastMessage }}
        </div>
    </div>
</template>

<script setup>
import NavBar from './components/NavBar.vue'
import { useClinicStore } from './stores/clinicStore'

const clinicStore = useClinicStore()
</script>