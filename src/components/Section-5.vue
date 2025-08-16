<template>
  <section class="citizens" ref="sectionEl">
    <div class="container">
      <div class="text-content">
        <h2>Socially Active <span>Citizens</span></h2>
        <p>
          We unite socially active citizens, artists, and influencers who dedicate their voices 
          and talents to support communities and inspire change.
        </p>
      </div>

      <div class="citizen-grid" ref="gridEl">
        <div v-for="(item, index) in citizens" :key="index" class="citizen-card">
          <div class="image-wrapper">
            <img :src="item.image" :alt="item.name" />
            <div class="overlay">
              <span class="role">{{ item.role }}</span>
            </div>
          </div>
          <h3>{{ item.name }}</h3>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import "@/assets/styles/Section-5.sass"
gsap.registerPlugin(ScrollTrigger)

const sectionEl = ref(null)
const gridEl = ref(null)

const citizens = [
  { name: 'Oleksiy Tritenko', role: 'Theater and film actor', image: '/images/people (20).jpg' },
  { name: 'Stanislav Boklan', role: "People's Artist of Ukraine", image: '/images/people (19).jpg' },
  { name: 'Alexander Rudinsky', role: 'Theater and film actor', image: '/images/people (18).jpg' },
  { name: 'Oksana Zhdanova', role: 'Theater and film actress', image: '/images/people (17).jpg' },
  { name: 'Natalka Denisenko', role: 'Theater and film actress', image: '/images/people (16).jpg' },
  { name: 'Maksym Samchyk', role: 'Theater and film actor', image: '/images/people (15).jpg' },
  { name: 'Kateryna Vyshneva', role: 'Theater and film actress', image: '/images/people (14).jpg' },
  { name: 'Irma Vitovska', role: 'Honored Actress of Ukraine', image: '/images/people (13).jpg' },
  { name: 'Igor Portyanko', role: 'Actor of theater and cinema', image: '/images/people (12).jpg' },
  { name: 'Dmytro Surzhikov', role: 'Honored Artist of Ukraine', image: '/images/people (11).jpg' },
  { name: 'Daria Barihashvili', role: 'Theater and film actress', image: '/images/people (10).jpg' },
  { name: 'Vera Kobzar', role: 'Theater and film actress', image: '/images/people (9).jpg' },
  { name: 'Andriy Fedynchyk', role: 'Theater and film actor', image: '/images/people (8).jpg' },
  { name: 'Anastasia Nesterenko', role: 'Theater and film actress', image: '/images/people (7).jpg' }
]

onMounted(() => {
  // Fade in text content
  gsap.from(sectionEl.value.querySelector('.text-content'), {
    scrollTrigger: { trigger: sectionEl.value, start: 'top 80%' },
    y: -30,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out'
  })

  // Fade in cards
  gsap.from(gridEl.value.children, {
    scrollTrigger: { trigger: gridEl.value, start: 'top 85%' },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out'
  })

  // Hover animation dengan GSAP
  const cards = gridEl.value.querySelectorAll('.citizen-card')
  cards.forEach(card => {
    const img = card.querySelector('img')
    const overlay = card.querySelector('.overlay')
    card.addEventListener('mouseenter', () => {
      gsap.to(card, { y: -10, boxShadow: '0 12px 28px rgba(0,0,0,0.15)', duration: 0.3, ease: 'power2.out' })
      gsap.to(img, { scale: 1.1, duration: 0.5, ease: 'power2.out' })
      gsap.to(overlay, { opacity: 1, duration: 0.3, ease: 'power2.out' })
    })
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { y: 0, boxShadow: '0 6px 18px rgba(0,0,0,0.08)', duration: 0.3, ease: 'power2.inOut' })
      gsap.to(img, { scale: 1, duration: 0.5, ease: 'power2.inOut' })
      gsap.to(overlay, { opacity: 0, duration: 0.3, ease: 'power2.inOut' })
    })
  })
})
</script>

<style lang="sass" scoped>

</style>
