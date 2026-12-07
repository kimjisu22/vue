<template>
<v-container>
@click.stop
<v-row class="my-2">
    <div style="background: #F98800;" class="pa-5 ma-2" @click="doThis('click outer div')">
        <v-btn @click="doThis('clcik a')">A</v-btn>
    </div>
    <div style="background: #F98800;" class="pa-5 ma-2" @click="doThis('click outer div')">
        <!-- 클릭 이벤트 결과가 중지됩니다. -->
        <!-- 전파(Progation)는 부모 엘리멘트로 전달되는 것, 버블링(bubbling)-->
         <v-btn @click.stop="doThis('click a')">A</v-btn>
    </div>
</v-row>

<hr>
@submit.prevent
<v-row class="my-2">
    <form class="ma-2" @submit="onSubmit">
        <v-text-field></v-text-field>
        <v-btn type="submit">Submit</v-btn>
    </form>
    <!-- submit 이벤트가 더 이상 페이지 리로드 하지 않습니다. -->
    <form class="ma-2" @submit.prevent="onSubmit">
        <v-text-field></v-text-field>
        <v-btn type="submit">Submit</v-btn>
    </form>
</v-row>
<hr>
@contextmenu.stop.prevent
<v-row class="my-2">
    <div style="background: #F98800;" class="pa-5 ma-2" @contextmenu="doThis('click outer div')">
        <v-btn @contextmenu="doThis('click a')">A</v-btn>
    </div>
    <div style="background: #F98800;" class="pa-5 ma-2" @click="doThis('click outer div')">
        <!-- 수식어를 연결할 수 없습니다.-->
        <v-btn @contextmenu.stop.prevent="doThis('click a')">A</v-btn>
    </div>
</v-row>

<hr>
@submit.prevent
<v-row class="my-2">
    <form class="ma-2" @submit="onSubmit">
        <v-btn type="submit">Submit</v-btn>
    </form>

    <!-- 이벤트에 핸들러 없이 수식어만 사용할 수 있습니다. -->
    <form class="ma-2" @submit.prevent>
        <v-bin type="submit">Submit</v-bin>
    </form>
</v-row>
<hr>
@click.align-self
<v-row class="my-2">
    <!-- event.target의 엘리먼트 자신일 경우에만 핸들러가 실행됩니다. -->
    <!-- 예를 들어 자식 엘리먼트에서 클릭 액션이 있으면 핸들러가 실행되지 않습니다. -->
    <div style="background: #F98800;" class="pa-5 ma-2" @click.self="doThis('click outer div')">
        <!-- 수식어를 연결할 수 있습니다. -->
        <v-btn @click="doThis('click a')">self</v-btn>
    </div>
</v-row>

<hr>
@click.capture
<v-row class="my-2">
    <div style="background: #F98800;" class="pa-5 ma-2" @click="doThis('click outer div')">
        <v-btn @click="doThis('click a')">A</v-btn>
    </div>

    <!-- 이벤트 리스너를 추가할 때 캡쳐 모드 사용 -->
    <!-- 내부 엘리먼트에서 클릭 이벤트 핸들러가 실행되기 전에, -->
    <!-- 여기에서 먼저 핸들러가 실행됩니다. -->
    <div style="background: #F98800;" class="pa-5 ma-2" @click.capture="doThis('click outer div')">
        <v-btn @click="doThis('click a')">A</v-btn>
    </div>
</v-row> 
<hr>
@click.once
<v-row class="my-2">
<!-- 클릭 이벤트는 단 한번만 실행됩니다. -->
    <div style="background: #F98800;" class="pa-5 ma-2" @click.capture="doThis('click outer div')">
        <v-btn @click.once="doThis('click a')">A</v-btn>
    </div>
</v-row>
</v-container>
</template>

<script setup>
import { ClickOutside } from 'vuetify/directives';

    const doThis = (msg) => {console.log(msg)}
    const onSubmit = () => {console.log('on submit')}
</script>