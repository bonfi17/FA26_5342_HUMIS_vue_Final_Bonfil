<script setup>
import InnerLayout from "@/views/layouts/inner-layout.vue";
import TwoColumnLayout from "@/views/layouts/TwoColumnLayout.vue";
import UndergraduateNav from "@/views/Undergrad-Students/undergradNav.vue";


</script>

<template>
  <inner-layout>
    <div class="header2">
      <h3>UNDERGRADUATE STUDENTS</h3>
      <hr class ="red-horizontal-line"/>
    </div>

    <two-column-layout>
      <template #left-top>
        <undergraduate-nav></undergraduate-nav>

      </template>

      <template #left-bottom>

      </template>

      <template #right-side>
        <router-view/>

      </template>
    </two-column-layout>

  </inner-layout>

</template>

<style scoped>
h3{
  padding-bottom: 0px;
  margin-bottom: 0px;
}
.red-horizontal-line{
  margi-top:0px;
  padding-top: 0px;
  border-top: 10px solid darkred;
}


</style>