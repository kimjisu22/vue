<template>
    <v-app>
        v-app
        <router-view name="LeftSidebar" />
        <v-main>
        <router-view />
        </v-main>
        <router-view name="RightSidebar" />
    </v-app>
</template>

<script setup>
</script>
