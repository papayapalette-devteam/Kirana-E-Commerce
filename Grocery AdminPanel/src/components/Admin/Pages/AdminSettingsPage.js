import { useState } from "react";
import {
  Store,
  Bell,
  Shield,
  Palette,
  Globe,
  Mail,
  Save,
  User,
  Camera,
  Loader2,
  Sparkles,
  Eye,
  EyeOff,
  Key,
  Plus,
  Trash2,
  Check,
  Zap,
  XCircle,
  CheckCircle2,
  Languages,
} from "lucide-react";
import { useLocalization, countries } from "../../../context/LocalizationContext";
import { useToast } from "../hooks/use-toast";
import { useTranslation } from "react-i18next";
import { languages as i18nLanguages } from "../../../i18n/index";
import { Button } from "../../../UI/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../../UI/card";
import { Label } from "../../../UI/label";
import { Input } from "../../../UI/input";
import { Textarea } from "../../../UI/textarea";
import { Switch } from "../../../UI/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../UI/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../UI/select";
import { Separator } from "../../../UI/separator";
import { Badge } from "../../../UI/badge";


// ✅ Removed interface and used normal JS array
const defaultProviders = [
  {
    id: "openai",
    name: "OpenAI",
    apiKey: "",
    type: "both",
    models: ["gpt-4o", "gpt-4o-mini", "gpt-3.5-turbo", "dall-e-3"],
  },
  {
    id: "runware",
    name: "Runware",
    apiKey: "",
    type: "image",
    models: ["runware:100@1", "flux-schnell", "flux-dev"],
  },
  {
    id: "anthropic",
    name: "Anthropic",
    apiKey: "",
    type: "text",
    models: ["claude-3-opus", "claude-3-sonnet", "claude-3-haiku"],
  },
  {
    id: "google",
    name: "Google AI",
    apiKey: "",
    type: "both",
    models: ["gemini-pro", "gemini-pro-vision"],
  },
];


