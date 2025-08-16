<template>
  <section class="partners" ref="sectionEl">
    <div class="container">
      <h2>Our <span>Partners</span></h2>
      <p>We are proud to collaborate with organizations and companies who support our mission.</p>

      <div class="partner-logos" ref="logosEl">
        <div v-for="(partner, index) in partners" :key="index" class="partner-card">
          <img :src="partner.logo" alt="partner logo" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "@/assets/styles/Section-6.sass"

gsap.registerPlugin(ScrollTrigger);

const sectionEl = ref(null);
const logosEl = ref(null);

const partners = [
  { logo: "/images/patner (1).png" },
  { logo: "/images/patner (2).png" },
  { logo: "/images/patner (3).png" },
  { logo: "/images/patner (4).png" },
  { logo: "/images/patner (5).png" },
  { logo: "/images/patner (6).png" },
];

onMounted(() => {
  // Title & description animation
  gsap.from(sectionEl.value.querySelectorAll("h2, p"), {
    scrollTrigger: {
      trigger: sectionEl.value,
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    y: -20,
    opacity: 0,
    duration: 0.6,
    stagger: 0.2,
    ease: "power3.out",
  });

  // Partner logos animation (scale in)
  gsap.from(logosEl.value.children, {
    scrollTrigger: {
      trigger: logosEl.value,
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
    scale: 0.8,
    opacity: 0,
    duration: 0.6,
    stagger: 0.15,
    ease: "back.out(1.7)",
  });

  // Hover animation for partner-card with GSAP
  const cards = logosEl.value.querySelectorAll(".partner-card");
  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      gsap.to(card, { y: -5, scale: 1.05, duration: 0.3, ease: "power2.out" });
      gsap.to(card.querySelector("img"), { filter: "grayscale(0%)", duration: 0.3 });
    });
    card.addEventListener("mouseleave", () => {
      gsap.to(card, { y: 0, scale: 1, duration: 0.3, ease: "power2.inOut" });
      gsap.to(card.querySelector("img"), { filter: "grayscale(100%)", duration: 0.3 });
    });
  });
});
</script>

<style lang="sass" scoped>

</style>
