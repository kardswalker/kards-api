import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import ApiBadge from './components/ApiBadge.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ApiBadge', ApiBadge)
  }
} satisfies Theme
