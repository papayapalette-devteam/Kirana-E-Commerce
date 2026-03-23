import { useState, useRef, useEffect } from "react";
import { Plus, Search, Edit, Trash2, MoreHorizontal, Download, Upload } from "lucide-react";
import * as XLSX from "xlsx";
import { cn } from "../../../lib/utils";
import { Button } from "../../../UI/button";
import { Input } from "../../../UI/input";
import { Card, CardContent, CardHeader } from "../../../UI/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../UI/table";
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
import { Textarea } from "../../../UI/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../UI/select";
import { Badge } from "../../../UI/badge";
import { Switch } from "../../../UI/switch";
import { mockProducts, mockCategories } from "../constants/mockData";
import { useToast } from "../hooks/use-toast";
import { deleteData, getData } from "../../../utils/function/get_data";
import api from "../../../api"

export default function AdminProducts() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [products, setProducts] = useState([]);

  const fileInputRef = useRef(null);
  const { toast } = useToast();

  //=============================get all category=================================

  const [categories, setcategories] = useState([]);
  const fetchCategories = async () => {
    try {

      const result = await getData("api/category/get-category");

      setcategories(result.data);

    } catch (err) {
      console.log(err);
    } finally {

    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  //=============================get all product=================================

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState("");
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [tableLoading, setTableLoading] = useState(false);


  useEffect(() => {
    fetchProducts();
  }, [page, limit, search]);

  const fetchProducts = async () => {
    try {
      setTableLoading(true);
      const result = await getData("api/product/get-product", {
        page,
        limit,
        search,
      });
      setProducts(result.data);
      setTotalPages(result.totalPages);
      setTotal(result.total);
    } catch (err) {
      console.log(err);
    } finally {
      setTableLoading(false);
    }
  };






  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    try {

      const confirmDelete = await new Promise((resolve) => {
        toast({
          title: "Are you sure?",
          description: "This product will be permanently deleted.",
          // variant: "destructive",
          action: (
            <Button
              variant="destructive"
              size="sm"
              onClick={() => resolve(true)}
            >
              Confirm
            </Button>
          ),
        });

        // Optional: auto cancel after few seconds
        setTimeout(() => resolve(false), 5000);
      });

      if (!confirmDelete) return;

      await deleteData("api/product/delete-product", id);

      toast({
        title: "Success",
        description: "Product deleted successfully",
      });

      fetchProducts(); // 🔥 refresh table
    } catch (err) {
      toast({
        title: "Error",
        description: err.response?.data?.message || "Delete failed",
        variant: "destructive",
      });
    }
  };

  /* ================= FILTER ================= */
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  /* ================= EXPORT ================= */
  const handleExport = () => {
    const exportData = products.map((product) => ({
      ID: product._id,
      Name: product.name,
      Category: product.category.name,
      Brand: product.brand,
      Price: product.price,
      MRP: product.mrp,
      Discount: product.discount,
      Unit: product.unit,
      Stock: product.stockQuantity,
      InStock: product.inStock ? "Yes" : "No",
      Rating: product.rating,
      Tags: product.tags?.join(", ") || "",
      Description: product.description,
      Image: product.images[0] || "",
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Products");

    XLSX.writeFile(
      workbook,
      `products_${new Date().toISOString().split("T")[0]}.xlsx`
    );

    toast({
      title: "Export Successful",
      description: `${products.length} products exported.`,
    });
  };


  /* ================= IMPORT ================= */
  const handleImport = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: "array" });
        const worksheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);

        const importedProducts = jsonData.map((row, index) => {
          const price = Number(row.Price) || 0;
          const mrp = Number(row.MRP) || price;

          return {
            _id: row.ID || `import-${Date.now()}-${index}`,
            name: row.Name || "Unnamed Product",
            slug: (row.Name || "product")
              .toLowerCase()
              .replace(/\s+/g, "-"),
            description: row.Description || "",
            brand: row.Brand || "Generic",
            price,
            mrp,
            discount:
              mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0,
            unit: row.Unit || "1 pc",
            stockQuantity: Number(row.Stock) || 0,
            inStock:
              String(row.InStock).toLowerCase() === "yes" ||
              Number(row.Stock) > 0,
            rating: Number(row.Rating) || 0,
            images: [row.Image || ""],
            tags: row.Tags
              ? String(row.Tags)
                .split(",")
                .map((t) => t.trim())
              : [],
            category: {
              _id: "imported",
              name: row.Category || "Uncategorized",
            },
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
        });

        setProducts((prev) => [...prev, ...importedProducts]);

        toast({
          title: "Import Successful",
          description: `${importedProducts.length} products imported.`,
        });
      } catch {
        toast({
          title: "Import Failed",
          description: "Invalid file format",
          variant: "destructive",
        });
      }
    };

    reader.readAsArrayBuffer(file);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const downloadTemplate = () => {
    const templateData = [
      {
        ID: "",
        Name: "Sample Product",
        Category: "Groceries",
        Brand: "Brand Name",
        Price: 100,
        MRP: 120,
        Discount: 17,
        Unit: "1 kg",
        Stock: 50,
        InStock: "Yes",
        Rating: 4.5,
        Tags: "organic, fresh",
        Description: "Product description here",
        Image: "https://example.com/image.jpg",
      },
    ];

    const worksheet = XLSX.utils.json_to_sheet(templateData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Products Template");

    XLSX.writeFile(workbook, "products_import_template.xlsx");

    toast({
      title: "Template Downloaded",
      description: "Fill in the template and upload to import products.",
    });
  };


  /* ================= ADD ================= */

  const [product, setProduct] = useState({
    name: "",
    category: "",
    price: "",
    mrp: "",
    stock: "",
    description: "",
    image: "",
    featured: false,
    active: true,
  });

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;

    setProduct({
      ...product,
      [id]: type === "checkbox" ? checked : value,
    });
  };

  const [loading, setLoading] = useState(false);
  const handleSubmit = async () => {
    try {
      setLoading(true);

      const payload = {
        name: product.name,
        category: product.category,
        price: product.price,
        mrp: product.mrp,
        stock: product.stock,
        description: product.description,
        image: product.image,
        featured: product.featured,
        active: product.active,
      };

      let response;

      if (isEdit) {
        response = await api.put(
          `api/product/update-product/${product._id}`,
          payload
        );

        // ✅ check update success (usually 200)
        if (response.status === 201) {
          toast({
            title: "Success",
            description: `${product.name} Product Updated.`,
          });
        } else {
          return; // stop if not success
        }

      } else {
        response = await api.post(
          "api/product/create-product",
          payload
        );

        // ✅ check create success (201)
        if (response.status === 201) {
          toast({
            title: "Success",
            description: `${product.name}  Added.`,
          });
        } else {
          return; // stop if not success
        }
      }

      // 🔥 Only runs if success
      fetchProducts();
      setIsAddDialogOpen(false);

      setProduct({
        name: "",
        category: "",   // should store category _id
        price: "",
        mrp: "",
        stock: "",
        description: "",
        image: "",
        featured: false,
        active: true,
      });

      setisEdit(false);

    } catch (err) {
      if (err.response?.data?.errors) {
        const errorMessages = Object.values(
          err.response.data.errors
        ).join("\n");

        toast({
          title: "Validation Error",
          description: errorMessages,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Error",
          description:
            err.response?.data?.message || "Something went wrong",
          variant: "destructive",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const [isEdit, setisEdit] = useState(false)
  const handleEdit = (item) => {
    setisEdit(true)
    setProduct({
      ...item,
      category: item.category?._id || item.category, // 🔥 IMPORTANT
    });
    setIsAddDialogOpen(true)
  }


  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Products</h1>
          <p className="text-sm md:text-base text-muted-foreground">Manage your product inventory</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImport}
            accept=".xlsx,.xls"
            className="hidden"
          />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="text-xs md:text-sm">
                <Upload className="h-4 w-4 mr-1 md:mr-2" />
                <span className="hidden xs:inline">Import</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => fileInputRef.current?.click()}>
                <Upload className="h-4 w-4 mr-2" />
                Upload Excel File
              </DropdownMenuItem>
              <DropdownMenuItem onClick={downloadTemplate}>
                <Download className="h-4 w-4 mr-2" />
                Download Template
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="outline" size="sm" onClick={handleExport} className="text-xs md:text-sm">
            <Download className="h-4 w-4 mr-1 md:mr-2" />
            <span className="hidden xs:inline">Export</span>
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="text-xs md:text-sm">
                <Plus className="h-4 w-4 mr-1 md:mr-2" />
                Add
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Product</DialogTitle>
                <DialogDescription>
                  Fill in the details to add a new product to your store.
                </DialogDescription>
              </DialogHeader>
              <div className="px-6 pb-6 overflow-y-auto max-h-[65vh]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Product Name</Label>
                    <Input id="name" value={product.name} placeholder="Enter product name" onChange={handleChange} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>

                    <Select
                      value={product.category}
                      onValueChange={(value) =>
                        setProduct((prev) => ({
                          ...prev,
                          category: value,
                        }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>

                      <SelectContent>
                        {/* <SelectItem key={product._id} value={product._id}>
                            {product.name}
                          </SelectItem> */}
                        {categories.map((cat) => (
                          <SelectItem key={cat._id} value={cat._id}>
                            {cat.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 md:gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">Price (₹)</Label>
                    <Input id="price" value={product.price} type="number" onChange={handleChange} placeholder="0" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mrp">MRP (₹)</Label>
                    <Input id="mrp" value={product.mrp} onChange={handleChange} type="number" placeholder="0" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="stock">Stock</Label>
                    <Input id="stock" value={product.stock} onChange={handleChange} type="number" placeholder="0" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" value={product.description} onChange={handleChange} placeholder="Enter product description" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="image">Image URL</Label>
                  <Input id="image" value={product.image} onChange={handleChange} placeholder="Enter image URL" />
                </div>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-2">
                    <Switch id="featured" checked={product.featured} onCheckedChange={(val) =>
                      setProduct({ ...product, featured: val })
                    } defaultChecked />
                    <Label htmlFor="featured">Featured</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch id="active" checked={product.active} onCheckedChange={(val) =>
                      setProduct({ ...product, active: val })
                    } defaultChecked />
                    <Label htmlFor="active">Active</Label>
                  </div>
                </div>
              </div>
              <DialogFooter className="flex-col sm:flex-row gap-2">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSubmit}>{loading
                  ? "Processing..."
                  : isEdit
                    ? "Update Product"
                    : "Add Product"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="flex justify-between items-center gap-4">
        <Input
          placeholder="Search products..."
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
          className="max-w-sm"
        />

        <Select defaultValue="all">
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {mockCategories.map((cat) => (
              <SelectItem key={cat._id} value={cat._id}>
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <select
          value={limit}
          onChange={(e) => {
            setLimit(Number(e.target.value));
            setPage(1);
          }}
          className="border rounded px-2 py-1"
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
        </select>
      </div>

      <Card>
        <CardHeader className="p-4 md:p-6">

        </CardHeader>
        <CardContent className="p-0 md:p-6 md:pt-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead className="hidden md:table-cell">Category</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead className="hidden sm:table-cell">Stock</TableHead>
                  <TableHead className="hidden lg:table-cell">Status</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((product) => (
                  <TableRow key={product._id}>
                    <TableCell className="p-2 md:p-4">
                      <div className="flex items-center gap-2 md:gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-10 h-10 md:w-12 md:h-12 rounded-lg object-cover"
                        />
                        <div className="min-w-0">
                          <p className="font-medium text-sm md:text-base truncate max-w-[120px] md:max-w-none">{product.name}</p>
                          <p className="text-xs md:text-sm text-muted-foreground">{product.unit}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{product.category.name}</TableCell>
                    <TableCell className="p-2 md:p-4">
                      <div>
                        <p className="font-medium text-sm md:text-base ml-4">₹{product.price}</p>
                        {product.mrp > product.price && (
                          <p className="text-xs md:text-sm text-muted-foreground line-through">
                            ₹{product.mrp}
                          </p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <Badge
                        variant={product.stock > 10 ? "secondary" : "destructive"}
                        className={cn(
                          "text-xs",
                          product.stock > 10 && "bg-green-100 text-green-800"
                        )}
                      >
                        {product.stock}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <Badge variant={product.stock ? "secondary" : "outline"}>
                        {product.stock ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell className="p-2 md:p-4">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEdit(product)}>
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => handleDelete(product._id)}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

                      <div className="flex justify-between items-center mt-4">
  <p className="text-sm text-muted-foreground">
    Total: {total}
  </p>

  <div className="flex gap-2">
    <Button
      variant="outline"
      disabled={page === 1}
      onClick={() => setPage(page - 1)}
    >
      Prev
    </Button>

    <span className="px-3 py-1 text-sm">
      Page {page} of {totalPages}
    </span>

    <Button
      variant="outline"
      disabled={page === totalPages}
      onClick={() => setPage(page + 1)}
    >
      Next
    </Button>
  </div>
</div>

          </div>
        </CardContent>
      </Card>


    </div>
  );
}
