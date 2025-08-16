<template>
  <section class="we-are" ref="sectionEl">
    <div class="bg-shape"></div>
    <div class="container glass-card">
      
      <!-- Text -->
      <div class="content">
        <h2><span>We</span> are</h2>
        <p class="intro">
          team of like-minded people, socially active companies, media personalities, volunteers who help low-income shelters and foster carers to support homeless animals.
        </p>

        <h3>Our <span>primary</span> goal</h3>
        <p class="goal">
          is to provide animals with the most necessary things – food, medicine, and urgent needs for the livelihood of shelters. We believe in our power and the power of conscious citizens who care about the environment and their health, who understand the importance of helping each other, especially our little friends.
        </p>

        <p class="extended">
          Growth begins with your care for your loved ones. Animals are one of the closest creatures to humans who remain with us throughout our lives. We all know the healing power of warmth, grace, and big loving eyes.
        </p>

        <blockquote>
          “Animals need to have friends. Just like humans.”
          <span>- James Herriot, All Creatures Great and Small</span>
        </blockquote>

        <p class="closing">
          Who else if not we should support our younger brothers, especially in difficult times? <span>Let's be friends!</span>
        </p>
      </div>

      <!-- Video -->
      <div class="video-wrapper" ref="videoEl">
        <iframe 
          src="https://www.youtube.com/embed/5Wk1rp99B7o" 
          title="Charity Video"
          frameborder="0"
          allowfullscreen>
        </iframe>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import "@/assets/styles/Section-1.sass"
gsap.registerPlugin(ScrollTrigger)

const sectionEl = ref(null)
const videoEl = ref(null)

onMounted(() => {
  // Animate text
  gsap.from(sectionEl.value.querySelectorAll('.content > *'), {
    scrollTrigger: {
      trigger: sectionEl.value,
      start: 'top 75%',
      toggleActions: 'play none none reverse'
    },
    opacity: 0,
    y: 30,
    duration: 0.9,
    stagger: 0.25,
    ease: 'power3.out'
  })

  // Animate video
  gsap.from(videoEl.value, {
    scrollTrigger: {
      trigger: videoEl.value,
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    },
    opacity: 0,
    scale: 0.9,
    duration: 1,
    ease: 'power2.out'
  })

  // Background floating
  gsap.to(sectionEl.value.querySelector('.bg-shape'), {
    scrollTrigger: {
      trigger: sectionEl.value,
      start: 'top bottom',
      scrub: true
    },
    y: 120,
    ease: 'none'
  })
})
</script>

<style lang="sass" scoped>

</style>
