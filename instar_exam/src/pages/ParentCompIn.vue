
<template>
    <!--따로따로 움직이게 만들기.Parent Model: {{ textModel }}을 두개 나눠서 하면 될듯?-->
    <v-container>
        <!-- 부모가 갖고 있는 원본 데이터를 화면에 표시 -->
        Parent Model: {{ textModel }}
        <hr>
        <div class="mt-6">Type #1</div>
        <hr>
        <!-- [방법 1] v-model 축약 문법 -->
        <!-- 내부적으로 :modelValue="textModel" + @update:modelValue="textModel = $event" 로 자동 변환됨 -->
        <childCompIn v-model="textModel" class="my-3"/>

        <div>Type #2</div>
        <hr>
        <!-- [방법 2] v-model이 내부적으로 어떻게 풀어써지는지 직접 보여주는 버전 -->
        <!-- textModel 값을 modelValue prop으로 전달 -->
        <!-- 자식이 'update:modelValue' 이벤트를 쏘면, 그 값을 받아서 textModel에 대입 -->
        <ChildCompIn
            :modelValue="textModel"
            @update:modelValue="$event => (textModel = $event)"
            class="my-3"/>
    </v-container>
</template>

<script setup>
    import { ref } from 'vue'
    import ChildCompIn from '@/components/ChildCompIn.vue'
    // 부모가 관리하는 반응형 데이터. 두 자식 컴포넌트가 이 값을 공유함
    const textModel = ref('init')
</script>