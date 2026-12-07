<template>
    <v-row justify="center" >
        <v-col cols="auto">
            <div class="mt-1 text-h6 font-weight-bold text-center">
                NestedUserPost component
            </div>
        </v-col>
    </v-row>
    <v-row justify="center">
        <v-col cols="auto">
            <h2>{{ $route.params.id }}'s Posts'</h2>
        </v-col>
    </v-row>
    <v-row v-for="index in 10"
        :key="index"
        justify="center">
        <v-col cols="auto">
            User {{ $route.params.id}}'s Post {{ index }}
        </v-col>
        </v-row>
</template>
<script setup>
</script>
