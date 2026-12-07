<template>
    <v-sheet class="mx-auto" width="300">
        <v-form class="ma-4">
            <v-text-field
                v-model="name"
                label="Name"
            ></v-text-field>

            <v-select
                v-model="select"
                label="Item"
            ></v-select>

            <v-checkbox
                label="Do you agree?"
            ></v-checkbox>
            <v-btn
                class="mt-4"
                color="error"
                block>
                Reset Form
            </v-btn>
        </v-form>
    </v-sheet>
</template>
<script setup>

</script>