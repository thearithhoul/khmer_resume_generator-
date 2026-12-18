import { reactive, watch } from 'vue'

const KEY = 'resume-data'
const defaults = () => ({
  fullName: 'Sok Dara',
  title: 'Frontend Developer',
  email: 'sokdara@example.com',
  phone: '+855 12 345 678',
  address: 'Phnom Penh, Cambodia',
  summary: 'Passionate developer who builds clean, accessible web apps.',
  experience: [{ company: 'Angkor Tech', role: 'Developer', start: '2022', end: 'Present', details: 'Built Vue.js apps for local clients.' }],
  education: [{ school: 'Royal University of Phnom Penh', degree: 'B.Sc. Computer Science', start: '2018', end: '2022' }],
  skills: 'Vue.js, JavaScript, CSS, Git',
})

const state = reactive(JSON.parse(localStorage.getItem(KEY) || 'null') || defaults())
watch(state, v => localStorage.setItem(KEY, JSON.stringify(v)), { deep: true })

export function useResume() {
  return {
    resume: state,
    reset: () => Object.assign(state, defaults()),
    addExperience: () => state.experience.push({ company: '', role: '', start: '', end: '', details: '' }),
    addEducation: () => state.education.push({ school: '', degree: '', start: '', end: '' }),
  }
}
