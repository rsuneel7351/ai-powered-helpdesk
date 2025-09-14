import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  MessageSquare, 
  FileText, 
  TrendingUp, 
  Users,
  Bot,
  ArrowUpRight,
  Plus
} from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";

const Home = () => {
  const stats = [
    {
      title: "Total Queries",
      value: "2,847",
      change: "+12%",
      changeType: "positive" as const,
      icon: MessageSquare
    },
    {
      title: "Knowledge Sources",
      value: "8",
      change: "+2",
      changeType: "positive" as const,
      icon: FileText
    },
    {
      title: "Confidence Score",
      value: "94%",
      change: "+3%",
      changeType: "positive" as const,
      icon: TrendingUp
    },
    {
      title: "Active Users",
      value: "156",
      change: "+18%",
      changeType: "positive" as const,
      icon: Users
    }
  ];

  const recentQueries = [
    { question: "What is your return policy?", confidence: 98, timestamp: "2 minutes ago" },
    { question: "How do I reset my password?", confidence: 95, timestamp: "5 minutes ago" },
    { question: "What are your business hours?", confidence: 92, timestamp: "8 minutes ago" },
    { question: "Do you offer technical support?", confidence: 96, timestamp: "12 minutes ago" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <SidebarTrigger />
          <div>
            <motion.h1 
              className="text-3xl font-bold"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              Welcome back, Acme Corp 👋
            </motion.h1>
            <p className="text-muted-foreground mt-1">
              Here's what's happening with your AI assistant today
            </p>
          </div>
        </div>
        
        <Button className="group">
          <Plus className="h-4 w-4 mr-2" />
          Add Knowledge Source
          <ArrowUpRight className="h-4 w-4 ml-1 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Card className="glass border-white/10 hover:shadow-premium hover-lift transition-smooth">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">
                      {stat.title}
                    </p>
                    <div className="flex items-baseline space-x-2">
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <Badge 
                        variant="secondary" 
                        className="bg-accent/10 text-accent border-accent/20"
                      >
                        {stat.change}
                      </Badge>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center">
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Monthly Usage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="lg:col-span-2"
        >
          <Card className="glass border-white/10 shadow-premium">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bot className="h-5 w-5 text-primary" />
                <span>Monthly Usage</span>
              </CardTitle>
              <CardDescription>
                Query volume and performance over the last 30 days
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Queries Used</span>
                    <span className="text-sm text-muted-foreground">2,847 / 10,000</span>
                  </div>
                  <Progress value={28.47} className="h-2" />
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Success Rate</span>
                    <span className="text-sm text-muted-foreground">94%</span>
                  </div>
                  <Progress value={94} className="h-2" />
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Response Time</span>
                    <span className="text-sm text-muted-foreground">0.8s avg</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Queries */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Card className="glass border-white/10 shadow-premium">
            <CardHeader>
              <CardTitle>Recent Queries</CardTitle>
              <CardDescription>
                Latest questions from your users
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentQueries.map((query, index) => (
                  <div key={index} className="border-b border-border/50 last:border-0 pb-4 last:pb-0">
                    <p className="text-sm font-medium line-clamp-2 mb-2">
                      {query.question}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{query.timestamp}</span>
                      <Badge variant="outline" className="text-xs">
                        {query.confidence}% confidence
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
      >
        <Card className="glass border-white/10 shadow-premium">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common tasks to manage your AI assistant
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2">
                <FileText className="h-5 w-5 text-primary" />
                <div className="text-left">
                  <div className="font-medium">Upload Document</div>
                  <div className="text-xs text-muted-foreground">Add new knowledge source</div>
                </div>
              </Button>
              
              <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2">
                <Bot className="h-5 w-5 text-primary" />
                <div className="text-left">
                  <div className="font-medium">Test Chatbot</div>
                  <div className="text-xs text-muted-foreground">Preview AI responses</div>
                </div>
              </Button>
              
              <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <div className="text-left">
                  <div className="font-medium">View Analytics</div>
                  <div className="text-xs text-muted-foreground">Check performance metrics</div>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default Home;