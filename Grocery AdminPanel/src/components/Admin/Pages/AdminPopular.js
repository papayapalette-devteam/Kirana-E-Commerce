import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Plus, Edit, Trash2, MoreHorizontal, Star, GripVertical } from "lucide-react";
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
import { Input } from "../../../UI/input";
import { Switch } from "../../../UI/switch";
import { Badge } from "../../../UI/badge";
import { useToast } from "../hooks/use-toast";
import { getData } from "../../../utils/function/get_data";
import api from "../../../api";

export default function AdminPopular() {
  const { t } = useTranslation();
  const { toast } = useToast();

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const [products, setProducts] = useState([]);           // All products for dropdown
  const [productSearch, setProductSearch] = useState(""); // Search term
  const [loadingProducts, setLoadingProducts] = useState(false);

  const [selectedProductId, setSelectedProductId] = useState(""); // Selected product _id
  const [active, setActive] = useState(true);                     // Active toggle
  const [loadingAdd, setLoadingAdd] = useState(false);           // Loader for submit

  const [popularProducts, setPopularProducts] = useState([]);    // Already added popular products

  // ---------------- Fetch all products for dropdown ----------------
  const fetchProducts = async (search = "") => {
    try {
      setLoadingProducts(true);
      const res = await getData("api/product/get-product", {
        page: 1,
        limit: 50, // fetch enough products for dropdown
        search,
      });
      setProducts(res.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoadingProducts(false);
    }
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      if (productSearch) fetchProducts(productSearch);
    }, 400);

    return () => clearTimeout(delay);
  }, [productSearch]);

  // ---------------- Fetch popular products list ----------------
  const fetchPopularProducts = async () => {
    try {
      const res = await getData("api/popular-product/get-popular-product");
      setPopularProducts(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchPopularProducts();
  }, []);


  // ---------------- Add popular product ----------------
  const handleAddPopularProduct = async () => {
    if (!selectedProductId) {
      toast({
        title: "Error",
        description: "Please select a product",
        variant: "destructive",
      });
      return;
    }

    try {
      setLoadingAdd(true);
      const payload = {
        product: selectedProductId,
        active,
      };

      let res

      if (isEdit) {
        res = await api.put(
          `api/popular-product/update-popular-product/${isEditId}`,
          payload
        );

        // ✅ check update success (usually 200)
        if (res.status === 201) {
          toast({
            title: "Success",
            description: "Product Updated.",
          });
        } else {
          return; // stop if not success
        }

      }
      else {

        res = await api.post("api/popular-product/add-popular-product", payload);
        if (res.status === 201 || res.status === 200) {
          toast({
            title: "Success",
            description: "Product added to popular list",
          });

          setIsAddDialogOpen(false);
          setSelectedProductId("");
          setActive(true);
          fetchPopularProducts(); // Refresh list
        }
        else {
          return; // stop if not success
        }

      }

    } catch (err) {
      toast({
        title: "Error",
        description: err.response?.data?.message || "Failed to add popular product",
        variant: "destructive",
      });
    } finally {
      setLoadingAdd(false);
    }
  };

  const [isEdit, setisEdit] = useState(false)
  const [isEditId, setisEditId] = useState(false)
  const handleEdit = (item) => {
    setisEdit(true)
    setisEditId(item._id)
    setSelectedProductId(item.product._id)
    setActive(item.active)
    setIsAddDialogOpen(true)
  }


  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            {t("admin.popularProducts")}
          </h1>
          <p className="text-muted-foreground">
            {t("admin.managePopular")}
          </p>
        </div>

        {/* Add Dialog */}
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              {t("admin.addProduct")}
            </Button>
          </DialogTrigger>

          <DialogContent className="max-w-2xl">
            <div className="max-h-[95vh] overflow-y-auto p-6">
              <DialogHeader>
                <DialogTitle>{t("admin.addProductToPopular")}</DialogTitle>
                <DialogDescription>
                  {t("admin.selectProductToFeature")}
                </DialogDescription>
              </DialogHeader>

              <div className="px-6 pb-6 overflow-y-auto max-h-[65vh]">
                <div className="space-y-2">
                  <Label>{t("admin.selectProduct")}</Label>
                  <Select
                    value={selectedProductId}
                    onValueChange={(value) => setSelectedProductId(value)}
                    onOpenChange={(open) => {
                      if (open && products.length === 0) fetchProducts("");
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Search product..." />
                    </SelectTrigger>

                    <SelectContent>
                      <div className="p-2">
                        <Input
                          placeholder="Search product..."
                          value={productSearch}
                          onChange={(e) => setProductSearch(e.target.value)}
                        />
                      </div>

                      {loadingProducts && (
                        <div className="flex justify-center py-2">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary"></div>
                        </div>
                      )}

                      {!loadingProducts &&
                        products.map((product) => (
                          <SelectItem key={product._id} value={product._id}>
                            {product.name}
                          </SelectItem>
                        ))}

                      {!loadingProducts && products.length === 0 && (
                        <div className="text-center text-sm text-muted-foreground p-2">
                          No products found
                        </div>
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center gap-2 mt-2">
                  <Switch id="active" checked={active} onCheckedChange={setActive} />
                  <Label htmlFor="active">{t("admin.active")}</Label>
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  {t("common.cancel")}
                </Button>
                <Button onClick={handleAddPopularProduct}>
                  {loadingAdd
                    ? "Processing..."
                    : isEdit
                      ? "Update Product"
                      : "Add Product"}
                </Button>
              </DialogFooter>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Popular Products List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500" />
            {t("admin.popularProducts")}
          </CardTitle>
          <CardDescription>{t("admin.dragToReorder")}</CardDescription>
        </CardHeader>

        <CardContent>
          <div className="space-y-3">
            {popularProducts.map((product, index) => (
              <div
                key={product._id}
                className="flex items-center gap-4 p-4 border rounded-lg hover:bg-accent/50 transition-colors"
              >
                <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />

                <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-medium text-sm">
                  {index + 1}
                </span>

                <img
                  src={product.product.image}
                  alt={product.name}
                  className="w-14 h-14 rounded-lg object-cover"
                />

                <div className="flex-1">
                  <h4 className="font-medium">{product.product.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {product.product.category?.name} • ₹{product.product.price}
                  </p>
                </div>

                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  {t("admin.active")}
                </Badge>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleEdit(product)}>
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