import { SidebarHeader, useSidebar } from "../ui/sidebar";
import { MenuSquare } from "lucide-react";

export default function SidebarHeaderComponent() {
  const { state } = useSidebar()

  return (
    <>
      <SidebarHeader>
          <div className="w-full p-2 h-14 border-b-2 flex items-center">
              <MenuSquare className="h-5 w-5 text-primary" />
              <h1 className={`mx-2 text-2xl font-bold block ${state === "expanded" ?  "md:block" : "md:hidden"}`}>Menu</h1>
          </div>
      </SidebarHeader>
    </>
  )
}