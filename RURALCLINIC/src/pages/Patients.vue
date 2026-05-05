<template>
    <div class="card">
        <h2>👥 All Registered Patients</h2>
        <div v-if="store.patients.length === 0">
            <em>No patients registered. Go to Check-in page.</em>
        </div>
        <table v-else>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Age/Gender</th>
                    <th>Phone</th>
                    <th>Status</th>
                    <th>Checked-in</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="p in store.patients" :key="p.id">
                    <td>{{ p.name }}</td>
                    <td>{{ p.age || '?' }}/{{ p.gender || '—' }}</td>
                    <td>{{ p.phone || '—' }}</td>
                    <td><span class="status-badge">{{ p.status }}</span></td>
                    <td>{{ p.checkedIn ? '✅ Yes' : '❌ No' }}</td>
                    <td>
                        <button class="action-icon" @click="store.toggleCheckin(p.id)">
                            {{ p.checkedIn ? '➖ Remove from cue' : '✔️ Check-in' }}
                        </button>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script setup>
import { useClinicStore } from '../stores/clinicStore'

const store = useClinicStore()
</script>