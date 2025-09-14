import { useState } from "react";
import { 
  Home, 
  FileText, 
  Bot, 
  BarChart3, 
  Settings, 
  LogOut,
  ChevronRight,
  Building
} from "lucide-react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const items = [
  { title: "Home", url: "/dashboard", icon: Home },
  { title: "Knowledge Base", url: "/dashboard/knowledge-base", icon: FileText },
  { title: "Chatbot", url: "/dashboard/chatbot", icon: Bot },
  { title: "Analytics", url: "/dashboard/analytics", icon: BarChart3 },
  { title: "Settings", url: "/dashboard/settings", icon: Settings },
];

export function AppSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;

  const isActive = (path: string) => {
    if (path === "/dashboard") {
      return currentPath === path;
    }
    return currentPath.startsWith(path);
  };

  const getNavCls = (path: string) => {
    return isActive(path) 
      ? "bg-primary/10 text-primary font-medium border-r-2 border-primary" 
      : "hover:bg-muted/50 text-muted-foreground hover:text-foreground";
  };

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <Sidebar className="border-r border-border/50 w-64">
      {/* Header */}
      <SidebarHeader className="border-b border-border/50 p-4">
        <motion.div 
          className="flex items-center space-x-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
            <Bot className="h-4 w-4 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-bold bg-gradient-primary bg-clip-text text-transparent truncate">
              FluentData AI
            </h2>
            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
              <Building className="h-3 w-3" />
              <span className="truncate">Acme Corp</span>
            </div>
          </div>
        </motion.div>
      </SidebarHeader>

      <SidebarContent className="p-2">
        <SidebarGroup>
          <SidebarGroupLabel className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Dashboard
          </SidebarGroupLabel>
          
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {items.map((item, index) => (
                <SidebarMenuItem key={item.title}>
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <SidebarMenuButton asChild className="h-11">
                      <NavLink 
                        to={item.url} 
                        className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-200 ${getNavCls(item.url)} group`}
                      >
                        <item.icon className={`h-5 w-5 flex-shrink-0 ${
                          isActive(item.url) ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'
                        }`} />
                        <span className="flex-1 truncate">{item.title}</span>
                        {isActive(item.url) && (
                          <ChevronRight className="h-4 w-4 text-primary" />
                        )}
                      </NavLink>
                    </SidebarMenuButton>
                  </motion.div>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter className="border-t border-border/50 p-2">
        <div className="space-y-2">
          {/* User Profile */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
          >
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-gradient-primary text-white text-xs font-medium">
                AC
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">John Doe</p>
              <p className="text-xs text-muted-foreground truncate">admin@acme.com</p>
            </div>
          </motion.div>

          {/* Logout Button */}
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="w-full justify-start h-10 text-muted-foreground hover:text-foreground"
          >
            <LogOut className="h-4 w-4 flex-shrink-0" />
            <span className="ml-3">Sign Out</span>
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}