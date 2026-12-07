<template>
        <h1>ABOUT VIEW!</h1>
    <p>
        <strong>Current route path:</strong> {{ $route.fullPath }}
    </p>
    <nav>
        <RouterLink class="v-btn" to="/about">Go to About</RouterLink>
        <RouterLink class="v-btn" to="/">Go to Home</RouterLink>
    </nav>
</template>
<script setup>
</script>
<style scoped>
    .v-btn {
        text-decoration: none;
        margin: 4px;
        color:teal
    }
</style>