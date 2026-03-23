import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Plus, Edit, Trash2, MoreHorizontal, Sparkles, GripVertical } from "lucide-react";

import { Button } from "../../../UI/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../../UI/card";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../UI/select";
import { Switch } from "../../../UI/switch";
import { Badge } from "../../../UI/badge";

import { mockProducts } from "../constants/mockData";

export default function AdminEssentials() {
  const { t } = useTranslation();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const essentialProducts = mockProducts.slice(4, 12);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            {t("admin.dailyEssentials")}
          </h1>
          <p className="text-muted-foreground">
            {t("admin.manageEssentials")}
          </p>
        </div>

        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              {t("admin.addProduct")}
            </Button>
          </DialogTrigger>

          <DialogContent className="rounded-xl overflow-hidden">
            <DialogHeader>
              <DialogTitle>
                {t("admin.addToEssentials")}
              </DialogTitle>
              <DialogDescription>
                {t("admin.selectEssentialProduct")}
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label>{t("admin.selectProduct")}</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue
                      placeholder={t("admin.chooseProduct")}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {mockProducts.map((product) => (
                      <SelectItem
                        key={product._id}
                        value={product._id}
                      >
                        {product.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <Switch id="active" defaultChecked />
                <Label htmlFor="active">
                  {t("admin.active")}
                </Label>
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
                {t("admin.addProduct")}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Essentials List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            {t("admin.dailyEssentials")}
          </CardTitle>
          <CardDescription>
            {t("admin.essentialsDragReorder")}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="space-y-3">
            {essentialProducts.map((product, index) => (
              <div
                key={product._id}
                className="flex items-center gap-4 p-4 border rounded-lg hover:bg-accent/50 transition-colors"
              >
                <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />

                <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-medium text-sm">
                  {index + 1}
                </span>

                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-14 h-14 rounded-lg object-cover"
                />

                <div className="flex-1">
                  <h4 className="font-medium">{product.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {product.category.name} • ₹{product.price}
                  </p>
                </div>

                <Badge
                  variant="secondary"
                  className="bg-green-100 text-green-800"
                >
                  {t("admin.active")}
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

                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="h-4 w-4 mr-2" />
                      {t("common.remove")}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}