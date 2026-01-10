import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { TaskManagerProvider } from './context/TaskManagerContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TaskManagerProvider>
      <App />
    </TaskManagerProvider>
  </StrictMode>,
)