// Localization Tab Component
function LocalizationTab() {
  const { locale, setLocale, getCountry, formatCurrency, formatDate } = useLocalization();
  const { toast } = useToast();
  const { t, i18n } = useTranslation();
  const [loading, setLoading] = useState(false);

  const selectedCountry = getCountry();
  const availableRegions = selectedCountry?.regions || [];

  // ✅ Removed TypeScript type (: string)
  const handleCountryChange = (countryCode) => {
    const country = countries.find((c) => c.code === countryCode);
    if (country) {
      setLocale({
        country: countryCode,
        region: country.regions[0]?.code || "",
        language: country.languages[0]?.code || "en",
        currency: country.currency,
        dateFormat: country.dateFormat,
        timezone: country.defaultTimezone,
      });
    }
  };

  // ✅ Removed TypeScript type (: string)
  const handleLanguageChange = (langCode) => {
    i18n.changeLanguage(langCode);
    setLocale({ language: langCode });
  };

  const handleSaveLocalization = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: t("common.success"),
        description: t("settings.title") + " saved successfully!",
      });
    }, 1000);
  };

  // 🔽 Your remaining JSX stays exactly same here


  return (
    <TabsContent value="localization">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              {t('settings.country')} & {t('settings.region')}
            </CardTitle>
            <CardDescription>Set your store's location to configure currency, date formats, and language</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>{t('settings.country')}</Label>
                <Select value={locale.country} onValueChange={handleCountryChange}>
                  <SelectTrigger>
                    <SelectValue placeholder={t('settings.country')} />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map(country => (
                      <SelectItem key={country.code} value={country.code}>
                        {country.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>{t('settings.region')}</Label>
                <Select 
                  value={locale.region} 
                  onValueChange={(value) => setLocale({ region: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder={t('settings.region')} />
                  </SelectTrigger>
                  <SelectContent>
                    {availableRegions.map(region => (
                      <SelectItem key={region.code} value={region.code}>
                        {region.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Separator />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label>{t('settings.language')}</Label>
                <Select 
                  value={i18n.language} 
                  onValueChange={handleLanguageChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder={t('settings.language')} />
                  </SelectTrigger>
                  <SelectContent>
                    {i18nLanguages.map(lang => (
                      <SelectItem key={lang.code} value={lang.code}>
                        {lang.flag} {lang.nativeName} ({lang.name})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  Display language for your store
                </p>
              </div>
              <div className="space-y-2">
                <Label>{t('settings.currency')}</Label>
                <div className="flex items-center gap-2 h-10 px-3 border rounded-md bg-muted/50">
                  <span className="font-medium">{locale.currency.symbol}</span>
                  <span className="text-muted-foreground">{locale.currency.code}</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Auto-set based on country
                </p>
              </div>
              <div className="space-y-2">
                <Label>{t('settings.dateFormat')}</Label>
                <Select 
                  value={locale.dateFormat} 
                  onValueChange={(value) => setLocale({ dateFormat: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                    <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                    <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  How dates appear across the store
                </p>
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label>{t('settings.timezone')}</Label>
              <Select 
                value={locale.timezone} 
                onValueChange={(value) => setLocale({ timezone: value })}
              >
                <SelectTrigger className="max-w-md">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Asia/Kolkata">Asia/Kolkata (IST)</SelectItem>
                  <SelectItem value="America/New_York">America/New_York (EST)</SelectItem>
                  <SelectItem value="America/Los_Angeles">America/Los_Angeles (PST)</SelectItem>
                  <SelectItem value="Europe/London">Europe/London (GMT)</SelectItem>
                  <SelectItem value="Asia/Dubai">Asia/Dubai (GST)</SelectItem>
                  <SelectItem value="Australia/Sydney">Australia/Sydney (AEDT)</SelectItem>
                  <SelectItem value="America/Toronto">America/Toronto (EST)</SelectItem>
                  <SelectItem value="Asia/Singapore">Asia/Singapore (SGT)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Preview Card */}
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="text-sm">{t('settings.preview')}</CardTitle>
            <CardDescription>See how your settings will appear</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 bg-background rounded-lg border">
                <p className="text-xs text-muted-foreground mb-1">{t('settings.pricePreview')}</p>
                <p className="text-lg font-semibold">{formatCurrency(1234.56)}</p>
              </div>
              <div className="p-4 bg-background rounded-lg border">
                <p className="text-xs text-muted-foreground mb-1">{t('settings.datePreview')}</p>
                <p className="text-lg font-semibold">{formatDate(new Date())}</p>
              </div>
              <div className="p-4 bg-background rounded-lg border">
                <p className="text-xs text-muted-foreground mb-1">{t('settings.country')}</p>
                <p className="text-lg font-semibold">
                  {selectedCountry?.name || 'N/A'}, {availableRegions.find(r => r.code === locale.region)?.name || 'N/A'}
                </p>
              </div>
              <div className="p-4 bg-background rounded-lg border">
                <p className="text-xs text-muted-foreground mb-1">{t('settings.language')}</p>
                <p className="text-lg font-semibold">
                  {i18nLanguages.find(l => l.code === i18n.language)?.nativeName || i18n.language}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Info Card */}
        <Card className="border-green-200 dark:border-green-800 bg-green-50/50 dark:bg-green-950/20">
          <CardContent className="pt-6">
            <div className="flex gap-3">
              <Languages className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-green-800 dark:text-green-200">Multi-Language Support Active</p>
                <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                  Translations are available for English, Hindi, Tamil, Telugu, Bengali, and Marathi. 
                  Select your preferred language above to see the store in that language.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Button onClick={handleSaveLocalization} disabled={loading}>
          {loading ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Save className="h-4 w-4 mr-2" />
          )}
          {loading ? t('common.loading') : `${t('common.save')} ${t('settings.localization')}`}
        </Button>
      </div>
    </TabsContent>
  );
}

export default function AdminSettings() {
 const { toast } = useToast();
const [loading, setLoading] = useState(false);

// ✅ Removed Record<string, boolean>
const [showApiKeys, setShowApiKeys] = useState({});

// ✅ Removed AIProvider[]
const [aiProviders, setAiProviders] = useState(defaultProviders);

// ✅ Removed string | null
const [testingProvider, setTestingProvider] = useState(null);

// ✅ Removed Record<string, 'success' | 'error' | null>
const [testResults, setTestResults] = useState({});

const [purposeSettings, setPurposeSettings] = useState({
  productTitle: { provider: "openai", model: "gpt-4o-mini" },
  productDescription: { provider: "openai", model: "gpt-4o-mini" },
  productImage: { provider: "runware", model: "runware:100@1" },
  bannerImage: { provider: "runware", model: "flux-dev" },
});

const [enableAI, setEnableAI] = useState(true);

const [adminProfile, setAdminProfile] = useState({
  firstName: "Admin",
  lastName: "User",
  email: "admin@quickmart.com",
  phone: "+91 98765 43210",
  role: "Super Admin",
});


// ✅ Removed type: 'text' | 'image'
const getConfiguredProviders = (type) => {
  return aiProviders.filter(
    (p) => p.apiKey && (p.type === type || p.type === "both")
  );
};


// ✅ Removed providerId: string, type: 'text' | 'image'
const getModelsForProvider = (providerId, type) => {
  const provider = aiProviders.find((p) => p.id === providerId);
  if (!provider) return [];

  if (type === "text") {
    return provider.models.filter(
      (m) =>
        ![
          "dall-e-3",
          "runware:100@1",
          "flux-schnell",
          "flux-dev",
          "gemini-pro-vision",
        ].includes(m)
    );
  }

  return provider.models.filter((m) =>
    [
      "dall-e-3",
      "runware:100@1",
      "flux-schnell",
      "flux-dev",
      "gemini-pro-vision",
    ].includes(m)
  );
};


// ✅ Removed types
const updateProviderApiKey = (providerId, apiKey) => {
  setAiProviders((prev) =>
    prev.map((p) => (p.id === providerId ? { ...p, apiKey } : p))
  );
};


const toggleShowApiKey = (providerId) => {
  setShowApiKeys((prev) => ({
    ...prev,
    [providerId]: !prev[providerId],
  }));
};


// ✅ Removed async type annotation
const testConnection = async (providerId) => {
  const provider = aiProviders.find((p) => p.id === providerId);

  if (!provider || !provider.apiKey) {
    toast({
      title: "Error",
      description: "Please enter an API key first",
      variant: "destructive",
    });
    return;
  }

  setTestingProvider(providerId);
  setTestResults((prev) => ({ ...prev, [providerId]: null }));

  // Simulate API test
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const isValidFormat = provider.apiKey.length >= 10;

  if (isValidFormat) {
    setTestResults((prev) => ({ ...prev, [providerId]: "success" }));
    toast({
      title: "Connection Successful",
      description: `${provider.name} API key is valid and working!`,
    });
  } else {
    setTestResults((prev) => ({ ...prev, [providerId]: "error" }));
    toast({
      title: "Connection Failed",
      description: `Could not verify ${provider.name} API key. Please check and try again.`,
      variant: "destructive",
    });
  }

  setTestingProvider(null);
};


const handleAISave = () => {
  setLoading(true);

  localStorage.setItem(
    "ai_settings",
    JSON.stringify({
      enableAI,
      purposeSettings,
      configuredProviders: aiProviders.map((p) => ({
        id: p.id,
        hasKey: !!p.apiKey,
      })),
    })
  );

  setTimeout(() => {
    setLoading(false);
    toast({
      title: "Success",
      description: "AI settings saved successfully!",
    });
  }, 1000);
};


const handleProfileSave = () => {
  setLoading(true);

  setTimeout(() => {
    setLoading(false);
    toast({
      title: "Success",
      description: "Profile updated successfully!",
    });
  }, 1000);
};
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">Manage your store configuration</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="flex-wrap h-auto gap-1">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="localization" className="flex items-center gap-1">
            <Languages className="h-3 w-3" />
            Localization
          </TabsTrigger>
          <TabsTrigger value="ai" className="flex items-center gap-1">
            <Sparkles className="h-3 w-3" />
            AI
          </TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="seo">SEO</TabsTrigger>
          <TabsTrigger value="email">Email</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Admin Profile
              </CardTitle>
              <CardDescription>Manage your admin account details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Profile Picture */}
              <div className="flex items-center gap-6">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center border-4 border-background shadow-lg">
                    <User className="w-10 h-10 text-primary" />
                  </div>
                  <button className="absolute bottom-0 right-0 w-7 h-7 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-md hover:bg-primary/90 transition-colors">
                    <Camera className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div>
                  <p className="font-medium">{adminProfile.firstName} {adminProfile.lastName}</p>
                  <p className="text-sm text-muted-foreground">{adminProfile.role}</p>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="adminFirstName">First Name</Label>
                  <Input 
                    id="adminFirstName" 
                    value={adminProfile.firstName}
                    onChange={(e) => setAdminProfile({ ...adminProfile, firstName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="adminLastName">Last Name</Label>
                  <Input 
                    id="adminLastName" 
                    value={adminProfile.lastName}
                    onChange={(e) => setAdminProfile({ ...adminProfile, lastName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="adminEmail">Email Address</Label>
                  <Input 
                    id="adminEmail" 
                    type="email"
                    value={adminProfile.email}
                    onChange={(e) => setAdminProfile({ ...adminProfile, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="adminPhone">Phone Number</Label>
                  <Input 
                    id="adminPhone" 
                    value={adminProfile.phone}
                    onChange={(e) => setAdminProfile({ ...adminProfile, phone: e.target.value })}
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium">Security</h4>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword">Current Password</Label>
                    <Input id="currentPassword" type="password" placeholder="••••••••" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newPassword">New Password</Label>
                    <Input id="newPassword" type="password" placeholder="••••••••" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Switch id="twoFactorAdmin" />
                  <Label htmlFor="twoFactorAdmin">Enable Two-Factor Authentication</Label>
                </div>
              </div>

              <Button onClick={handleProfileSave} disabled={loading}>
                {loading ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Save className="h-4 w-4 mr-2" />
                )}
                {loading ? 'Saving...' : 'Save Profile'}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Store className="h-5 w-5" />
                Store Information
              </CardTitle>
              <CardDescription>Basic information about your store</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="storeName">Store Name</Label>
                  <Input id="storeName" defaultValue="QuickMart" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="storeEmail">Store Email</Label>
                  <Input id="storeEmail" type="email" defaultValue="contact@quickmart.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="storePhone">Store Phone</Label>
                  <Input id="storePhone" defaultValue="+91 98765 43210" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <Select defaultValue="inr">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="inr">INR (₹)</SelectItem>
                      <SelectItem value="usd">USD ($)</SelectItem>
                      <SelectItem value="eur">EUR (€)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="storeAddress">Store Address</Label>
                <Textarea
                  id="storeAddress"
                  defaultValue="123 Market Street, Sector 21, Noida, UP 201301"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="storeDesc">Store Description</Label>
                <Textarea
                  id="storeDesc"
                  defaultValue="Your one-stop shop for fresh groceries and daily essentials delivered to your doorstep."
                />
              </div>
              <Button>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <LocalizationTab />

        <TabsContent value="ai">
          <div className="space-y-6">
            {/* Main AI Toggle */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5" />
                  AI Configuration
                </CardTitle>
                <CardDescription>Configure multiple AI providers and assign them to specific tasks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Enable AI Features</p>
                    <p className="text-sm text-muted-foreground">Use AI to generate product content and images</p>
                  </div>
                  <Switch 
                    checked={enableAI}
                    onCheckedChange={setEnableAI}
                  />
                </div>
              </CardContent>
            </Card>

            {/* API Keys Configuration */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="h-4 w-4" />
                  API Keys
                </CardTitle>
                <CardDescription>Configure API keys for different AI providers. You can add multiple providers.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {aiProviders.map((provider) => (
                  <div key={provider.id} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium">{provider.name}</h4>
                        <Badge variant="outline" className="text-xs">
                          {provider.type === 'both' ? 'Text & Image' : provider.type === 'text' ? 'Text Only' : 'Image Only'}
                        </Badge>
                        {provider.apiKey && (
                          <Badge variant="default" className="text-xs bg-green-500/10 text-green-600 border-green-200">
                            <Check className="h-3 w-3 mr-1" />
                            Configured
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Input
                          type={showApiKeys[provider.id] ? "text" : "password"}
                          placeholder={`Enter your ${provider.name} API key...`}
                          value={provider.apiKey}
                          onChange={(e) => {
                            updateProviderApiKey(provider.id, e.target.value);
                            // Clear test result when key changes
                            setTestResults(prev => ({ ...prev, [provider.id]: null }));
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => toggleShowApiKey(provider.id)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showApiKeys[provider.id] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      <Button
                        variant="outline"
                        size="default"
                        onClick={() => testConnection(provider.id)}
                        disabled={!provider.apiKey || testingProvider === provider.id}
                        className="shrink-0"
                      >
                        {testingProvider === provider.id ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Testing...
                          </>
                        ) : testResults[provider.id] === 'success' ? (
                          <>
                            <CheckCircle2 className="h-4 w-4 mr-2 text-green-500" />
                            Verified
                          </>
                        ) : testResults[provider.id] === 'error' ? (
                          <>
                            <XCircle className="h-4 w-4 mr-2 text-red-500" />
                            Failed
                          </>
                        ) : (
                          <>
                            <Zap className="h-4 w-4 mr-2" />
                            Test
                          </>
                        )}
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {provider.id === 'openai' && (
                        <>Get your key from <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="text-primary underline">OpenAI Platform</a></>
                      )}
                      {provider.id === 'runware' && (
                        <>Get your key from <a href="https://runware.ai/" target="_blank" rel="noopener noreferrer" className="text-primary underline">Runware Dashboard</a></>
                      )}
                      {provider.id === 'anthropic' && (
                        <>Get your key from <a href="https://console.anthropic.com/" target="_blank" rel="noopener noreferrer" className="text-primary underline">Anthropic Console</a></>
                      )}
                      {provider.id === 'google' && (
                        <>Get your key from <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-primary underline">Google AI Studio</a></>
                      )}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Purpose-Based Assignment */}
            <Card>
              <CardHeader>
                <CardTitle>Task Assignment</CardTitle>
                <CardDescription>Choose which AI provider and model to use for each task</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Product Title */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 border rounded-lg bg-muted/30">
                  <div>
                    <Label className="text-sm font-medium">Product Title Generation</Label>
                    <p className="text-xs text-muted-foreground mt-1">Generate catchy product titles</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">Provider</Label>
                    <Select 
                      value={purposeSettings.productTitle.provider}
                      onValueChange={(value) => setPurposeSettings(prev => ({
                        ...prev,
                        productTitle: { ...prev.productTitle, provider: value, model: '' }
                      }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select provider" />
                      </SelectTrigger>
                      <SelectContent>
                        {getConfiguredProviders('text').length > 0 ? (
                          getConfiguredProviders('text').map(p => (
                            <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                          ))
                        ) : (
                          <div className="px-2 py-1.5 text-sm text-muted-foreground">Configure a text API key first</div>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">Model</Label>
                    <Select 
                      value={purposeSettings.productTitle.model}
                      onValueChange={(value) => setPurposeSettings(prev => ({
                        ...prev,
                        productTitle: { ...prev.productTitle, model: value }
                      }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select model" />
                      </SelectTrigger>
                      <SelectContent>
                        {getModelsForProvider(purposeSettings.productTitle.provider, 'text').map(m => (
                          <SelectItem key={m} value={m}>{m}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Product Description */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 border rounded-lg bg-muted/30">
                  <div>
                    <Label className="text-sm font-medium">Product Description</Label>
                    <p className="text-xs text-muted-foreground mt-1">Generate detailed product descriptions</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">Provider</Label>
                    <Select 
                      value={purposeSettings.productDescription.provider}
                      onValueChange={(value) => setPurposeSettings(prev => ({
                        ...prev,
                        productDescription: { ...prev.productDescription, provider: value, model: '' }
                      }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select provider" />
                      </SelectTrigger>
                      <SelectContent>
                        {getConfiguredProviders('text').length > 0 ? (
                          getConfiguredProviders('text').map(p => (
                            <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                          ))
                        ) : (
                          <div className="px-2 py-1.5 text-sm text-muted-foreground">Configure a text API key first</div>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">Model</Label>
                    <Select 
                      value={purposeSettings.productDescription.model}
                      onValueChange={(value) => setPurposeSettings(prev => ({
                        ...prev,
                        productDescription: { ...prev.productDescription, model: value }
                      }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select model" />
                      </SelectTrigger>
                      <SelectContent>
                        {getModelsForProvider(purposeSettings.productDescription.provider, 'text').map(m => (
                          <SelectItem key={m} value={m}>{m}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Product Image */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 border rounded-lg bg-muted/30">
                  <div>
                    <Label className="text-sm font-medium">Product Image Generation</Label>
                    <p className="text-xs text-muted-foreground mt-1">Generate product images from prompts</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">Provider</Label>
                    <Select 
                      value={purposeSettings.productImage.provider}
                      onValueChange={(value) => setPurposeSettings(prev => ({
                        ...prev,
                        productImage: { ...prev.productImage, provider: value, model: '' }
                      }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select provider" />
                      </SelectTrigger>
                      <SelectContent>
                        {getConfiguredProviders('image').length > 0 ? (
                          getConfiguredProviders('image').map(p => (
                            <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                          ))
                        ) : (
                          <div className="px-2 py-1.5 text-sm text-muted-foreground">Configure an image API key first</div>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">Model</Label>
                    <Select 
                      value={purposeSettings.productImage.model}
                      onValueChange={(value) => setPurposeSettings(prev => ({
                        ...prev,
                        productImage: { ...prev.productImage, model: value }
                      }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select model" />
                      </SelectTrigger>
                      <SelectContent>
                        {getModelsForProvider(purposeSettings.productImage.provider, 'image').map(m => (
                          <SelectItem key={m} value={m}>{m}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Banner Image */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 border rounded-lg bg-muted/30">
                  <div>
                    <Label className="text-sm font-medium">Banner Image Generation</Label>
                    <p className="text-xs text-muted-foreground mt-1">Generate hero and promotional banners</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">Provider</Label>
                    <Select 
                      value={purposeSettings.bannerImage.provider}
                      onValueChange={(value) => setPurposeSettings(prev => ({
                        ...prev,
                        bannerImage: { ...prev.bannerImage, provider: value, model: '' }
                      }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select provider" />
                      </SelectTrigger>
                      <SelectContent>
                        {getConfiguredProviders('image').length > 0 ? (
                          getConfiguredProviders('image').map(p => (
                            <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                          ))
                        ) : (
                          <div className="px-2 py-1.5 text-sm text-muted-foreground">Configure an image API key first</div>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">Model</Label>
                    <Select 
                      value={purposeSettings.bannerImage.model}
                      onValueChange={(value) => setPurposeSettings(prev => ({
                        ...prev,
                        bannerImage: { ...prev.bannerImage, model: value }
                      }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select model" />
                      </SelectTrigger>
                      <SelectContent>
                        {getModelsForProvider(purposeSettings.bannerImage.provider, 'image').map(m => (
                          <SelectItem key={m} value={m}>{m}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Note Card */}
            <Card className="border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20">
              <CardContent className="pt-6">
                <p className="text-sm text-amber-800 dark:text-amber-200">
                  <strong>Note:</strong> To enable secure API key storage and real AI features, connect to Lovable Cloud. 
                  Currently, settings are stored locally for demonstration purposes.
                </p>
              </CardContent>
            </Card>

            <Button onClick={handleAISave} disabled={loading}>
              {loading ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Save className="h-4 w-4 mr-2" />
              )}
              {loading ? 'Saving...' : 'Save AI Settings'}
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Settings
              </CardTitle>
              <CardDescription>Configure how you receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">New Order Notifications</p>
                    <p className="text-sm text-muted-foreground">Get notified when a new order is placed</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Low Stock Alerts</p>
                    <p className="text-sm text-muted-foreground">Get notified when product stock is low</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Customer Reviews</p>
                    <p className="text-sm text-muted-foreground">Get notified for new product reviews</p>
                  </div>
                  <Switch />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Daily Reports</p>
                    <p className="text-sm text-muted-foreground">Receive daily sales summary via email</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
              <Button>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                Appearance Settings
              </CardTitle>
              <CardDescription>Customize the look of your store</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Primary Color</Label>
                  <div className="flex items-center gap-2">
                    <Input type="color" defaultValue="#10B981" className="w-16 h-10" />
                    <Input defaultValue="#10B981" className="flex-1" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Secondary Color</Label>
                  <div className="flex items-center gap-2">
                    <Input type="color" defaultValue="#3B82F6" className="w-16 h-10" />
                    <Input defaultValue="#3B82F6" className="flex-1" />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Logo</Label>
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 border-2 border-dashed rounded-lg flex items-center justify-center text-muted-foreground">
                    Logo
                  </div>
                  <Button variant="outline">Upload Logo</Button>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Favicon</Label>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border-2 border-dashed rounded flex items-center justify-center text-muted-foreground text-xs">
                    ICO
                  </div>
                  <Button variant="outline">Upload Favicon</Button>
                </div>
              </div>
              <Button>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="seo">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                SEO Settings
              </CardTitle>
              <CardDescription>Optimize your store for search engines</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="metaTitle">Meta Title</Label>
                <Input id="metaTitle" defaultValue="QuickMart - Fresh Groceries Delivered to Your Doorstep" />
                <p className="text-xs text-muted-foreground">Recommended: 50-60 characters</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="metaDesc">Meta Description</Label>
                <Textarea
                  id="metaDesc"
                  defaultValue="Shop fresh groceries, daily essentials, and household items online at QuickMart. Fast delivery, best prices, and quality products. Order now!"
                />
                <p className="text-xs text-muted-foreground">Recommended: 150-160 characters</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="keywords">Keywords</Label>
                <Input id="keywords" defaultValue="groceries, online shopping, fresh vegetables, daily essentials" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="googleAnalytics">Google Analytics ID</Label>
                <Input id="googleAnalytics" placeholder="UA-XXXXXXXXX-X or G-XXXXXXXXXX" />
              </div>
              <Button>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="email">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                Email Settings
              </CardTitle>
              <CardDescription>Configure email notifications for customers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="smtpHost">SMTP Host</Label>
                  <Input id="smtpHost" placeholder="smtp.gmail.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="smtpPort">SMTP Port</Label>
                  <Input id="smtpPort" placeholder="587" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="smtpUser">SMTP Username</Label>
                  <Input id="smtpUser" placeholder="your@email.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="smtpPass">SMTP Password</Label>
                  <Input id="smtpPass" type="password" placeholder="••••••••" />
                </div>
              </div>
              <Separator />
              <div className="space-y-4">
                <h4 className="font-medium">Email Templates</h4>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Order Confirmation</p>
                    <p className="text-sm text-muted-foreground">Sent when an order is placed</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Shipping Notification</p>
                    <p className="text-sm text-muted-foreground">Sent when an order is shipped</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Delivery Confirmation</p>
                    <p className="text-sm text-muted-foreground">Sent when an order is delivered</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
              <Button>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
