<template>
  <footer class="site-footer" ref="footerEl">
    <div class="container">
      <div class="footer-grid" ref="gridEl">
        <!-- Logo -->
        <div class="footer-about footer-item">
          <img src="/images/animals.svg" alt="Charity Logo" class="logo" />
        </div>

        <!-- Contact Info -->
        <div class="footer-contact footer-item">
          <h3>Contact</h3>
          <ul>
            <li>Email: <a href="mailto:info@charity.org">info@charity.org</a></li>
            <li>Phone: <a href="tel:+1234567890">+1 (234) 567-890</a></li>
            <li>Address: 123 Charity Street, City, Country</li>
          </ul>
        </div>

        <!-- Social Media -->
        <div class="footer-social footer-item">
          <h3>Follow Us</h3>
          <div class="social-icons" ref="iconsEl">
            <a
              v-for="icon in icons"
              :key="icon.name"
              :href="icon.link"
              target="_blank"
              rel="noopener"
            >
              <img :src="icon.src" :alt="icon.name" class="social-icon" />
            </a>
          </div>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <p>© {{ new Date().getFullYear() }} Charity Organization. All rights reserved.</p>
    </div>
  </footer>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "@/assets/styles/Footer.sass"

gsap.registerPlugin(ScrollTrigger);

const icons = [
  { name: "YouTube", src: "/images/youtube.svg", link: "#" },
  { name: "Instagram", src: "/images/instagram.svg", link: "#" },
  { name: "Facebook", src: "/images/facebook.svg", link: "#" },
  { name: "Patreon", src: "/images/patreon.svg", link: "#" },
  { name: "Telegram", src: "/images/telegram.svg", link: "#" },
];

const footerEl = ref(null);
const gridEl = ref(null);
const iconsEl = ref(null);

onMounted(() => {
  // Fade-in footer
  gsap.from(footerEl.value, {
    scrollTrigger: {
      trigger: footerEl.value,
      start: "top 95%",
      toggleActions: "play none none reverse",
    },
    y: 40,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
  });

  // Stagger grid items
  gsap.from(gridEl.value.children, {
    scrollTrigger: {
      trigger: gridEl.value,
      start: "top 90%",
      toggleActions: "play none none reverse",
    },
    y: 20,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "power3.out",
  });

  // Hover animation for social icons
  const iconsImg = iconsEl.value.querySelectorAll("a img");
  iconsImg.forEach((icon) => {
    icon.addEventListener("mouseenter", () => {
      gsap.to(icon, { scale: 1.2, duration: 0.3, ease: "power2.out" });
    });
    icon.addEventListener("mouseleave", () => {
      gsap.to(icon, { scale: 1, duration: 0.3, ease: "power2.inOut" });
    });
  });
});
</script>

<style scoped lang="sass">

</style>
