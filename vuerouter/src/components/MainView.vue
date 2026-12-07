<template>
        <h1>MAIN VIEW!</h1>
    <p>
        <strong>Current route Path:</strong>
{{  $route.fullPath }}
    </p>
    <nav>
        <RouterLink class="v-btn" to="/">Go to
Main</RouterLink>
        <RouterLink class="v-btn" to="/about">Go to
About</RouterLink>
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