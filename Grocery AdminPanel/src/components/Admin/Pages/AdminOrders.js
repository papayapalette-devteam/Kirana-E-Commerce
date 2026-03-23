import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, Eye, MoreHorizontal, Truck, Package, CheckCircle, XCircle, Edit, Plus, Minus, Trash2, Save } from "lucide-react";
import { Button } from "../../../UI/button";
import { Input } from "../../../UI/input";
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
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../../UI/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../UI/select";
import { Badge } from "../../../UI/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../../UI/dialog";
import { Separator } from "../../../UI/separator";
import { Label } from "../../../UI/label";
import { useToast } from "../hooks/use-toast";
import { mockProducts } from "../constants/mockData";



const initialOrders= [
  {
    id: "ORD001",
    customer: "Rajesh Kumar",
    email: "rajesh@example.com",
    phone: "+91 98765 43210",
    items: [
      { name: "Tata Sampann Toor Dal", quantity: 2, price: 120, image: "/src/assets/products/toor-dal.jpg" },
      { name: "Fortune Basmati Rice 5kg", quantity: 1, price: 450, image: "/src/assets/products/basmati-rice.jpg" },
      { name: "Aashirvaad Atta 10kg", quantity: 1, price: 480, image: "/src/assets/products/atta-flour.jpg" },
      { name: "Amul Pure Ghee 1L", quantity: 1, price: 550, image: "/src/assets/products/ghee.jpg" },
    ],
    total: "₹1,720",
    subtotal: "₹1,720",
    deliveryCharges: "FREE",
    status: "delivered",
    paymentMethod: "UPI",
    date: "2024-01-15",
    address: "123 Main Street, Sector 21, Noida, UP 201301",
  },
  {
    id: "ORD002",
    customer: "Priya Sharma",
    email: "priya@example.com",
    phone: "+91 87654 32109",
    items: [
      { name: "Tata Tea Gold 500g", quantity: 2, price: 200, image: "/src/assets/products/tea-leaves.jpg" },
      { name: "Nescafe Classic Coffee", quantity: 1, price: 350, image: "/src/assets/products/coffee.jpg" },
    ],
    total: "₹890",
    subtotal: "₹750",
    deliveryCharges: "₹40",
    status: "processing",
    paymentMethod: "Card",
    date: "2024-01-15",
    address: "456 Park Avenue, Indiranagar, Bangalore 560038",
  },
  {
    id: "ORD003",
    customer: "Amit Patel",
    email: "amit@example.com",
    phone: "+91 76543 21098",
    items: [
      { name: "Saffola Gold Oil 5L", quantity: 1, price: 850, image: "/src/assets/products/cooking-oil.jpg" },
      { name: "MDH Garam Masala", quantity: 2, price: 85, image: "/src/assets/products/spices-masala.jpg" },
      { name: "Maggi Noodles Pack of 12", quantity: 2, price: 180, image: "/src/assets/products/instant-noodles.jpg" },
    ],
    total: "₹2,100",
    subtotal: "₹2,100",
    deliveryCharges: "FREE",
    status: "shipped",
    paymentMethod: "COD",
    date: "2024-01-14",
    address: "789 Gandhi Road, Andheri West, Mumbai 400053",
  },
  {
    id: "ORD004",
    customer: "Sunita Verma",
    email: "sunita@example.com",
    phone: "+91 65432 10987",
    items: [
      { name: "Kissan Tomato Ketchup 1kg", quantity: 1, price: 180, image: "/src/assets/products/tomato-ketchup.jpg" },
      { name: "Parle-G Biscuits Pack of 12", quantity: 1, price: 120, image: "/src/assets/products/biscuits.jpg" },
    ],
    total: "₹450",
    subtotal: "₹300",
    deliveryCharges: "₹40",
    status: "pending",
    paymentMethod: "UPI",
    date: "2024-01-14",
    address: "321 Nehru Street, T Nagar, Chennai 600017",
  },
  {
    id: "ORD005",
    customer: "Vikram Singh",
    email: "vikram@example.com",
    phone: "+91 54321 09876",
    items: [
      { name: "Premium Almonds 500g", quantity: 1, price: 650, image: "/src/assets/products/almonds.jpg" },
      { name: "Cashews 500g", quantity: 1, price: 750, image: "/src/assets/products/cashews.jpg" },
      { name: "Mixed Dry Fruits 1kg", quantity: 1, price: 400, image: "/src/assets/products/dry-fruits.jpg" },
    ],
    total: "₹1,800",
    subtotal: "₹1,800",
    deliveryCharges: "FREE",
    status: "delivered",
    paymentMethod: "Card",
    date: "2024-01-13",
    address: "654 Tagore Lane, Salt Lake, Kolkata 700064",
  },
  {
    id: "ORD006",
    customer: "Meera Joshi",
    email: "meera@example.com",
    phone: "+91 43210 98765",
    items: [
      { name: "Surf Excel Detergent 4kg", quantity: 1, price: 650, image: "/src/assets/products/detergent.jpg" },
      { name: "Vim Dishwash Gel 1.5L", quantity: 2, price: 280, image: "/src/assets/products/dishwash.jpg" },
    ],
    total: "₹1,560",
    subtotal: "₹1,560",
    deliveryCharges: "FREE",
    status: "cancelled",
    paymentMethod: "UPI",
    date: "2024-01-13",
    address: "987 Patel Road, Vastrapur, Ahmedabad 380015",
  },
];

