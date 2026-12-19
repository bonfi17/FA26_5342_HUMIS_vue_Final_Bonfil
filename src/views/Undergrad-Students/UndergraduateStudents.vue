<script setup>
import InnerLayout from "@/views/layouts/inner-layout.vue";
import TwoColumnLayout from "@/views/layouts/TwoColumnLayout.vue";
import UndergraduateNav from "@/views/Undergrad-Students/undergradNav.vue";
import undergradimg from "@/views/Undergrad-Students/undergradimg.jpg";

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
        <div class="image-box">
          <img :src="undergradimg" alt="Undergraduate students" class="img" />
        </div>

        <div class="content">
        <p>History lies at the center of a liberal arts education. History
          courses convey our collective knowledge of the human past
          and emphasize written and oral skills, analysis and critical
          thinking, and the ability to assess conflicting interpretations.
          These skills prepare students for the responsibilities of
          citizenship and cultivate an awareness of the complexities
          of life. History provides valuable preparation for careers
          in university and college teaching and research, primary
          and secondary education, law, government, public service,
          journalism, libraries and museums, international business,
          and medicine.</p>
        </div>
        <h5> >> more reasons to study history</h5>
      </template>
    </two-column-layout>

  </inner-layout>

</template>

<style scoped>
div.image-box{
  height:40%;
}
img{
  width: 100%;
  height: 100%;
  border-radius: 10px;

}
div.content{
  font-size: 12px;
}
h3{
  margin-bottom: 0px;
  margin-left: 15px;
}
.red-horizontal-line{
  padding-top:0px;
  margin-top: 0px;
  border-top: 8px solid darkred;
}
h5 {
  font-size: 10px;
}

</style>