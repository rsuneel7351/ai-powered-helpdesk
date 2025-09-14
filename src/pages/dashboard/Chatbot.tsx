import { motion } from "framer-motion";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Bot, 
  Send,
  Copy,
  Palette,
  MessageSquare,
  Settings,
  Eye,
  Code,
  Download,
  Upload,
  Zap
} from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "bot",
      content: "Hello! I'm your AI assistant. I can help you with questions about our products, policies, and services. How can I assist you today?",
      timestamp: new Date()
    }
  ]);
  const [newMessage, setNewMessage] = useState("");
  const [showEmbedCode, setShowEmbedCode] = useState(false);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      type: "user" as const,
      content: newMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const botMessage = {
        id: messages.length + 2,
        type: "bot" as const,
        content: "I understand your question. Based on our knowledge base, here's what I found... [This is a simulated response]",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);

    setNewMessage("");
  };

  const embedCode = `<!-- FluentData AI Chatbot Widget -->
<script>
  window.FluentDataAI = {
    chatbotId: "your-chatbot-id",
    theme: {
      primaryColor: "#3b82f6",
      position: "bottom-right"
    }
  };
</script>
<script src="https://cdn.fluentdata.ai/widget.js" async></script>`;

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
              Chatbot Preview
            </motion.h1>
            <p className="text-muted-foreground mt-1">
              Test your AI assistant and customize its appearance
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <Dialog open={showEmbedCode} onOpenChange={setShowEmbedCode}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Code className="h-4 w-4 mr-2" />
                Embed Code
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Embed Your Chatbot</DialogTitle>
                <DialogDescription>
                  Copy this code and paste it into your website's HTML
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="bg-muted p-4 rounded-lg">
                  <pre className="text-sm overflow-x-auto">
                    <code>{embedCode}</code>
                  </pre>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => navigator.clipboard.writeText(embedCode)}>
                    <Copy className="h-4 w-4 mr-2" />
                    Copy Code
                  </Button>
                  <Button>
                    <Download className="h-4 w-4 mr-2" />
                    Download Widget
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          
          <Button>
            <Eye className="h-4 w-4 mr-2" />
            Preview Live
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chatbot Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-2"
        >
          <Card className="glass border-white/10 shadow-premium h-[600px] flex flex-col">
            <CardHeader className="flex-shrink-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                    <Bot className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <CardTitle>AI Assistant</CardTitle>
                    <CardDescription>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-accent rounded-full"></div>
                        <span>Online</span>
                      </div>
                    </CardDescription>
                  </div>
                </div>
                <Badge variant="outline" className="text-xs">
                  Preview Mode
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col">
              {/* Messages */}
              <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[80%] rounded-xl px-4 py-2 ${
                      message.type === 'user' 
                        ? 'bg-gradient-primary text-white' 
                        : 'bg-muted'
                    }`}>
                      <p className="text-sm">{message.content}</p>
                      <p className={`text-xs mt-1 ${
                        message.type === 'user' ? 'text-white/70' : 'text-muted-foreground'
                      }`}>
                        {message.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Message Input */}
              <div className="flex space-x-2">
                <Input
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1"
                />
                <Button onClick={handleSendMessage} size="sm">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Customization Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
        >
          {/* Branding */}
          <Card className="glass border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Palette className="h-5 w-5" />
                <span>Branding</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Brand Logo</Label>
                <div className="mt-2 border-2 border-dashed border-border rounded-lg p-4 text-center">
                  <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Upload your logo</p>
                  <Button variant="outline" size="sm" className="mt-2">
                    Choose File
                  </Button>
                </div>
              </div>
              
              <div>
                <Label htmlFor="primary-color">Primary Color</Label>
                <div className="flex items-center space-x-2 mt-2">
                  <div className="w-8 h-8 bg-gradient-primary rounded border"></div>
                  <Input id="primary-color" defaultValue="#3b82f6" className="flex-1" />
                </div>
              </div>
              
              <div>
                <Label htmlFor="welcome-message">Welcome Message</Label>
                <Textarea 
                  id="welcome-message"
                  placeholder="Hi! How can I help you today?"
                  defaultValue="Hello! I'm your AI assistant. I can help you with questions about our products, policies, and services. How can I assist you today?"
                  rows={3}
                  className="mt-2"
                />
              </div>
            </CardContent>
          </Card>

          {/* Widget Settings */}
          <Card className="glass border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="h-5 w-5" />
                <span>Widget Settings</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="position">Position</Label>
                <select id="position" className="w-full mt-2 p-2 border border-input rounded-md bg-background">
                  <option>Bottom Right</option>
                  <option>Bottom Left</option>
                  <option>Top Right</option>
                  <option>Top Left</option>
                </select>
              </div>
              
              <div>
                <Label htmlFor="bubble-icon">Chat Bubble Icon</Label>
                <div className="grid grid-cols-4 gap-2 mt-2">
                  <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                    <MessageSquare className="h-5 w-5 text-white" />
                  </div>
                  <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                    <Bot className="h-5 w-5 text-white" />
                  </div>
                  <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                    <Zap className="h-5 w-5 text-white" />
                  </div>
                  <div className="w-10 h-10 bg-muted border-2 border-dashed border-border rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                    <Upload className="h-4 w-4 text-muted-foreground" />
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <Label>Show Online Status</Label>
                <input type="checkbox" defaultChecked className="rounded" />
              </div>
              
              <div className="flex items-center justify-between">
                <Label>Enable Sound</Label>
                <input type="checkbox" defaultChecked className="rounded" />
              </div>
            </CardContent>
          </Card>

          <Button className="w-full">
            <Settings className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default Chatbot;