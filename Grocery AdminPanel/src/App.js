import React from "react";
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from "react-router-dom";

import Admindashboard from "./components/Admin/Pages/admindashboard";

import SignIn from "./components/other component/signin";
import ProtectedRoute from "./components/other component/protected_route";
import { AdminLayout } from "./components/Admin/AdminLayout";
import AdminProducts from "./components/Admin/Pages/adminproduct";
import AdminCategories from "./components/Admin/Pages/AdminCategories";
import AdminOrders from "./components/Admin/Pages/AdminOrders";
import AdminUsers from "./components/Admin/Pages/AdminUsers";
import AdminBanners from "./components/Admin/Pages/AdminBanners";
import AdminOffers from "./components/Admin/Pages/AdminOffers";
import AdminPopular from "./components/Admin/Pages/AdminPopular";
import AdminEssentials from "./components/Admin/Pages/AdminEssentials";
import AdminDelivery from "./components/Admin/Pages/AdminDelivery";
import AdminDeliveryStaff from "./components/Admin/Pages/AdminDeliveryStaff";
import AdminSettings from "./components/Admin/Pages/AdminSettingsPage";
import { Toaster } from "./UI/toaster";




function App() {
  return (

    <>
    
   <Toaster/>
    <BrowserRouter>
      <Routes>
         <Route path="/" element={<SignIn/>}></Route>
    
      <Route element={<ProtectedRoute />}>
       {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Admindashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="banners" element={<AdminBanners />} />
          <Route path="offers" element={<AdminOffers />} />
          <Route path="popular" element={<AdminPopular />} />
          <Route path="essentials" element={<AdminEssentials />} />
          <Route path="delivery-settings" element={<AdminDelivery />} />
          <Route path="delivery-staff" element={<AdminDeliveryStaff />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

    </Route>

      </Routes>
   
      
        
    </BrowserRouter>
</>
   
  );
}

export default App;
