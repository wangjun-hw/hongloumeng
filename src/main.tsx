import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import './styles/base.css'
import './styles/layout.css'
import './styles/search.css'
import './styles/home.css'
import './styles/chapters.css'
import './styles/characters.css'
import './styles/garden.css'
import './styles/poetry.css'
import './styles/history.css'
import './styles/literature.css'
import './styles/objects.css'
import './styles/film.css'
import './styles/refine.css'
import './styles/manual.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
