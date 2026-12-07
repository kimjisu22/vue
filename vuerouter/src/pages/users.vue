<template>
    <v-main>
        <div>
            Nested Route View
        </div>
        <div class="border-dotted">
            <!-- users/index.vue, users/[id].vue 중첩되는 곳-->
             <router-view></router-view>
        </div>
    </v-main>
</template>

<script setup>

</script>