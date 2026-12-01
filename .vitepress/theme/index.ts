import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './styles/design-tokens.css'

import Layout from './Layout.vue'
import HomeWorkbench from './components/HomeWorkbench.vue'
import BrandDirectory from './components/BrandDirectory.vue'
import CompareStudio from './components/CompareStudio.vue'
import PricingLeaderboard from './components/PricingLeaderboard.vue'
import DecisionToolbox from './components/DecisionToolbox.vue'
import NetworkLabReport from './components/NetworkLabReport.vue'
import ClientMatrix from './components/ClientMatrix.vue'
import AffiliateCta from './components/AffiliateCta.vue'
import PagefindSearch from './components/PagefindSearch.vue'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('HomeWorkbench', HomeWorkbench)
    app.component('BrandDirectory', BrandDirectory)
    app.component('CompareStudio', CompareStudio)
    app.component('PricingLeaderboard', PricingLeaderboard)
    app.component('DecisionToolbox', DecisionToolbox)
    app.component('NetworkLabReport', NetworkLabReport)
    app.component('ClientMatrix', ClientMatrix)
    app.component('AffiliateCta', AffiliateCta)
    app.component('PagefindSearch', PagefindSearch)
  }
} satisfies Theme
