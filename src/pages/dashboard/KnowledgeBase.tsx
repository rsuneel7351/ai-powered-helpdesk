import { motion } from "framer-motion";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  FileText, 
  Globe, 
  Upload, 
  Plus,
  MoreHorizontal,
  CheckCircle,
  Clock,
  AlertCircle,
  Trash2,
  RefreshCw,
  Link as LinkIcon,
  Edit
} from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";

const KnowledgeBase = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const knowledgeSources = [
    {
      id: 1,
      name: "Company Handbook.pdf",
      type: "PDF",
      status: "processed",
      size: "2.4 MB",
      lastUpdated: "2 hours ago",
      chunks: 124
    },
    {
      id: 2,
      name: "Product Documentation",
      type: "Website",
      status: "processing",
      size: "45 pages",
      lastUpdated: "5 minutes ago",
      chunks: 67
    },
    {
      id: 3,
      name: "FAQ Database.docx",
      type: "DOCX",
      status: "processed",
      size: "850 KB",
      lastUpdated: "1 day ago",
      chunks: 89
    },
    {
      id: 4,
      name: "Support Articles",
      type: "HTML",
      status: "error",
      size: "1.2 MB",
      lastUpdated: "3 days ago",
      chunks: 0
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "processed":
        return <CheckCircle className="h-4 w-4 text-accent" />;
      case "processing":
        return <Clock className="h-4 w-4 text-primary" />;
      case "error":
        return <AlertCircle className="h-4 w-4 text-destructive" />;
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      processed: "bg-accent/10 text-accent border-accent/20",
      processing: "bg-primary/10 text-primary border-primary/20",
      error: "bg-destructive/10 text-destructive border-destructive/20"
    };
    
    return (
      <Badge variant="outline" className={variants[status as keyof typeof variants]}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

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
              Knowledge Base
            </motion.h1>
            <p className="text-muted-foreground mt-1">
              Manage your AI's knowledge sources and training data
            </p>
          </div>
        </div>
        
        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
          <DialogTrigger asChild>
            <Button className="group">
              <Plus className="h-4 w-4 mr-2" />
              Add Knowledge Source
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Add Knowledge Source</DialogTitle>
              <DialogDescription>
                Choose how you'd like to add knowledge to your AI assistant
              </DialogDescription>
            </DialogHeader>
            
            <Tabs defaultValue="upload" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="upload">Upload File</TabsTrigger>
                <TabsTrigger value="website">Website</TabsTrigger>
                <TabsTrigger value="html">HTML</TabsTrigger>
                <TabsTrigger value="manual">Manual</TabsTrigger>
              </TabsList>
              
              <TabsContent value="upload" className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-lg font-medium mb-2">Drop files here or click to upload</p>
                  <p className="text-sm text-muted-foreground">Supports PDF, DOCX, TXT files up to 10MB</p>
                  <Button variant="outline" className="mt-4">
                    Choose Files
                  </Button>
                </div>
              </TabsContent>
              
              <TabsContent value="website" className="space-y-4">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="website-url">Website URL</Label>
                    <div className="relative mt-1">
                      <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="website-url"
                        placeholder="https://example.com"
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="crawl-depth">Crawl Depth</Label>
                    <Input
                      id="crawl-depth"
                      type="number"
                      placeholder="3"
                      defaultValue="2"
                      className="mt-1"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      How many levels deep to crawl from the main URL
                    </p>
                  </div>
                  <Button className="w-full">
                    <LinkIcon className="h-4 w-4 mr-2" />
                    Import Website
                  </Button>
                </div>
              </TabsContent>
              
              <TabsContent value="html" className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-lg font-medium mb-2">Upload HTML Files</p>
                  <p className="text-sm text-muted-foreground">Upload individual HTML files or ZIP archives</p>
                  <Button variant="outline" className="mt-4">
                    Choose HTML Files
                  </Button>
                </div>
              </TabsContent>
              
              <TabsContent value="manual" className="space-y-4">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="faq-question">Question</Label>
                    <Input
                      id="faq-question"
                      placeholder="What is your return policy?"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="faq-answer">Answer</Label>
                    <Textarea
                      id="faq-answer"
                      placeholder="Our return policy allows..."
                      rows={4}
                      className="mt-1"
                    />
                  </div>
                  <Button className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Add FAQ Entry
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Card className="glass border-white/10">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <FileText className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold">8</p>
                  <p className="text-sm text-muted-foreground">Total Sources</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="glass border-white/10">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <CheckCircle className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold">280</p>
                  <p className="text-sm text-muted-foreground">Knowledge Chunks</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card className="glass border-white/10">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <RefreshCw className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold">1</p>
                  <p className="text-sm text-muted-foreground">Processing</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Knowledge Sources List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Card className="glass border-white/10 shadow-premium">
          <CardHeader>
            <CardTitle>Your Knowledge Sources</CardTitle>
            <CardDescription>
              All documents, websites, and content that train your AI assistant
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {knowledgeSources.map((source, index) => (
                <motion.div
                  key={source.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 border border-border rounded-xl hover:bg-muted/50 transition-smooth"
                >
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                      {source.type === "PDF" && <FileText className="h-5 w-5" />}
                      {source.type === "Website" && <Globe className="h-5 w-5" />}
                      {source.type === "DOCX" && <FileText className="h-5 w-5" />}
                      {source.type === "HTML" && <FileText className="h-5 w-5" />}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <h4 className="font-medium">{source.name}</h4>
                        {getStatusIcon(source.status)}
                        {getStatusBadge(source.status)}
                      </div>
                      <div className="flex items-center space-x-4 mt-1 text-sm text-muted-foreground">
                        <span>{source.type}</span>
                        <span>•</span>
                        <span>{source.size}</span>
                        <span>•</span>
                        <span>{source.chunks} chunks</span>
                        <span>•</span>
                        <span>Updated {source.lastUpdated}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <RefreshCw className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default KnowledgeBase;