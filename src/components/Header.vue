<!-- index.vue -->
<template>
  <header class="header" ref="headerEl">
    <div class="animated-bg"></div>
    <div class="overlay-shapes"></div>

    <div class="container">
      <!-- Logo + Title -->
      <div class="logo"> 
        <img src="/images/cat.svg" alt="Logo ISA" class="logo-img" />
        <div class="title">
          <h1><span>I</span>nnovative <span>S</span>olutions for <span>A</span>nimals</h1>
          <p>Charity Organization</p>
        </div>
      </div>

      <!-- Social Icons -->
      <div class="social">
        <a v-for="icon in icons" :key="icon.name" :href="icon.link" target="_blank" class="social-icon">
          <img :src="icon.src" :alt="icon.name" />
        </a>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import "@/assets/styles/Header.sass"

const icons = [
  { name: "YouTube", src: "/images/youtube.svg", link: "#" },
  { name: "Instagram", src: "/images/instagram.svg", link: "#" },
  { name: "Facebook", src: "/images/facebook.svg", link: "#" },
  { name: "Patreon", src: "/images/patreon.svg", link: "#" },
  { name: "Telegram", src: "/images/telegram.svg", link: "#" },
];

const headerEl = ref(null)

onMounted(() => {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

  // Logo bounce
  tl.from('.logo-img', { scale: 0, opacity: 0, duration: 1, ease: 'back.out(1.7)' })
    .to('.logo-img', { y: -10, repeat: -1, yoyo: true, duration: 2, ease: "sine.inOut" }, "+=0.5")

  // Title reveal
  tl.from('.title h1 span', {
    y: 80,
    opacity: 0,
    stagger: 0.15, // 
    duration: 0.1,
    ease: "back.out(1.7)"
  }, "-=0.5")
  .from('.title p', { y: 20, opacity: 0, duration: 0.6 }, "-=0.3")

  // Social icons
  tl.from('.social-icon', {
    opacity: 0,
    scale: 0.5,
    stagger: 0.15,
    duration: 0.5,
    ease: "back.out(2)"
  }, "-=0.2")

  // Parallax mouse effect
  document.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX / window.innerWidth - 0.5) * 20
    const moveY = (e.clientY / window.innerHeight - 0.5) * 20
    gsap.to('.logo-img', { x: moveX, y: moveY, duration: 1 })
  })
})
</script>
