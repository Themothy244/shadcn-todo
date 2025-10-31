import './App.css'
import StickyBanner from './components/StickyBanner'
import { SidebarProvider } from "@/components/ui/sidebar"
import { SidebarApp } from './components/SidebarApp'

function App({ children }: { children?: React.ReactNode }) {

  return (
    <SidebarProvider>
      <SidebarApp />
      <StickyBanner />
      <main>
        {children}
      </main>
    </SidebarProvider>
  )
}

export default App
