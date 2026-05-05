<template>
    <div class="card">
        <h2>📊 Dashboard Overview</h2>
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-number">{{ store.totalPatients }}</div>
                <div>Total Patients</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">{{ store.checkedInCount }}</div>
                <div>Checked-in Today</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">{{ store.returningCount }}</div>
                <div>Returning Patients</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">{{ store.inQueueCount }}</div>
                <div>In Queue</div>
            </div>
        </div>
    </div>

    <div class="card">
        <h2>⚡ Quick Actions</h2>
        <div class="quick-actions">
            <router-link to="/checkin" class="btn btn-primary">➕ New Check-in</router-link>
            <router-link to="/checkin" class="btn">📋 View Cue</router-link>
            <router-link to="/appointments" class="btn">📅 Appointments</router-link>
            <router-link to="/backup" class="btn">💾 Backup Data</router-link>
        </div>
    </div>

    <div class="card">
        <h2>📌 Recently Checked-in Patients</h2>
        <div v-if="store.recentCheckins.length === 0">
            <em>No recent check-ins</em>
        </div>
        <table v-else>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Status</th>
                    <th>Time</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="p in store.recentCheckins" :key="p.id">
                    <td>{{ p.name }}</td>
                    <td>{{ p.phone || '—' }}</td>
                    <td><span class="status-badge">{{ p.status }}</span></td>
                    <td>{{ p.checkinTime || '—' }}</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script setup>
import { useClinicStore } from '../stores/clinicStore'

const store = useClinicStore()
</script>