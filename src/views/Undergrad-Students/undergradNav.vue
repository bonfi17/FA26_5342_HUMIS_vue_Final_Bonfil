<script setup>
import {computed} from "vue";
import {useRoute} from 'vue-router';


</script>

<template>
  <section class="undergrad-nav">
    <div class="links">
      <router-link :to="{ name: 'Advising'}">Advising</router-link>
      <router-link :to="{ name: 'Requirements'}">Requirements</router-link>
      <router-link :to="{ name: 'Scholarships'}">Scholarships</router-link>
      <router-link :to="{ name: 'Graduation'}">Graduation</router-link>
      <router-link :to="{ name: 'Handbook'}">Handbook</router-link>
      <router-link :to="{ name: 'Student-Advisory-Committee'}">Student Advisory Committee</router-link>
      <router-link :to="{ name: 'Phi-Alpha-Theta'}">Phi Alpha Theta</router-link>
    </div>

  </section>
</template>

<style scoped>
section.undergrad-nav {

  div.links {
    display: flex;
    flex-direction: column;
    font-size: 0.65rem;
    gap: 4px;

    a {
      color: var(--black);
      text-decoration: none;

      &:hover {
        text-decoration: underline;
      }

      &.router-link-active {
        font-weight: bold;
      }
    }

    .indented {
      margin-left: 1rem;
      display: flex;
      flex-direction: column;

      a {
        color: var(--burgundy);
      }
    }
  }
}
</style>