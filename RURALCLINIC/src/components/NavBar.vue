<template>
    <div class="nav-menu">
        <router-link to="/" class="nav-btn" active-class="active">📊 Dashboard</router-link>
        <router-link to="/checkin" class="nav-btn" active-class="active">📝 Check-in</router-link>
        <router-link to="/patients" class="nav-btn" active-class="active">👥 Patients</router-link>
        <router-link to="/appointments" class="nav-btn" active-class="active">📅 Appointments</router-link>
        <router-link to="/reports" class="nav-btn" active-class="active">📈 Reports</router-link>
        <router-link to="/settings" class="nav-btn" active-class="active">⚙️ Settings</router-link>
        <router-link to="/backup" class="nav-btn" active-class="active">💾 BackUp Data</router-link>
        <router-link to="/about" class="nav-btn" active-class="active">ℹ️ About</router-link>
    </div>
</template>

<style scoped>
.nav-menu {
    background: white;
    padding: 0 1.5rem;
    display: flex;
    flex-wrap: wrap;
    gap: 0.2rem;
    border-bottom: 1px solid #e2edf2;
    overflow-x: auto;
}

.nav-btn {
    padding: 1rem 1.3rem;
    text-decoration: none;
    font-weight: 600;
    font-size: 0.9rem;
    color: #1f4b5c;
    transition: 0.2s;
    border-bottom: 3px solid transparent;
}

.nav-btn:hover {
    background: #eaf4f8;
}

.nav-btn.active {
    color: #2c9b77;
    border-bottom-color: #2c9b77;
}
</style>