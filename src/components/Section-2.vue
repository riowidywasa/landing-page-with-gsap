<template>
  <section class="our-projects" ref="sectionEl">
    <div class="container">
      <h2>Our <span>Projects</span></h2>
      <p class="subtitle">We dedicate our work to making life better for animals in need.</p>

      <!-- Grid Projects -->
      <div class="projects-grid" ref="cardsWrapper">
        <div v-for="(project, index) in projects" :key="index" class="project-card">
          <div class="content">
            <h3>{{ project.title }}</h3>
            <p>{{ project.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import "@/assets/styles/Section-2.sass"
gsap.registerPlugin(ScrollTrigger)

const projects = ref([
  {
    title: 'Emergency Aid. WAR 2022.',
    description: 'Providing food and medicine to shelters and animals which lost their homes and families due to the war.'
  },
  {
    title: 'Non-commercial Feed Line',
    description: 'Construction of industrial production base where food for shelters will be produced on a free basis.'
  },
  {
    title: 'Education and Control',
    description: 'Lectures on communication, organisation and coordination of processes, control over the use of aid.'
  }
])

const sectionEl = ref(null)
const cardsWrapper = ref(null)

onMounted(async () => {
  await nextTick()
  const cards = cardsWrapper.value.children

  // Animasi muncul saat scroll
  gsap.from(cards, {
    scrollTrigger: {
      trigger: sectionEl.value,
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    },
    opacity: 0,
    y: 60,
    scale: 0.9,
    duration: 0.9,
    stagger: 0.25,
    ease: 'power3.out'
  })

  // Hover dan tilt interaktif
  Array.from(cards).forEach(card => {
    let hoverAnim = null

    card.addEventListener("mouseenter", () => {
      hoverAnim = gsap.to(card, {
        y: -10,
        scale: 1.03,
        boxShadow: "0 12px 32px rgba(0,0,0,0.15)",
        ease: "power3.out",
        duration: 0.4
      })
    })

    card.addEventListener("mouseleave", () => {
      if (hoverAnim) hoverAnim.reverse()
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.5,
        ease: "power3.out"
      })
    })

    card.addEventListener("mousemove", (e) => {
      const bounds = card.getBoundingClientRect()
      const x = e.clientX - bounds.left
      const y = e.clientY - bounds.top
      const rotateX = ((y / bounds.height) - 0.5) * 10
      const rotateY = ((x / bounds.width) - 0.5) * 10
      gsap.to(card, {
        rotateX: -rotateX,
        rotateY: rotateY,
        transformPerspective: 600,
        ease: "power2.out",
        duration: 0.3
      })
    })
  })
})
</script>

<style lang="sass" scoped>

</style>