import DefaultTheme from 'vitepress/theme'
// import AgarUI from '@agarwoodchen/agar-ui'
// import '@agarwoodchen/agar-ui/style.css'
import AgarUI from '../../../../agar-ui/storehouse/index.js'
import '../../../../agar-ui/storehouse/theme/src/index.scss'
import BlackBox from './components/BlackBox.vue'


export default {
  ...DefaultTheme,
  enhanceApp({ app }) {
    // ✅ 注册你自己的组件库
    app.use(AgarUI)
    app.component('BlackBox', BlackBox)
  }
}
