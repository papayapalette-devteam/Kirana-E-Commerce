import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Plus,
  Edit,
  Trash2,
  MoreHorizontal,
  Eye,
  EyeOff,
  GripVertical,
  Sparkles,
} from "lucide-react";

import { Button } from "../../../UI/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../../../UI/card";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../../UI/dropdown-menu";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../UI/dialog";

import { Label } from "../../../UI/label";
import { Input } from "../../../UI/input";
import { Switch } from "../../../UI/switch";
import { Badge } from "../../../UI/badge";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../../UI/tabs";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../UI/select";

// import { AIBannerDialog } from "@/components/admin";
import { useToast } from "../hooks/use-toast";

import heroBanner1 from "../assets/banners/year-end-sale.jpg";
import heroBanner2 from "../assets/banners/fresh-produce.jpg";
import promoBanner1 from "../assets/banners/kitchen-essentials.jpg";
import promoBanner2 from "../assets/banners/healthy-snacks.jpg";
import promoBanner3 from "../assets/banners/dry-fruits-banner.jpg";

/* ------------------ Static Data ------------------ */

const heroBanners = [
  {
    id: "1",
    title: "Year End Sale",
    image: heroBanner1,
    link: "/offers",
    active: true,
    order: 1,
  },
  {
    id: "2",
    title: "Fresh Produce",
    image: heroBanner2,
    link: "/category/fruits",
    active: true,
    order: 2,
  },
];

const promoBanners = [
  {
    id: "1",
    title: "Kitchen Essentials",
    image: promoBanner1,
    link: "/category/kitchen",
    active: true,
    order: 1,
  },
  {
    id: "2",
    title: "Healthy Snacks",
    image: promoBanner2,
    link: "/category/snacks",
    active: true,
    order: 2,
  },
  {
    id: "3",
    title: "Premium Dry Fruits",
    image: promoBanner3,
    link: "/category/dry-fruits",
    active: false,
    order: 3,
  },
];

/* ------------------ Component ------------------ */

export default function AdminBanners() {
  const { t } = useTranslation();
  const { toast } = useToast();

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [bannerType, setBannerType] = useState("hero");
  const [isAIDialogOpen, setIsAIDialogOpen] = useState(false);
  const [bannerImageUrl, setBannerImageUrl] = useState("");
  const [bannerTitle, setBannerTitle] = useState("");

  const handleAIGenerate = (imageUrl) => {
    setBannerImageUrl(imageUrl);
    toast({
      title: t("admin.bannerImageApplied"),
      description: t("admin.aiBannerApplied"),
    });
  };

  const openAIDialog = () => {
    setIsAIDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            {t("admin.banners")}
          </h1>
          <p className="text-muted-foreground">
            {t("admin.manageBanners")}
          </p>
        </div>

        {/* Add Banner Dialog */}
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              {t("admin.addBanner")}
            </Button>
          </DialogTrigger>

          <DialogContent className="max-h-[95vh] rounded-2xl p-2 overflow-hidden">
            <DialogHeader>
              <DialogTitle>{t("admin.addNewBanner")}</DialogTitle>
              <DialogDescription>
                {t("admin.uploadBanner")}
              </DialogDescription>
            </DialogHeader>

            <div className="px-6 pb-6 overflow-y-auto max-h-[65vh]">
              {/* Banner Type */}
              <div className="space-y-2">
                <Label>{t("admin.bannerType")}</Label>
                <Select
                  value={bannerType}
                  onValueChange={(value) => setBannerType(value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hero">
                      {t("admin.heroBanner")}
                    </SelectItem>
                    <SelectItem value="promo">
                      {t("admin.promoBanner")}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Title */}
              <div className="space-y-2">
                <Label>{t("admin.titleKeywords")}</Label>
                <Input
                  value={bannerTitle}
                  onChange={(e) => setBannerTitle(e.target.value)}
                  placeholder={t("admin.titleKeywordsPlaceholder")}
                />
              </div>

              {/* Image URL */}
              <div className="space-y-2">
                <Label>{t("admin.imageUrl")}</Label>
                <Input
                  value={bannerImageUrl}
                  onChange={(e) => setBannerImageUrl(e.target.value)}
                  placeholder={t("admin.imageUrlPlaceholder")}
                />
              </div>

              {/* AI Generate Button */}
              <Button
                type="button"
                variant="outline"
                onClick={openAIDialog}
                disabled={!bannerTitle}
                className="w-full border-dashed"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                {t("admin.generateBannerAI")}
              </Button>

              {/* Preview */}
              {bannerImageUrl && (
                <div className="space-y-2">
                  <Label>{t("admin.preview")}</Label>
                  <img
                    src={bannerImageUrl}
                    alt="preview"
                    className="w-full h-24 object-cover rounded-lg border"
                  />
                </div>
              )}

              {/* Active Switch */}
              <div className="flex items-center gap-2">
                <Switch defaultChecked />
                <Label>{t("admin.active")}</Label>
              </div>
            </div>

            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsAddDialogOpen(false)}
              >
                {t("common.cancel")}
              </Button>
              <Button onClick={() => setIsAddDialogOpen(false)}>
                {t("admin.saveBanner")}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* AI Dialog */}
        {/* <AIBannerDialog
          open={isAIDialogOpen}
          onOpenChange={setIsAIDialogOpen}
          onGenerate={handleAIGenerate}
          bannerType={bannerType}
          bannerTitle={bannerTitle}
        /> */}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="hero">
        <TabsList>
          <TabsTrigger value="hero">
            {t("admin.heroBanners")}
          </TabsTrigger>
          <TabsTrigger value="promo">
            {t("admin.promoBanners")}
          </TabsTrigger>
        </TabsList>

        {/* Hero Tab */}
        <TabsContent value="hero" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t("admin.heroBanners")}</CardTitle>
            </CardHeader>
            <CardContent>
              {heroBanners.map((banner) => (
                <div
                  key={banner.id}
                  className="flex items-center gap-4 p-4 border rounded-lg"
                >
                  <GripVertical className="h-5 w-5 text-muted-foreground" />
                  <img
                    src={banner.image}
                    alt={banner.title}
                    className="w-40 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium">{banner.title}</h4>
                    <p className="text-sm text-muted-foreground">
                      {banner.link}
                    </p>
                  </div>

                  <Badge
                    variant={banner.active ? "default" : "secondary"}
                  >
                    {banner.active
                      ? t("admin.active")
                      : t("admin.inactive")}
                  </Badge>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Edit className="h-4 w-4 mr-2" />
                        {t("admin.edit")}
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Trash2 className="h-4 w-4 mr-2" />
                        {t("admin.delete")}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Promo Tab */}
        <TabsContent value="promo" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t("admin.promoBanners")}</CardTitle>
            </CardHeader>
            <CardContent>
              {promoBanners.map((banner) => (
                <div
                  key={banner.id}
                  className="flex items-center gap-4 p-4 border rounded-lg"
                >
                  <img
                    src={banner.image}
                    alt={banner.title}
                    className="w-40 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium">{banner.title}</h4>
                    <p className="text-sm text-muted-foreground">
                      {banner.link}
                    </p>
                  </div>
                  <Badge
                    variant={banner.active ? "default" : "secondary"}
                  >
                    {banner.active
                      ? t("admin.active")
                      : t("admin.inactive")}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}