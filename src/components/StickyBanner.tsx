import { SidebarTrigger } from "./ui/sidebar";

function StickyBanner(){
    return(
        <div className="w-full max-h-16  p-4 border-b-2 sticky flex items-center">
            <SidebarTrigger />
            <h1 className="text-3xl font-bold mx-4">To-Do List</h1>
        </div>
    )
}

export default StickyBanner;