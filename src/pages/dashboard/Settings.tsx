import { motion } from "framer-motion";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Building, 
  Mail, 
  Key, 
  CreditCard,
  Upload,
  Copy,
  RefreshCw,
  Eye,
  EyeOff,
  Trash2,
  Crown,
  Zap
} from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";

const Settings = () => {
  const [showApiKey, setShowApiKey] = useState(false);
  const [companyInfo, setCompanyInfo] = useState({
    name: "Acme Corp",
    domain: "acme.com",
    email: "admin@acme.com"
  });

  const apiKeys = [
    {
      id: 1,
      name: "Production API Key",
      key: "fd_live_sk_1234567890abcdef",
      created: "2024-01-15",
      lastUsed: "2 hours ago"
    },
    {
      id: 2,
      name: "Development API Key",
      key: "fd_test_sk_abcdef1234567890",
      created: "2024-01-10",
      lastUsed: "1 day ago"
    }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <SidebarTrigger />
        <div>
          <motion.h1 
            className="text-3xl font-bold"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            Settings
          </motion.h1>
          <p className="text-muted-foreground mt-1">
            Manage your account, billing, and API configuration
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Company Profile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-2"
        >
          <Card className="glass border-white/10 shadow-premium">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Building className="h-5 w-5 text-primary" />
                <span>Company Profile</span>
              </CardTitle>
              <CardDescription>
                Update your company information and branding
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="company-name">Company Name</Label>
                  <Input 
                    id="company-name"
                    value={companyInfo.name}
                    onChange={(e) => setCompanyInfo(prev => ({ ...prev, name: e.target.value }))}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="company-domain">Domain</Label>
                  <Input 
                    id="company-domain"
                    value={companyInfo.domain}
                    onChange={(e) => setCompanyInfo(prev => ({ ...prev, domain: e.target.value }))}
                    className="mt-1"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="admin-email">Admin Email</Label>
                <div className="relative mt-1">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="admin-email"
                    type="email"
                    value={companyInfo.email}
                    onChange={(e) => setCompanyInfo(prev => ({ ...prev, email: e.target.value }))}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div>
                <Label>Company Logo</Label>
                <div className="mt-2 border-2 border-dashed border-border rounded-xl p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm font-medium mb-1">Upload your company logo</p>
                  <p className="text-xs text-muted-foreground">PNG, JPG up to 2MB</p>
                  <Button variant="outline" size="sm" className="mt-3">
                    Choose File
                  </Button>
                </div>
              </div>
              
              <Button>Save Changes</Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Subscription */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="glass border-white/10 shadow-premium">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CreditCard className="h-5 w-5 text-primary" />
                <span>Subscription</span>
              </CardTitle>
              <CardDescription>
                Current plan and billing information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto">
                  <Crown className="h-8 w-8 text-white" />
                </div>
                
                <div>
                  <h3 className="text-xl font-bold">Pro Plan</h3>
                  <p className="text-muted-foreground">$49/month</p>
                </div>
                
                <Badge className="bg-accent/10 text-accent border-accent/20">
                  Active
                </Badge>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Chatbots</span>
                    <span>3/5</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Monthly Queries</span>
                    <span>2,847/10,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Next Billing</span>
                    <span>Feb 15, 2024</span>
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-2">
                  <Button variant="outline" className="w-full">
                    <Zap className="h-4 w-4 mr-2" />
                    Upgrade Plan
                  </Button>
                  <Button variant="ghost" size="sm" className="w-full text-xs">
                    View Billing History
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* API Keys */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <Card className="glass border-white/10 shadow-premium">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center space-x-2">
                  <Key className="h-5 w-5 text-primary" />
                  <span>API Keys</span>
                </CardTitle>
                <CardDescription>
                  Manage your API keys for integrations
                </CardDescription>
              </div>
              <Button>
                <Key className="h-4 w-4 mr-2" />
                Generate New Key
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {apiKeys.map((apiKey, index) => (
                <motion.div
                  key={apiKey.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 border border-border rounded-xl hover:bg-muted/50 transition-smooth"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="font-medium">{apiKey.name}</h4>
                      <Badge variant="outline" className="text-xs">
                        {apiKey.name.includes('Production') ? 'Live' : 'Test'}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
                      <code className="bg-muted px-2 py-1 rounded text-xs font-mono">
                        {showApiKey ? apiKey.key : apiKey.key.substring(0, 16) + '...'}
                      </code>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => setShowApiKey(!showApiKey)}
                      >
                        {showApiKey ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                      </Button>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Created {apiKey.created} • Last used {apiKey.lastUsed}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => navigator.clipboard.writeText(apiKey.key)}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <RefreshCw className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-6 p-4 bg-muted/50 rounded-xl">
              <h4 className="font-medium mb-2">API Documentation</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Learn how to integrate FluentData AI into your applications
              </p>
              <Button variant="outline" size="sm">
                View Docs
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Danger Zone */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Card className="border-destructive/20 bg-destructive/5">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-destructive">
              <Trash2 className="h-5 w-5" />
              <span>Danger Zone</span>
            </CardTitle>
            <CardDescription>
              Irreversible actions that will affect your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-destructive">Delete Account</h4>
                <p className="text-sm text-muted-foreground">
                  Permanently delete your account and all data
                </p>
              </div>
              <Button variant="destructive" size="sm">
                Delete Account
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default Settings;