import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import StickyBanner from './components/StickyBanner'
import { SidebarProvider } from "@/components/ui/sidebar"
import { SidebarApp } from './components/SidebarApp'
import TaskPage from './pages/TaskPage';
import CalendarPage from './pages/CalendarPage';

function App() {
  return (
    <Router>
      <SidebarProvider>
        <SidebarApp />
        <div className='w-full'>
          <StickyBanner />
          <main>
            <Routes>
              <Route path="/" element={<TaskPage />} />
              <Route path="/calendar" element={<CalendarPage />} />
            </Routes>
          </main>
        </div>
      </SidebarProvider>
    </Router>
  )
}

export default App
