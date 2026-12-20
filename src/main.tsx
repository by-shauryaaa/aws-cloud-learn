import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'katex/dist/katex.min.css'
import './index.css'
import App from './App.tsx'
import { ReaderProvider } from './lib/reader'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ReaderProvider>
      <App />
    </ReaderProvider>
  </StrictMode>,
)
