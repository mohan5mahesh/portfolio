<script setup>
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import MetroMap from './components/MetroMap.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import ChallengesSection from './components/ChallengesSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ContactSection from './components/ContactSection.vue'
import { profile } from './data/content.js'
</script>

<template>
  <NavBar />
  <main>
    <HeroSection />
    <ServicesSection />
    <MetroMap />
    <ExperienceSection />
    <ProjectsSection />
    <ChallengesSection />
    <SkillsSection />
    <ContactSection />
  </main>
  <footer class="px-4 sm:px-[5vw] py-5 text-sm text-soft border-t border-line">
    <div class="wrap flex flex-wrap justify-between gap-2">
      <span>© Mohan M, Zoho Developer</span>
      <span class="flex flex-wrap gap-4"><a :href="profile.linkedin" target="_blank" rel="noopener" class="font-semibold">LinkedIn</a><a :href="profile.github" target="_blank" rel="noopener" class="font-semibold">GitHub</a><a href="#top" class="font-semibold">Back to top</a></span>
    </div>
  </footer>
</template>