// Available products for adding to order
const availableProducts = mockProducts.map(p => ({
  name: p.name,
  price: p.price,
  image: p.images[0] || "",
}));

const getStatusColor =(status) => {
  switch (status) {
    case "delivered":
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
    case "shipped":
      return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
    case "processing":
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
    case "pending":
      return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
    case "cancelled":
      return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export default function AdminOrders() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [orders, setOrders] = useState(initialOrders);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingItems, setEditingItems] = useState([]);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [selectedProductToAdd, setSelectedProductToAdd] = useState("");
  const { toast } = useToast();

  // Handle URL param to auto-open order details
  useEffect(() => {
    const orderId = searchParams.get("order");
    if (orderId) {
      const order = orders.find((o) => o.id === orderId);
      if (order) {
        setSelectedOrder(order);
      }
      setSearchParams({});
    }
  }, [searchParams, setSearchParams, orders]);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleEditOrder = () => {
    if (selectedOrder) {
      setEditingItems([...selectedOrder.items]);
      setIsEditMode(true);
    }
  };

  const handleUpdateQuantity = (index ,delta) => {
    setEditingItems((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    );
  };

  const handleRemoveItem = (index) => {
    setEditingItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAddProduct = () => {
    const product = availableProducts.find((p) => p.name === selectedProductToAdd);
    if (product) {
      const existingIndex = editingItems.findIndex((item) => item.name === product.name);
      if (existingIndex >= 0) {
        handleUpdateQuantity(existingIndex, 1);
      } else {
        setEditingItems((prev) => [
          ...prev,
          { name: product.name, quantity: 1, price: product.price, image: product.image },
        ]);
      }
      setSelectedProductToAdd("");
      setIsAddProductOpen(false);
      toast({ title: "Product Added", description: `${product.name} added to order.` });
    }
  };

  const calculateTotal = (items) => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryCharges = subtotal >= 999 ? 0 : 40;
    return { subtotal, deliveryCharges, total: subtotal + deliveryCharges };
  };

  const handleSaveOrder = () => {
    if (!selectedOrder || editingItems.length === 0) {
      toast({ title: "Error", description: "Order must have at least one item.", variant: "destructive" });
      return;
    }

    const { subtotal, deliveryCharges, total } = calculateTotal(editingItems);

    const updatedOrder= {
      ...selectedOrder,
      items: editingItems,
      subtotal: `₹${subtotal.toLocaleString()}`,
      deliveryCharges: deliveryCharges === 0 ? "FREE" : `₹${deliveryCharges}`,
      total: `₹${total.toLocaleString()}`,
    };

    setOrders((prev) =>
      prev.map((o) => (o.id === selectedOrder.id ? updatedOrder : o))
    );
    setSelectedOrder(updatedOrder);
    setIsEditMode(false);
    toast({ title: "Order Updated", description: `Order ${selectedOrder.id} has been updated.` });
  };

  const handleCancelEdit = () => {
    setIsEditMode(false);
    setEditingItems([]);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Orders</h1>
        <p className="text-muted-foreground">Manage and track customer orders</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-yellow-100 dark:bg-yellow-900">
                <Package className="h-6 w-6 text-yellow-600 dark:text-yellow-300" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold">12</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900">
                <Truck className="h-6 w-6 text-blue-600 dark:text-blue-300" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Shipped</p>
                <p className="text-2xl font-bold">28</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-green-100 dark:bg-green-900">
                <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-300" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Delivered</p>
                <p className="text-2xl font-bold">156</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-red-100 dark:bg-red-900">
                <XCircle className="h-6 w-6 text-red-600 dark:text-red-300" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Cancelled</p>
                <p className="text-2xl font-bold">8</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search orders..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="shipped">Shipped</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{order.customer}</p>
                      <p className="text-sm text-muted-foreground">{order.phone}</p>
                    </div>
                  </TableCell>
                  <TableCell>{order.items.length} items</TableCell>
                  <TableCell className="font-medium">{order.total}</TableCell>
                  <TableCell>{order.paymentMethod}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(order.status)} variant="secondary">
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{order.date}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setSelectedOrder(order)}>
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        {order.status !== "delivered" && order.status !== "cancelled" && (
                          <DropdownMenuItem onClick={() => {
                            setSelectedOrder(order);
                            setEditingItems([...order.items]);
                            setIsEditMode(true);
                          }}>
                            <Edit className="h-4 w-4 mr-2" />
                            Edit Order
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Package className="h-4 w-4 mr-2" />
                          Mark Processing
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Truck className="h-4 w-4 mr-2" />
                          Mark Shipped
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Mark Delivered
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                          <XCircle className="h-4 w-4 mr-2" />
                          Cancel Order
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Order Details Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={() => { setSelectedOrder(null); setIsEditMode(false); }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <div>
                <DialogTitle>Order Details - {selectedOrder?.id}</DialogTitle>
                <DialogDescription>
                  Placed on {selectedOrder?.date}
                </DialogDescription>
              </div>
              {!isEditMode && selectedOrder?.status !== "delivered" && selectedOrder?.status !== "cancelled" && (
                <Button size="sm" variant="outline" onClick={handleEditOrder}>
                  <Edit className="h-4 w-4 mr-1" />
                  Edit Order
                </Button>
              )}
            </div>
          </DialogHeader>
          {selectedOrder && (
            <div className="px-6 pb-6 overflow-y-auto max-h-[65vh]">
              {/* Customer Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Customer</p>
                  <p className="font-medium">{selectedOrder.customer}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium">{selectedOrder.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{selectedOrder.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Payment</p>
                  <p className="font-medium">{selectedOrder.paymentMethod}</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Delivery Address</p>
                <p className="font-medium">{selectedOrder.address}</p>
              </div>

              <Separator />

              {/* Order Items */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold">
                    Order Items ({isEditMode ? editingItems.length : selectedOrder.items.length})
                  </h4>
                  {isEditMode && (
                    <Button size="sm" variant="outline" onClick={() => setIsAddProductOpen(true)}>
                      <Plus className="h-4 w-4 mr-1" />
                      Add Product
                    </Button>
                  )}
                </div>
                <div className="space-y-3">
                  {(isEditMode ? editingItems : selectedOrder.items).map((item, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-background shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{item.name}</p>
                        <p className="text-xs text-muted-foreground">₹{item.price} each</p>
                      </div>
                      {isEditMode ? (
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1 bg-background rounded-lg border">
                            <Button
                              size="icon"
                              variant="ghost"
                              className="h-8 w-8"
                              onClick={() => handleUpdateQuantity(index, -1)}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                            <Button
                              size="icon"
                              variant="ghost"
                              className="h-8 w-8"
                              onClick={() => handleUpdateQuantity(index, 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            onClick={() => handleRemoveItem(index)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                          <p className="font-semibold">₹{item.price * item.quantity}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Order Summary */}
              <div className="space-y-2 text-sm">
                {isEditMode ? (
                  <>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>₹{calculateTotal(editingItems).subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Delivery Charges</span>
                      <span className={calculateTotal(editingItems).deliveryCharges === 0 ? "text-green-600" : ""}>
                        {calculateTotal(editingItems).deliveryCharges === 0 ? "FREE" : `₹${calculateTotal(editingItems).deliveryCharges}`}
                      </span>
                    </div>
                    <Separator />
                    <div className="flex justify-between pt-2">
                      <span className="font-semibold">Total Amount</span>
                      <span className="text-xl font-bold">₹{calculateTotal(editingItems).total.toLocaleString()}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>{selectedOrder.subtotal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Delivery Charges</span>
                      <span className={selectedOrder.deliveryCharges === "FREE" ? "text-green-600" : ""}>
                        {selectedOrder.deliveryCharges}
                      </span>
                    </div>
                    <Separator />
                    <div className="flex justify-between pt-2">
                      <span className="font-semibold">Total Amount</span>
                      <span className="text-xl font-bold">{selectedOrder.total}</span>
                    </div>
                  </>
                )}
              </div>

              {/* Status & Actions */}
              <div className="flex items-center justify-between pt-4 border-t">
                <div>
                  <p className="text-sm text-muted-foreground">Order Status</p>
                  <Badge className={`mt-1 ${getStatusColor(selectedOrder.status)}`} variant="secondary">
                    {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
                  </Badge>
                </div>
                <div className="flex gap-2">
                  {isEditMode ? (
                    <>
                      <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                        Cancel
                      </Button>
                      <Button size="sm" onClick={handleSaveOrder}>
                        <Save className="h-4 w-4 mr-1" />
                        Save Changes
                      </Button>
                    </>
                  ) : (
                    selectedOrder.status !== "delivered" && selectedOrder.status !== "cancelled" && (
                      <Button size="sm" variant="outline">
                        <Truck className="h-4 w-4 mr-1" />
                        Update Status
                      </Button>
                    )
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Product Dialog */}
      <Dialog open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add Product to Order</DialogTitle>
            <DialogDescription>
              Select a product to add to this order.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Select Product</Label>
              <Select value={selectedProductToAdd} onValueChange={setSelectedProductToAdd}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a product..." />
                </SelectTrigger>
                <SelectContent className="max-h-60">
                  {availableProducts.map((product) => (
                    <SelectItem key={product.name} value={product.name}>
                      {product.name} - ₹{product.price}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddProductOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddProduct} disabled={!selectedProductToAdd}>
              Add to Order
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
