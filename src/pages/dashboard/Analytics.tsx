import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  BarChart3, 
  TrendingUp, 
  MessageSquare,
  Clock,
  Users,
  Target,
  Download,
  Calendar,
  ArrowUp,
  ArrowDown
} from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from "recharts";

const Analytics = () => {
  const queryData = [
    { date: "Jan 1", queries: 120, successful: 114 },
    { date: "Jan 2", queries: 132, successful: 125 },
    { date: "Jan 3", queries: 101, successful: 98 },
    { date: "Jan 4", queries: 134, successful: 128 },
    { date: "Jan 5", queries: 90, successful: 85 },
    { date: "Jan 6", queries: 230, successful: 220 },
    { date: "Jan 7", queries: 210, successful: 198 }
  ];

  const confidenceData = [
    { name: "High (90-100%)", value: 65, color: "#22c55e" },
    { name: "Medium (70-89%)", value: 25, color: "#3b82f6" },
    { name: "Low (50-69%)", value: 8, color: "#f59e0b" },
    { name: "Very Low (<50%)", value: 2, color: "#ef4444" }
  ];

  const topQueries = [
    { question: "What is your return policy?", count: 89, trend: "up" },
    { question: "How do I reset my password?", count: 67, trend: "up" },
    { question: "What are your business hours?", count: 54, trend: "down" },
    { question: "Do you offer technical support?", count: 43, trend: "up" },
    { question: "How to cancel my subscription?", count: 38, trend: "up" }
  ];

  const metrics = [
    {
      title: "Total Queries",
      value: "2,847",
      change: "+12%",
      changeType: "positive" as const,
      icon: MessageSquare
    },
    {
      title: "Success Rate",
      value: "94.2%",
      change: "+2.1%",
      changeType: "positive" as const,
      icon: Target
    },
    {
      title: "Avg Response Time",
      value: "0.8s",
      change: "-0.2s",
      changeType: "positive" as const,
      icon: Clock
    },
    {
      title: "Active Users",
      value: "156",
      change: "+18%",
      changeType: "positive" as const,
      icon: Users
    }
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
              Analytics & Insights
            </motion.h1>
            <p className="text-muted-foreground mt-1">
              Track your AI assistant's performance and user interactions
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            <Calendar className="h-4 w-4 mr-2" />
            Last 30 Days
          </Button>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Card className="glass border-white/10 hover:shadow-premium hover-lift transition-smooth">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">
                      {metric.title}
                    </p>
                    <div className="flex items-baseline space-x-2">
                      <p className="text-2xl font-bold">{metric.value}</p>
                      <div className={`flex items-center space-x-1 ${
                        metric.changeType === 'positive' ? 'text-accent' : 'text-destructive'
                      }`}>
                        {metric.changeType === 'positive' ? (
                          <ArrowUp className="h-3 w-3" />
                        ) : (
                          <ArrowDown className="h-3 w-3" />
                        )}
                        <span className="text-xs font-medium">{metric.change}</span>
                      </div>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center">
                    <metric.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Query Trends */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="lg:col-span-2"
        >
          <Card className="glass border-white/10 shadow-premium">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                <span>Query Trends</span>
              </CardTitle>
              <CardDescription>
                Daily query volume and success rate over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={queryData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.3} />
                    <XAxis dataKey="date" stroke="#64748b" fontSize={12} />
                    <YAxis stroke="#64748b" fontSize={12} />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="queries" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                      name="Total Queries"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="successful" 
                      stroke="#22c55e" 
                      strokeWidth={2}
                      dot={{ fill: '#22c55e', strokeWidth: 2, r: 4 }}
                      name="Successful"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Confidence Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Card className="glass border-white/10 shadow-premium">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <span>Confidence Score</span>
              </CardTitle>
              <CardDescription>
                Distribution of AI confidence levels
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={confidenceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {confidenceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 mt-4">
                {confidenceData.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      />
                      <span>{item.name}</span>
                    </div>
                    <span className="font-medium">{item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Top Queries */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
      >
        <Card className="glass border-white/10 shadow-premium">
          <CardHeader>
            <CardTitle>Most Asked Questions</CardTitle>
            <CardDescription>
              The most frequently asked questions and their trends
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topQueries.map((query, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-border rounded-xl hover:bg-muted/50 transition-smooth">
                  <div className="flex-1">
                    <p className="font-medium">{query.question}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Asked {query.count} times this month
                    </p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge variant="outline" className="text-xs">
                      {query.count}
                    </Badge>
                    <div className={`flex items-center space-x-1 ${
                      query.trend === 'up' ? 'text-accent' : 'text-destructive'
                    }`}>
                      {query.trend === 'up' ? (
                        <ArrowUp className="h-3 w-3" />
                      ) : (
                        <ArrowDown className="h-3 w-3" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default Analytics;