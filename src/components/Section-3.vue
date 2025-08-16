<template>
  <section class="we-help" ref="sectionEl">
    <div class="container">
      <div class="text-content">
        <h2>We Want to <span>Help</span></h2>
        <p>
          Our mission is to support shelters and organizations that dedicate
          their lives to rescuing, treating, and caring for animals in need.
          Together we make the impossible possible.
        </p>
      </div>
    </div>

    <!-- Cards Section -->
    <div class="help-cards" ref="cardsWrapper">
      <div
        v-for="(item, index) in helpItems"
        :key="index"
        class="help-card"
      >
        <h3>{{ item.title }}</h3>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import "@/assets/styles/Section-3.sass"
gsap.registerPlugin(ScrollTrigger)

const sectionEl = ref(null)
const cardsWrapper = ref(null)

const helpItems = [
  { title: 'Shelter of Victoria Bulbyna' },
  { title: 'City of faithful hearts' },
  { title: 'Shelter of Natalia Tymoshenko' },
  { title: 'Shelter of Jeanne Sass' },
  { title: 'Shelter of Victoria Bondarenko' },
  { title: 'Sterilization center' },
  { title: 'Zoo chance' },
  { title: 'Save lives' },
  { title: 'City Center for the Treatment of Animals' },
  { title: 'Society for the Protection of Animals in Sumy' },
  { title: 'The right to life' },
  { title: '4 paws' },
  { title: 'The kingdom of cats' },
  { title: 'Zvir' },
  { title: 'Mercy' },
  { title: 'Happy dog' },
  { title: 'Give me a paw, friend' },
  { title: 'Friend' },
  { title: 'Hope' },
  { title: 'We are for the right to life' },
  { title: 'Planeta' },
  { title: 'Second Life' },
  { title: 'Happy shore' },
  { title: 'Retrieverteam' },
  { title: 'Shelter of Irina Dobrolyubova' },
  { title: 'Matilda' },
  { title: 'Life' },
  { title: 'Second chance' },
  { title: 'SOS' },
  { title: 'Best friends' }
]

onMounted(() => {
  // Animasi text
  gsap.from(sectionEl.value.querySelector('.text-content'), {
    scrollTrigger: {
      trigger: sectionEl.value,
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out'
  })

  // Animasi card
  const cards = cardsWrapper.value.children
  gsap.fromTo(
    cards,
    { y: 40, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: cardsWrapper.value,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      }
    }
  )
})
</script>

<style lang="sass" scoped>

</style>
