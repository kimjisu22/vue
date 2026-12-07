<template>
    <v-container>
        <v-number-input
            controlVariant="default" label="number1"></v-number-input>

        <v-number-input
            controlVariant="stacked" label="number2"></v-number-input>

        <v-number-input
            :reverse="false" controlVariant="split"
            label="number3"></v-number-input>
    
        <v-number-input
            reverse controlVariant="default"
            label="number4"></v-number-input>
        </v-container>

</template>

<script setup>
</script>