import { useEffect, useState } from "react";
import { Plus, Edit, Trash2, MoreHorizontal, GripVertical } from "lucide-react";
import { Button } from "../../../UI/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../UI/card";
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
import { Input } from "../../../UI/input";
import { Textarea } from "../../../UI/textarea";
import { Switch } from "../../../UI/switch";
import { Badge } from "../../../UI/badge";
import api from "../../../api"
import { useToast } from "../hooks/use-toast";
import { getData } from "../../../utils/function/get_data";
import { deleteData } from "../../../utils/function/get_data";

export default function AdminCategories() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [categories, setcategories] = useState([]);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState("");
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [tableLoading, setTableLoading] = useState(false);


  useEffect(() => {
    fetchCategories();
  }, [page, limit, search]);

  const fetchCategories = async () => {
    try {
      setTableLoading(true);
      const result = await getData("api/category/get-category", {
        page,
        limit,
        search,
      });

      setcategories(result.data);
      setTotalPages(result.totalPages);
      setTotal(result.total);
    } catch (err) {
      console.log(err);
    } finally {
      setTableLoading(false);
    }
  };

  const { toast } = useToast()

  const [category, setCategory] = useState({
    name: "",
    slug: "",
    description: "",
    image: "",
    active: true,
  });

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;

    setCategory({
      ...category,
      [id]: type === "checkbox" ? checked : value,
    });
  };

  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const payload = {
        name: category.name,
        slug: category.slug,
        description: category.description,
        image: category.image,
        active: category.active,
      };

      let response;

      if (isEdit) {
        response = await api.put(
          `api/category/update-category/${category._id}`,
          payload
        );

        // ✅ check update success (usually 200)
        if (response.status === 201) {
          toast({
            title: "Success",
            description: `${category.name} Category Updated.`,
          });
        } else {
          return; // stop if not success
        }

      } else {
        response = await api.post(
          "api/category/create-category",
          payload
        );

        // ✅ check create success (201)
        if (response.status === 201) {
          toast({
            title: "Success",
            description: `${category.name} Category Added.`,
          });
        } else {
          return; // stop if not success
        }
      }

      // 🔥 Only runs if success
      fetchCategories();
      setIsAddDialogOpen(false);

      setCategory({
        name: "",
        slug: "",
        description: "",
        image: "",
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
    setCategory(item)
    setIsAddDialogOpen(true)
  }



  const handleDelete = async (id) => {
    try {

      const confirmDelete = await new Promise((resolve) => {
        toast({
          title: "Are you sure?",
          description: "This category will be permanently deleted.",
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

      if (!confirmDelete) return;

      await deleteData("api/category/delete-category", id);

      toast({
        title: "Success",
        description: "Category deleted successfully",
      });

      fetchCategories(); // 🔥 refresh table
    } catch (err) {
      toast({
        title: "Error",
        description: err.response?.data?.message || "Delete failed",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Categories</h1>
          <p className="text-muted-foreground">Organize your products into categories</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Category
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[95vh] rounded-2xl p-2 overflow-hidden">

            <DialogHeader>
              <DialogTitle>Add New Category</DialogTitle>
              <DialogDescription>
                Create a new category for your products.
              </DialogDescription>
            </DialogHeader>
            <div className="px-6 pb-6 overflow-y-auto max-h-[65vh]">
              <div className="space-y-2">
                <Label htmlFor="name">Category Name</Label>
                <Input id="name" value={category.name} onChange={handleChange} placeholder="Enter category name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="slug">Slug</Label>
                <Input id="slug" value={category.slug} onChange={handleChange} placeholder="category-slug" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" value={category.description} onChange={handleChange} placeholder="Enter category description" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="image">Image URL</Label>
                <Input id="image" value={category.image} onChange={handleChange} placeholder="Enter image URL" />
              </div>
              <div className="flex items-center gap-2 pt-2">
                <Switch id="active" checked={category.active} onCheckedChange={(val) =>
                  setCategory({ ...category, active: val })
                } defaultChecked />
                <Label htmlFor="active">Active</Label>
              </div>
            </div>
            <DialogFooter className="px-6 pb-8">
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleSubmit}>{loading
                ? "Processing..."
                : isEdit
                  ? "Update Category"
                  : "Save Category"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex justify-between items-center gap-4">
        <Input
          placeholder="Search category..."
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
          className="max-w-sm"
        />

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
        <CardHeader>
          <CardTitle>All Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12"></TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Slug</TableHead>
                <TableHead>Products</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tableLoading ? (
                <TableRow>
                  <TableCell colSpan={6}>
                    <div className="flex justify-center py-6">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                    </div>
                  </TableCell>
                </TableRow>
              ) : categories.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-6">
                    No categories found
                  </TableCell>
                </TableRow>
              ) : (
                categories.map((category) => (
                  <TableRow key={category._id}>
                    <TableCell>
                      <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-3">
                        <img
                          src={category.image}
                          alt={category.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-medium">{category.name}</p>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell className="text-muted-foreground">
                      {category.slug}
                    </TableCell>

                    <TableCell>
                      <Badge variant="secondary">
                        {category.order * 12} products
                      </Badge>
                    </TableCell>

                    <TableCell>
                      <Badge
                        variant="secondary"
                        className="bg-green-100 text-green-800"
                      >
                        Active
                      </Badge>
                    </TableCell>

                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEdit(category)}>
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDelete(category._id)} className="text-destructive">
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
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

        </CardContent>
      </Card>
    </div>
  );
}
