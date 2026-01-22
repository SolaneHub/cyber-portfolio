import { onMounted, onUnmounted } from 'vue'
import { useUiStore, type Section } from '~/stores/ui'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function useSectionTracking(allowedIds?: string[]) {
  const uiStore = useUiStore()
  let triggers: ScrollTrigger[] = []

  onMounted(() => {
    gsap.registerPlugin(ScrollTrigger)

    const allSections: { id: string, type: Section }[] = [
      { id: 'about', type: 'ABOUT' },
      { id: 'projects', type: 'PROJECTS' },
      { id: 'passions', type: 'PASSIONS' },
      { id: 'contact', type: 'CONTACT' },
    ]

    const sections = allowedIds
      ? allSections.filter(s => allowedIds.includes(s.id))
      : allSections

    const initTracking = () => {
      const scroller = document.getElementById('main-content')
      if (!scroller) {
        setTimeout(initTracking, 100)
        return
      }

      sections.forEach(({ id, type }) => {
        const element = document.getElementById(id)
        if (element) {
          const trigger = ScrollTrigger.create({
            trigger: element,
            scroller: scroller,
            start: 'top 40%',
            end: 'bottom 40%',
            refreshPriority: -10,
            onToggle: (self) => {
              if (self.isActive) {
                uiStore.setActiveSection(type)
              }
            },
          })
          triggers.push(trigger)

          if (id === 'hero') {
            const heroVisTrigger = ScrollTrigger.create({
              trigger: element,
              scroller: scroller,
              start: 'top bottom',
              end: 'bottom top',
              onToggle: self => uiStore.setHeroVisible(self.isActive),
            })
            triggers.push(heroVisTrigger)
          }
        }
      })
    }

    initTracking()
  })

  onUnmounted(() => {
    triggers.forEach(t => t.kill())
    triggers = []
  })
}
