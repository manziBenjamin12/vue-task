import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../pages/Dashboard.vue'
import Checkin from '../pages/Checkin.vue'
import Patients from '../pages/Patients.vue'
import Appointments from '../pages/Appointments.vue'
import Reports from '../pages/Reports.vue'
import Settings from '../pages/Settings.vue'
import Backup from '../pages/Backup.vue'
import About from '../pages/About.vue'

const routes = [
    { path: '/', name: 'Dashboard', component: Dashboard },
    { path: '/checkin', name: 'Checkin', component: Checkin },
    { path: '/patients', name: 'Patients', component: Patients },
    { path: '/appointments', name: 'Appointments', component: Appointments },
    { path: '/reports', name: 'Reports', component: Reports },
    { path: '/settings', name: 'Settings', component: Settings },
    { path: '/backup', name: 'Backup', component: Backup },
    { path: '/about', name: 'About', component: About }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router