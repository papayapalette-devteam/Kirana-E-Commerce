import { useState } from "react";
import { 
  Plus, Trash2, Phone, Mail, MapPin, Edit2, Search, 
  TrendingUp, Package, Clock, Star, MoreVertical, 
  User, CheckCircle2, XCircle, Eye
} from "lucide-react";
import { Button } from "../../../UI/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../../UI/card";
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
import { Avatar, AvatarFallback, AvatarImage } from "../../../UI/avatar";
import { Progress } from "../../../UI/progress";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../../UI/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../UI/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../UI/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../UI/tabs";

const mockStaff = [
  {
    id: "1",
    name: "Rajesh Kumar",
    phone: "+91 98765 43210",
    email: "rajesh@quickmart.com",
    status: "on_delivery",
    zone: "Zone A - Central",
    joinDate: "2024-01-15",
    totalDeliveries: 1250,
    todayDeliveries: 8,
    rating: 4.8,
    assignedOrders: 3,
    completedToday: 5,
    onTimeRate: 94,
  },
  {
    id: "2",
    name: "Amit Singh",
    phone: "+91 98765 43211",
    email: "amit@quickmart.com",
    status: "active",
    zone: "Zone B - North",
    joinDate: "2024-02-20",
    totalDeliveries: 890,
    todayDeliveries: 6,
    rating: 4.6,
    assignedOrders: 2,
    completedToday: 4,
    onTimeRate: 91,
  },
  {
    id: "3",
    name: "Suresh Yadav",
    phone: "+91 98765 43212",
    email: "suresh@quickmart.com",
    status: "active",
    zone: "Zone A - Central",
    joinDate: "2024-03-10",
    totalDeliveries: 560,
    todayDeliveries: 5,
    rating: 4.5,
    assignedOrders: 1,
    completedToday: 4,
    onTimeRate: 88,
  },
  {
    id: "4",
    name: "Vikram Sharma",
    phone: "+91 98765 43213",
    email: "vikram@quickmart.com",
    status: "inactive",
    zone: "Zone C - South",
    joinDate: "2024-01-05",
    totalDeliveries: 1450,
    todayDeliveries: 0,
    rating: 4.7,
    assignedOrders: 0,
    completedToday: 0,
    onTimeRate: 92,
  },
  {
    id: "5",
    name: "Deepak Verma",
    phone: "+91 98765 43214",
    email: "deepak@quickmart.com",
    status: "on_delivery",
    zone: "Zone B - North",
    joinDate: "2024-04-01",
    totalDeliveries: 320,
    todayDeliveries: 7,
    rating: 4.4,
    assignedOrders: 2,
    completedToday: 5,
    onTimeRate: 85,
  },
];

const mockAssignedOrders = [
  { id: "1", orderNumber: "ORD-2024-001", customerName: "Priya Sharma", address: "A-123, Sector 21, Noida", status: "in_transit", scheduledTime: "2:00 PM - 3:00 PM", amount: 1250 },
  { id: "2", orderNumber: "ORD-2024-002", customerName: "Rahul Verma", address: "B-45, Sector 18, Noida", status: "pending", scheduledTime: "3:00 PM - 4:00 PM", amount: 890 },
  { id: "3", orderNumber: "ORD-2024-003", customerName: "Anita Gupta", address: "C-67, Sector 15, Noida", status: "picked", scheduledTime: "4:00 PM - 5:00 PM", amount: 1560 },
];

