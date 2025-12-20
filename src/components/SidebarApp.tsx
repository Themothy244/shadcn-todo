import { Link } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar
} from "@/components/ui/sidebar"
import { ListCheck, CalendarDays, CalendarArrowDown, CalendarClock, MenuSquare} from "lucide-react"

const tabs = [
    {
        title: "Task list",
        url: "/",
        icon: ListCheck,
    },
    {
        title: "Calendar",
        url: "/calendar",
        icon: CalendarDays,
    },
    {
        title: "Today",
        url: "#",
        icon: CalendarArrowDown,
    },
    {
        title: "Due",
        url: "#",
        icon: CalendarClock,
    },
]

export function SidebarApp() {
    const { state } = useSidebar();

    return(
        <Sidebar>
            <SidebarHeader>
                <div className="w-full p-2 h-14 border-b-2 flex items-center">
                    <MenuSquare className="h-5 w-5 text-primary" />
                    
                    <h1 className={`mx-2 text-2xl font-bold block ${state === "expanded" ?  "md:block" : "md:hidden"}`}>Menu</h1>
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Tabs</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {tabs.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild>
                                        <Link to={item.url}>
                                            <item.icon />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
                <SidebarGroup>
                    <SidebarGroupLabel>Tags</SidebarGroupLabel>
                    <SidebarGroupContent>
                        
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter />
        </Sidebar>
    )
}
