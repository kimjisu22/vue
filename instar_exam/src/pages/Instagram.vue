<template>
  <v-app>
    <!-- 가로 정렬 -> -->
    <MainNavUnf/>
    <AppBarUnf/>
    <v-main>
      <profilePageUnf/>
    </v-main>
    <RightNavUnf/>
  </v-app>
</template>

<script setup>
import AppBarUnf from '@/components/AppBarUnf.vue';
import MainNavUnf from '@/components/MainNavUnf.vue';
import ProfilePageUnf from '@/components/ProfilePageUnf.vue';
import RightNavUnf from '@/components/RightNavUnf.vue';
</script>