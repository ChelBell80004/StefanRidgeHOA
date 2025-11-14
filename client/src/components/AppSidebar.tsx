import { Home, Calendar, Users, FileText, MessageSquare, BookOpen, LogIn } from "lucide-react";
import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import neighborhoodSign from "@assets/image_1763149904249.png";

const menuItems = [
  { title: "Home", url: "/", icon: Home },
  { title: "About", url: "/about", icon: BookOpen },
  { title: "Events", url: "/events", icon: Calendar },
  { title: "Board Members", url: "/board", icon: Users },
  { title: "Documents", url: "/documents", icon: FileText },
  { title: "Contact Us", url: "/contact", icon: MessageSquare },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <img 
          src={neighborhoodSign} 
          alt="Stefan Ridge Neighborhood Sign" 
          className="w-full h-auto rounded-md"
        />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location === item.url}>
                    <Link href={item.url} data-testid={`link-${item.title.toLowerCase().replace(' ', '-')}`}>
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <Link href="/directory">
          <Button variant="outline" className="w-full" data-testid="button-login">
            <LogIn className="w-4 h-4 mr-2" />
            Resident Directory
          </Button>
        </Link>
      </SidebarFooter>
    </Sidebar>
  );
}
