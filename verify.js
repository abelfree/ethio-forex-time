import fs from 'fs'
import path from 'path'

const requiredFiles = [
  'src/main.jsx',
  'src/App.jsx',
  'src/i18n.js',
  'src/index.css',
  'src/components/Header.jsx',
  'src/components/Navigation.jsx',
  'src/components/SessionCard.jsx',
  'src/pages/Dashboard.jsx',
  'src/pages/Settings.jsx',
  'src/pages/LearningHub.jsx',
  'src/store/appStore.js',
  'src/utils/forexData.js',
  'vite.config.js',
  'tailwind.config.js',
  'postcss.config.js',
  'index.html',
  'package.json',
]

console.log('Verifying project structure...\n')

let allGood = true
requiredFiles.forEach(file => {
  const exists = fs.existsSync(path.join(process.cwd(), file))
  const status = exists ? '✓' : '✗'
  console.log(`${status} ${file}`)
  if (!exists) allGood = false
})

console.log(allGood ? '\n✓ All files present!' : '\n✗ Some files missing')
console.log('\nReady to run: npm run dev')
