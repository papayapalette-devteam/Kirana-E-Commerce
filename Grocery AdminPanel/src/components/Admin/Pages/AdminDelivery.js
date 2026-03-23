import React, { useState } from "react";
import {
  Plus,
  Trash2,
  Clock,
  MapPin,
  Truck,
  Link2,
  Users,
  ExternalLink,
  CheckCircle2,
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
import { Separator } from "../../../UI/separator";

/* ---------------- STATIC DATA ---------------- */

const deliverySlots = [
  { id: "1", name: "Morning Express", time: "7:00 AM - 10:00 AM", active: true },
  { id: "2", name: "Morning", time: "10:00 AM - 12:00 PM", active: true },
  { id: "3", name: "Afternoon", time: "12:00 PM - 3:00 PM", active: true },
  { id: "4", name: "Evening", time: "3:00 PM - 6:00 PM", active: true },
  { id: "5", name: "Night", time: "6:00 PM - 9:00 PM", active: true },
  { id: "6", name: "Late Night", time: "9:00 PM - 11:00 PM", active: false },
];

const deliveryZones = [
  { id: "1", name: "Zone A - Central", pincodes: "110001,110002,110003", charge: 0, minOrder: 299, active: true },
  { id: "2", name: "Zone B - North", pincodes: "110004,110005,110006", charge: 25, minOrder: 199, active: true },
  { id: "3", name: "Zone C - South", pincodes: "110007,110008,110009", charge: 40, minOrder: 149, active: true },
  { id: "4", name: "Zone D - Extended", pincodes: "201301,201302", charge: 60, minOrder: 99, active: false },
];

/* ---------------- COMPONENT ---------------- */

export default function AdminDelivery() {
  const [deliveryMode, setDeliveryMode] = useState("self");
  const [selectedPartner, setSelectedPartner] = useState("nimbuspost");
  const [partnerApiKey, setPartnerApiKey] = useState("");

  const [isSlotDialogOpen, setIsSlotDialogOpen] = useState(false);
  const [isZoneDialogOpen, setIsZoneDialogOpen] = useState(false);

  const deliveryPartners = [
    {
      id: "nimbuspost",
      name: "NimbusPost",
      url: "https://nimbuspost.com/",
      description: "Aggregator with 25+ courier partners",
    },
    {
      id: "shiprocket",
      name: "Shiprocket",
      url: "https://shiprocket.in/",
      description: "eCommerce shipping solution",
    },
    {
      id: "delhivery",
      name: "Delhivery",
      url: "https://www.delhivery.com/",
      description: "Pan-India logistics provider",
    },
    {
      id: "ecom_express",
      name: "Ecom Express",
      url: "https://ecomexpress.in/",
      description: "End-to-end logistics solutions",
    },
  ];

  return (
      <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Delivery Settings</h1>
        <p className="text-muted-foreground">Configure delivery mode, slots, zones, and charges</p>
      </div>

      {/* Delivery Mode Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Truck className="h-5 w-5" />
            Delivery Mode
          </CardTitle>
          <CardDescription>Choose how you want to handle deliveries</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Self Delivery Option */}
            <div 
              className={`relative p-4 border-2 rounded-xl cursor-pointer transition-all ${
                deliveryMode === 'self' 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border hover:border-primary/50'
              }`}
              onClick={() => setDeliveryMode('self')}
            >
              {deliveryMode === 'self' && (
                <CheckCircle2 className="absolute top-3 right-3 h-5 w-5 text-primary" />
              )}
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold">Self Delivery</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Use your own delivery staff (store boys) to deliver orders. Best for local deliveries.
                  </p>
                  <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                    <li>• No third-party integration required</li>
                    <li>• Full control over delivery experience</li>
                    <li>• Ideal for hyperlocal delivery</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Delivery Partner Option */}
            <div 
              className={`relative p-4 border-2 rounded-xl cursor-pointer transition-all ${
                deliveryMode === 'partner' 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border hover:border-primary/50'
              }`}
              onClick={() => setDeliveryMode('partner')}
            >
              {deliveryMode === 'partner' && (
                <CheckCircle2 className="absolute top-3 right-3 h-5 w-5 text-primary" />
              )}
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Link2 className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold">Delivery Partner API</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Integrate with logistics partners for automated shipping and tracking.
                  </p>
                  <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                    <li>• Automated order dispatch</li>
                    <li>• Real-time tracking for customers</li>
                    <li>• Scale to pan-India delivery</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Self Delivery Staff Settings */}
      {deliveryMode === 'self' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Self Delivery Settings
            </CardTitle>
            <CardDescription>Configure your own delivery staff and operations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="maxDeliveryRadius">Max Delivery Radius (km)</Label>
                <Input id="maxDeliveryRadius" type="number" defaultValue="10" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="deliveryStaffCount">Number of Delivery Staff</Label>
                <Input id="deliveryStaffCount" type="number" defaultValue="5" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ordersPerStaff">Max Orders per Staff/Day</Label>
                <Input id="ordersPerStaff" type="number" defaultValue="15" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="avgDeliveryTime">Avg Delivery Time (mins)</Label>
                <Input id="avgDeliveryTime" type="number" defaultValue="45" />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Switch id="showDeliveryBoy" defaultChecked />
                <Label htmlFor="showDeliveryBoy">Show Delivery Person Details to Customer</Label>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Switch id="enableOtp" defaultChecked />
                <Label htmlFor="enableOtp">Enable OTP Verification on Delivery</Label>
              </div>
            </div>
            <div className="flex gap-3">
              <Button>Save Self Delivery Settings</Button>
              <Button variant="outline" asChild>
                <a href="/admin/delivery-staff">
                  <Users className="h-4 w-4 mr-2" />
                  Manage Delivery Staff
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Delivery Partner API Settings */}
      {deliveryMode === 'partner' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Link2 className="h-5 w-5" />
              Delivery Partner Integration
            </CardTitle>
            <CardDescription>Connect your preferred logistics partner API</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Label>Select Delivery Partner</Label>
              <div className="grid grid-cols-2 gap-3">
                {deliveryPartners.map((partner) => (
                  <div
                    key={partner.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-all ${
                      selectedPartner === partner.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                    onClick={() => setSelectedPartner(partner.id)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{partner.name}</span>
                      {selectedPartner === partner.id && (
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{partner.description}</p>
                    <a 
                      href={partner.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-primary mt-2 hover:underline"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Visit Website <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="apiKey">API Key</Label>
                <Input 
                  id="apiKey" 
                  type="password" 
                  placeholder="Enter your API key" 
                  value={partnerApiKey}
                  onChange={(e) => setPartnerApiKey(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Get your API key from the {deliveryPartners.find(p => p.id === selectedPartner)?.name} dashboard
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="webhookUrl">Webhook URL (for tracking updates)</Label>
                <Input 
                  id="webhookUrl" 
                  type="url" 
                  placeholder="https://your-store.com/api/delivery-webhook"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="pickupPincode">Pickup Pincode</Label>
                  <Input id="pickupPincode" placeholder="110001" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pickupAddress">Pickup Address</Label>
                  <Input id="pickupAddress" placeholder="Your store address" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Switch id="autoDispatch" />
                <Label htmlFor="autoDispatch">Auto-dispatch orders to partner</Label>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline">Test Connection</Button>
              <Button>Save Partner Settings</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* General Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Truck className="h-5 w-5" />
            General Delivery Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="minOrder">Minimum Order Value (₹)</Label>
              <Input id="minOrder" type="number" defaultValue="99" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="freeDelivery">Free Delivery Above (₹)</Label>
              <Input id="freeDelivery" type="number" defaultValue="299" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="defaultCharge">Default Delivery Charge (₹)</Label>
              <Input id="defaultCharge" type="number" defaultValue="40" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="expressCharge">Express Delivery Charge (₹)</Label>
              <Input id="expressCharge" type="number" defaultValue="60" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Switch id="expressEnabled" defaultChecked />
              <Label htmlFor="expressEnabled">Enable Express Delivery</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch id="codEnabled" defaultChecked />
              <Label htmlFor="codEnabled">Enable Cash on Delivery</Label>
            </div>
          </div>
          <Button>Save Settings</Button>
        </CardContent>
      </Card>

      {/* Delivery Slots */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Delivery Time Slots
            </CardTitle>
            <CardDescription>Manage available delivery time slots</CardDescription>
          </div>
          <Dialog open={isSlotDialogOpen} onOpenChange={setIsSlotDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Slot
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Delivery Slot</DialogTitle>
                <DialogDescription>Create a new delivery time slot.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="slotName">Slot Name</Label>
                  <Input id="slotName" placeholder="e.g., Morning Express" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="startTime">Start Time</Label>
                    <Input id="startTime" type="time" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endTime">End Time</Label>
                    <Input id="endTime" type="time" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Switch id="slotActive" defaultChecked />
                  <Label htmlFor="slotActive">Active</Label>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsSlotDialogOpen(false)}>Cancel</Button>
                <Button onClick={() => setIsSlotDialogOpen(false)}>Save Slot</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {deliverySlots.map((slot) => (
              <div
                key={slot.id}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <h4 className="font-medium">{slot.name}</h4>
                    <p className="text-sm text-muted-foreground">{slot.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant={slot.active ? "default" : "secondary"}>
                    {slot.active ? "Active" : "Inactive"}
                  </Badge>
                  <Switch checked={slot.active} />
                  <Button variant="ghost" size="icon" className="text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Delivery Zones */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Delivery Zones
            </CardTitle>
            <CardDescription>Configure delivery zones with custom charges</CardDescription>
          </div>
          <Dialog open={isZoneDialogOpen} onOpenChange={setIsZoneDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Zone
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Delivery Zone</DialogTitle>
                <DialogDescription>Create a new delivery zone with custom settings.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="zoneName">Zone Name</Label>
                  <Input id="zoneName" placeholder="e.g., Zone A - Central" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pincodes">Pincodes (comma separated)</Label>
                  <Input id="pincodes" placeholder="110001, 110002, 110003" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="zoneCharge">Delivery Charge (₹)</Label>
                    <Input id="zoneCharge" type="number" placeholder="0" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="zoneMinOrder">Min Order (₹)</Label>
                    <Input id="zoneMinOrder" type="number" placeholder="99" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Switch id="zoneActive" defaultChecked />
                  <Label htmlFor="zoneActive">Active</Label>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsZoneDialogOpen(false)}>Cancel</Button>
                <Button onClick={() => setIsZoneDialogOpen(false)}>Save Zone</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {deliveryZones.map((zone) => (
              <div
                key={zone.id}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <h4 className="font-medium">{zone.name}</h4>
                    <p className="text-sm text-muted-foreground">{zone.pincodes}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-medium">
                      {zone.charge === 0 ? "Free" : `₹${zone.charge}`}
                    </p>
                    <p className="text-xs text-muted-foreground">Min: ₹{zone.minOrder}</p>
                  </div>
                  <Badge variant={zone.active ? "default" : "secondary"}>
                    {zone.active ? "Active" : "Inactive"}
                  </Badge>
                  <Button variant="ghost" size="icon" className="text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}