<template>
    <v-container class="border-md border-info">
        <!-- 부모가 보낸 값(modelValue)을 화면에 그대로 보여줌 -->
        <v-row>
            <div class="ma-2">
                부모 바인딩 v-model은: {{ modelValue }}
                
            </div>
        </v-row>
        <v-row>
            <!-- input의 화면 표시값은 props로 받은 modelValue를 사용 (직접 수정 X, 읽기 전용) -->
            <!-- 사용자가 타이핑할 때마다(@input) 부모에게 "값이 바뀌었어요"라고 이벤트를 쏨 -->
            <input
                :value="props.modelValue"
                @input="emit('update:modelValue', $event.target.value)"
                class="ma-2 border-thin pa-2"/>
        </v-row>
    </v-container>
</template>

<script setup>
    // 부모로부터 modelValue라는 이름의 prop을 받겠다고 선언 (읽기 전용 값)
    const props = defineProps(['modelValue'])
    // 부모에게 값 변경을 알릴 수 있는 emit 함수를 만듦
    const emit = defineEmits(['update:modelValue'])
</script>