export default function AdminDeliveryStaff() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const getStatusColor = (status) => {
    switch (status) {
      case "active": return "bg-green-500";
      case "on_delivery": return "bg-blue-500";
      case "inactive": return "bg-gray-400";
      default: return "bg-gray-400";
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "active": return <Badge className="bg-green-100 text-green-700">Available</Badge>;
      case "on_delivery": return <Badge className="bg-blue-100 text-blue-700">On Delivery</Badge>;
      case "inactive": return <Badge variant="secondary">Inactive</Badge>;
      default: return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const getOrderStatusBadge = (status) => {
    switch (status) {
      case "pending": return <Badge variant="outline">Pending Pickup</Badge>;
      case "picked": return <Badge className="bg-yellow-100 text-yellow-700">Picked Up</Badge>;
      case "in_transit": return <Badge className="bg-blue-100 text-blue-700">In Transit</Badge>;
      case "delivered": return <Badge className="bg-green-100 text-green-700">Delivered</Badge>;
      default: return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const filteredStaff = mockStaff.filter((staff) => {
    const matchesSearch =
      staff.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      staff.phone.includes(searchQuery) ||
      staff.zone.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || staff.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const activeStaff = mockStaff.filter(s => s.status !== 'inactive').length;
  const onDeliveryStaff = mockStaff.filter(s => s.status === 'on_delivery').length;
  const totalDeliveriesToday = mockStaff.reduce((acc, s) => acc + s.todayDeliveries, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Delivery Staff</h1>
          <p className="text-muted-foreground">Manage your delivery team and track performance</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Staff
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[95vh] rounded-2xl p-2 overflow-hidden">
            <DialogHeader>
              <DialogTitle>Add Delivery Staff</DialogTitle>
              <DialogDescription>Add a new delivery person to your team.</DialogDescription>
            </DialogHeader>
            <div className="px-6 pb-6 overflow-y-auto max-h-[65vh]">
              <div className="space-y-2">
                <Label htmlFor="staffName">Full Name</Label>
                <Input id="staffName" placeholder="Enter full name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="staffPhone">Phone Number</Label>
                <Input id="staffPhone" placeholder="+91 98765 43210" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="staffEmail">Email Address</Label>
                <Input id="staffEmail" type="email" placeholder="email@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="staffZone">Assigned Zone</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select zone" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="zone_a">Zone A - Central</SelectItem>
                    <SelectItem value="zone_b">Zone B - North</SelectItem>
                    <SelectItem value="zone_c">Zone C - South</SelectItem>
                    <SelectItem value="zone_d">Zone D - Extended</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Switch id="staffActive" defaultChecked />
                <Label htmlFor="staffActive">Active</Label>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
              <Button onClick={() => setIsAddDialogOpen(false)}>Add Staff</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Staff</p>
                <p className="text-2xl font-bold">{mockStaff.length}</p>
              </div>
              <div className="p-3 rounded-full bg-primary/10">
                <User className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Now</p>
                <p className="text-2xl font-bold">{activeStaff}</p>
              </div>
              <div className="p-3 rounded-full bg-green-100">
                <CheckCircle2 className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">On Delivery</p>
                <p className="text-2xl font-bold">{onDeliveryStaff}</p>
              </div>
              <div className="p-3 rounded-full bg-blue-100">
                <Package className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Deliveries Today</p>
                <p className="text-2xl font-bold">{totalDeliveriesToday}</p>
              </div>
              <div className="p-3 rounded-full bg-orange-100">
                <TrendingUp className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name, phone, or zone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Available</SelectItem>
            <SelectItem value="on_delivery">On Delivery</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Staff Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Staff</TableHead>
                <TableHead>Zone</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-center">Today</TableHead>
                <TableHead className="text-center">Total</TableHead>
                <TableHead className="text-center">Rating</TableHead>
                <TableHead className="text-center">On-Time %</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStaff.map((staff) => (
                <TableRow key={staff.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Avatar>
                          <AvatarImage src={staff.avatar} />
                          <AvatarFallback>{staff.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-background ${getStatusColor(staff.status)}`} />
                      </div>
                      <div>
                        <p className="font-medium">{staff.name}</p>
                        <p className="text-sm text-muted-foreground">{staff.phone}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{staff.zone}</span>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(staff.status)}</TableCell>
                  <TableCell className="text-center">
                    <div className="flex items-center justify-center gap-1">
                      <span className="font-medium">{staff.completedToday}</span>
                      <span className="text-muted-foreground">/</span>
                      <span className="text-muted-foreground">{staff.assignedOrders + staff.completedToday}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-center font-medium">{staff.totalDeliveries}</TableCell>
                  <TableCell className="text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{staff.rating}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Progress value={staff.onTimeRate} className="w-16 h-2" />
                      <span className="text-sm">{staff.onTimeRate}%</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => { setSelectedStaff(staff); setIsViewDialogOpen(true); }}>
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit2 className="h-4 w-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Phone className="h-4 w-4 mr-2" />
                          Call
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Remove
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

      {/* Staff Detail Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Staff Details</DialogTitle>
          </DialogHeader>
          {selectedStaff && (
            <Tabs defaultValue="overview" className="w-full overflow-y-auto max-h-[65vh]">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="orders">Assigned Orders</TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="space-y-4 mt-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={selectedStaff.avatar} />
                    <AvatarFallback className="text-xl">{selectedStaff.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-lg font-semibold">{selectedStaff.name}</h3>
                    <p className="text-muted-foreground">{selectedStaff.zone}</p>
                    {getStatusBadge(selectedStaff.status)}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium">{selectedStaff.phone}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{selectedStaff.email}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Join Date</p>
                    <p className="font-medium">{new Date(selectedStaff.joinDate).toLocaleDateString()}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Total Deliveries</p>
                    <p className="font-medium">{selectedStaff.totalDeliveries}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 pt-4">
                  <Card>
                    <CardContent className="pt-4 text-center">
                      <Star className="h-6 w-6 mx-auto fill-yellow-400 text-yellow-400" />
                      <p className="text-2xl font-bold mt-2">{selectedStaff.rating}</p>
                      <p className="text-sm text-muted-foreground">Rating</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-4 text-center">
                      <Clock className="h-6 w-6 mx-auto text-green-600" />
                      <p className="text-2xl font-bold mt-2">{selectedStaff.onTimeRate}%</p>
                      <p className="text-sm text-muted-foreground">On-Time</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-4 text-center">
                      <Package className="h-6 w-6 mx-auto text-blue-600" />
                      <p className="text-2xl font-bold mt-2">{selectedStaff.todayDeliveries}</p>
                      <p className="text-sm text-muted-foreground">Today</p>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
              <TabsContent value="orders" className="mt-4">
                <div className="space-y-3">
                  {mockAssignedOrders.map((order) => (
                    <div key={order.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{order.orderNumber}</span>
                        {getOrderStatusBadge(order.status)}
                      </div>
                      <p className="text-sm font-medium">{order.customerName}</p>
                      <p className="text-sm text-muted-foreground">{order.address}</p>
                      <div className="flex items-center justify-between mt-2 pt-2 border-t">
                        <span className="text-sm text-muted-foreground">{order.scheduledTime}</span>
                        <span className="font-medium">₹{order.amount}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}