<template>
  <section class="our-team" ref="sectionEl">
    <div class="container">
      <h2>Our <span>Team</span></h2>
      <p>Our team consists of different people united by a shared desire to help.</p>
      
      <div class="team-grid" ref="gridEl">
        <div v-for="(member, index) in team" :key="index" class="team-card">
          <div class="image-wrapper">
            <img :src="member.photo" :alt="member.name" />
          </div>
          <h3>{{ member.name }}</h3>
          <p>{{ member.role }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import "@/assets/styles/Section-4.sass"
gsap.registerPlugin(ScrollTrigger)

const sectionEl = ref(null)
const gridEl = ref(null)

const team = [
  { name: 'Daryna Deriy', role: 'Chairman of the Board', photo: '/images/people (1).jpg' },
  { name: 'Polina Snisarenko-Kulchytska', role: 'Curator of the Foundation', photo: '/images/people (2).jpg' },
  { name: 'Bohdan Kulchytsky', role: 'Executive Manager', photo: '/images/people (3).jpg' },
  { name: 'Mykhaylo Deriy', role: 'Operation Manager', photo: '/images/people (4).jpg' },
  { name: 'Ksenia Nikishina', role: 'Office Manager', photo: '/images/people (5).jpg' },
  { name: 'Anna Andriychuk', role: 'SMM-manager', photo: '/images/people (6).jpg' },
  { name: 'Anastasia Kovalchuk', role: 'Director', photo: '/images/people (7).jpg' },
  { name: 'Basil Gloo', role: 'Web Developer', photo: '/images/people (8).jpg' },
  { name: 'Lina Yakobchuk', role: 'Designer', photo: '/images/people (9).jpg' },
  { name: 'Anastasia Yevchenko', role: 'Translator', photo: '/images/people (10).jpg' },
  { name: 'Office Manager', role: 'Open vacancy', photo: '/images/people (11).jpg' },
  { name: 'SEO Specialist', role: 'Open vacancy', photo: '/images/people (12).jpg' }
]

onMounted(() => {
  // Animasi header
  gsap.from(sectionEl.value.querySelector('h2'), {
    scrollTrigger: { trigger: sectionEl.value, start: 'top 80%' },
    y: -30, opacity: 0, duration: 0.6, ease: 'power3.out'
  })

  gsap.from(sectionEl.value.querySelector('p'), {
    scrollTrigger: { trigger: sectionEl.value, start: 'top 80%' },
    y: -20, opacity: 0, duration: 0.6, delay: 0.2, ease: 'power3.out'
  })

  // Animasi grid (fade in + slide + scale)
  gsap.fromTo(
    gridEl.value.children,
    { opacity: 0, y: 50, scale: 0.9 },
    {
      opacity: 1, y: 0, scale: 1,
      duration: 0.8, stagger: 0.15,
      ease: 'back.out(1.7)',
      scrollTrigger: { trigger: gridEl.value, start: 'top 85%' }
    }
  )
})
</script>

<style lang="sass" scoped>

</style>
