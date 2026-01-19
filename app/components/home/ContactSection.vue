<template>
  <section id="contact" class="min-h-screen bg-cyber-black py-20 px-8 pl-20 lg:pl-48 flex flex-col justify-center relative overflow-hidden">
    <div class="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
    
    <div class="max-w-4xl relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div class="reveal-group">
          <h3 class="text-5xl md:text-7xl font-black text-white uppercase leading-none mb-8">
            <CyberReveal tag="span" animation="typewriter" :duration="0.8" :auto-trigger="false">
              Let's <span class="text-cyber-red">talk</span>.
            </CyberReveal>
          </h3>
          <p class="text-gray-400 font-mono text-lg mb-12">
            <CyberReveal tag="span" animation="typewriter" :duration="1" :auto-trigger="false">
              Available for freelance projects, collaborations, or just a digital handshake.
            </CyberReveal>
          </p>
          
          <div class="space-y-4">
            <a href="mailto:hello@example.com" class="group flex items-center gap-4 text-white hover:text-cyber-red transition-colors">
              <span class="w-12 h-[1px] bg-cyber-red/30 group-hover:w-16 transition-all" />
              <span class="font-mono uppercase tracking-widest">
                <CyberReveal tag="span" animation="typewriter" :duration="0.5" :auto-trigger="false">hello@example.com</CyberReveal>
              </span>
            </a>
            <div class="flex gap-6 pt-8">
              <a v-for="link in socials" :key="link.name" :href="link.url" class="text-gray-500 hover:text-white transition-colors uppercase text-xs tracking-tighter">
                <CyberReveal tag="span" animation="typewriter" :duration="0.4" :auto-trigger="false">[{{ link.name }}]</CyberReveal>
              </a>
            </div>
          </div>
        </div>

        <div class="reveal-group border border-cyber-red/20 p-8 bg-black/40 backdrop-blur-md relative">
          <div class="absolute -top-[1px] -left-[1px] w-4 h-4 border-t-2 border-l-2 border-cyber-red" />
          <div class="absolute -bottom-[1px] -right-[1px] w-4 h-4 border-b-2 border-r-2 border-cyber-red" />
          
          <form @submit.prevent class="space-y-6">
            <div class="space-y-2">
              <label class="block text-[10px] text-cyber-red/60 uppercase tracking-widest font-black">
                 <CyberReveal tag="span" animation="typewriter" :duration="0.3">IDENTIFIER</CyberReveal>
              </label>
              <input type="text" class="w-full bg-cyber-gray/20 border border-cyber-red/20 p-3 text-white font-mono focus:outline-none focus:border-cyber-red transition-colors" placeholder="NAME_OR_ALIAS">
            </div>
            <div class="space-y-2">
              <label class="block text-[10px] text-cyber-red/60 uppercase tracking-widest font-black">
                 <CyberReveal tag="span" animation="typewriter" :duration="0.3">FREQUENCY</CyberReveal>
              </label>
              <input type="email" class="w-full bg-cyber-gray/20 border border-cyber-red/20 p-3 text-white font-mono focus:outline-none focus:border-cyber-red transition-colors" placeholder="EMAIL_ADDRESS">
            </div>
            <div class="space-y-2">
              <label class="block text-[10px] text-cyber-red/60 uppercase tracking-widest font-black">
                 <CyberReveal tag="span" animation="typewriter" :duration="0.3">ENCODED_MESSAGE</CyberReveal>
              </label>
              <textarea rows="4" class="w-full bg-cyber-gray/20 border border-cyber-red/20 p-3 text-white font-mono focus:outline-none focus:border-cyber-red transition-colors" placeholder="YOUR_TRANSMISSION"></textarea>
            </div>
            <button type="submit" class="w-full bg-cyber-red text-black font-black uppercase py-4 tracking-widest hover:bg-white transition-colors">
              SEND_PACKET
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import CyberReveal from '~/components/cyberpunk/CyberReveal.vue';

const socials = [
  { name: "Github", url: "#" },
  { name: "LinkedIn", url: "#" },
  { name: "Twitter", url: "#" }
];
</script>

<style scoped>
.bg-grid {
  background-size: 40px 40px;
  background-image:
    linear-gradient(to right, rgba(255, 0, 60, 0.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 0, 60, 0.05) 1px, transparent 1px);
}
</style>
