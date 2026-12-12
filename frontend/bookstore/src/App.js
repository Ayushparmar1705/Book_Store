import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ShopProvider } from './context/ShopContext';
import { SellerAuthProvider } from './Seller/SellerAuthContext';
import ScrollTop from './User/Component/ScrollTop';

// User Storefront Components
import Headerlayout from './User/Component/Headerlayout';
import Home from './User/Component/Home';
import Shop from './User/Component/Shop';
import Bookdetails from './User/Component/Bookdetails';
import Showcart from './User/Component/Showcart';
import Checkout from './User/Component/Checkout';
import Sucesspayment from './User/Component/Sucesspayment';
import Wishlist from './User/Component/Wishlist';
import OrderHistory from './User/Component/OrderHistory';
import Profile from './User/Component/Profile';
import Userlogin from './User/Component/Userlogin';
import Usersignup from './User/Component/Usersignup';
import ForgotPassword from './User/Component/ForgotPassword';
import ResetPassword from './User/Component/ResetPassword';
import Logout from './User/Component/Logout';

// Separated Store Owner (Admin) Components
import StoreOwnerLayout from './StoreOwner/StoreOwnerLayout';
import ManagePromotions from './StoreOwner/ManagePromotions';
import Adminlogin from './Admin/Component/AdminLogin/Adminlogin';
import Dashboard from './Admin/Component/AdminLogin/Dashboard';
import Addbooks from './Admin/Component/Books/Addbooks';
import Listbooks from './Admin/Component/Books/Listbooks';
import Updatebook from './Admin/Component/Books/Updatebook';
import Deletebooks from './Admin/Component/Books/Deletebooks';
import Searchbook from './Admin/Component/Books/Searchbook';
import Addcategory from './Admin/Component/Category/Addcategory';
import Listcategory from './Admin/Component/Category/Listcategory';
import Manageuser from './Admin/Component/ManageUsers/Manageuser';
import ManageUserOrders from './Admin/Component/ManageUsers/Manageuser_orders';
import Edituser from './Admin/Component/ManageUsers/Edituser';
import Deleteuser from './Admin/Component/ManageUsers/Deleteuser';

// Seller / Book Owner Dedicated Portal Components
import SellerLayout from './Seller/SellerLayout';
import SellerLogin from './Seller/SellerLogin';
import SellerRegister from './Seller/SellerRegister';
import SellerDashboard from './Seller/SellerDashboard';
import SellerBooks from './Seller/SellerBooks';
import SellerAddBook from './Seller/SellerAddBook';
import SellerEditBook from './Seller/SellerEditBook';
import SellerOrders from './Seller/SellerOrders';
import SellerPromotions from './Seller/SellerPromotions';
import SellerEarnings from './Seller/SellerEarnings';
import SellerProfile from './Seller/SellerProfile';

export default function App() {
  return (
    <AuthProvider>
      <SellerAuthProvider>
        <ShopProvider>
          <ScrollTop />
          <Routes>
            {/* ========================================= */}
            {/* USER STOREFRONT ROUTES (Customer Module) */}
            {/* ========================================= */}
            <Route path="/" element={<Headerlayout><Home /></Headerlayout>} />
            <Route path="/home" element={<Headerlayout><Home /></Headerlayout>} />
            <Route path="/shop" element={<Headerlayout><Shop /></Headerlayout>} />
            <Route path="/bookdetail/:id" element={<Headerlayout><Bookdetails /></Headerlayout>} />
            <Route path="/user-cart" element={<Headerlayout><Showcart /></Headerlayout>} />
            <Route path="/cart" element={<Headerlayout><Showcart /></Headerlayout>} />
            <Route path="/wishlist" element={<Headerlayout><Wishlist /></Headerlayout>} />
            <Route path="/checkout" element={<Headerlayout><Checkout /></Headerlayout>} />
            <Route path="/success" element={<Headerlayout><Sucesspayment /></Headerlayout>} />
            <Route path="/orders" element={<Headerlayout><OrderHistory /></Headerlayout>} />
            <Route path="/profile" element={<Headerlayout><Profile /></Headerlayout>} />
            
            {/* Customer Auth */}
            <Route path="/users/login" element={<Headerlayout><Userlogin /></Headerlayout>} />
            <Route path="/users/signup" element={<Headerlayout><Usersignup /></Headerlayout>} />
            <Route path="/forgotpassword" element={<Headerlayout><ForgotPassword /></Headerlayout>} />
            <Route path="/resetpassword/:token" element={<Headerlayout><ResetPassword /></Headerlayout>} />
            <Route path="/user-logout" element={<Headerlayout><Logout /></Headerlayout>} />

            {/* ========================================= */}
            {/* SELLER / BOOK OWNER DEDICATED MODULE */}
            {/* ========================================= */}
            <Route path="/seller/login" element={<SellerLogin />} />
            <Route path="/seller/register" element={<SellerRegister />} />
            <Route path="/owner/login" element={<SellerLogin />} />
            <Route path="/owner/register" element={<SellerRegister />} />
            <Route path="/seller" element={<Navigate to="/seller/dashboard" replace />} />
            <Route path="/owner" element={<Navigate to="/seller/dashboard" replace />} />
            
            <Route path="/seller/dashboard" element={<SellerLayout><SellerDashboard /></SellerLayout>} />
            <Route path="/owner/dashboard" element={<SellerLayout><SellerDashboard /></SellerLayout>} />
            
            <Route path="/seller/books" element={<SellerLayout><SellerBooks /></SellerLayout>} />
            <Route path="/owner/books" element={<SellerLayout><SellerBooks /></SellerLayout>} />

            <Route path="/seller/add-book" element={<SellerLayout><SellerAddBook /></SellerLayout>} />
            <Route path="/seller/edit-book/:id" element={<SellerLayout><SellerEditBook /></SellerLayout>} />

            <Route path="/seller/orders" element={<SellerLayout><SellerOrders /></SellerLayout>} />
            <Route path="/owner/orders" element={<SellerLayout><SellerOrders /></SellerLayout>} />

            <Route path="/seller/promotions" element={<SellerLayout><SellerPromotions /></SellerLayout>} />
            <Route path="/owner/promotions" element={<SellerLayout><SellerPromotions /></SellerLayout>} />

            <Route path="/seller/earnings" element={<SellerLayout><SellerEarnings /></SellerLayout>} />
            <Route path="/seller/profile" element={<SellerLayout><SellerProfile /></SellerLayout>} />

            {/* ========================================= */}
            {/* ADMIN / STORE PLATFORM OWNER MODULE */}
            {/* ========================================= */}
            <Route path="/admin" element={<Adminlogin />} />
            <Route path="/admin/login" element={<Adminlogin />} />
            <Route path="/store-owner" element={<StoreOwnerLayout><Dashboard /></StoreOwnerLayout>} />
            <Route path="/dashboard" element={<StoreOwnerLayout><Dashboard /></StoreOwnerLayout>} />
            <Route path="/store-owner/promotions" element={<StoreOwnerLayout><ManagePromotions /></StoreOwnerLayout>} />
            <Route path="/dashboard/promotions" element={<StoreOwnerLayout><ManagePromotions /></StoreOwnerLayout>} />
            <Route path="/dashboard/addbooks" element={<StoreOwnerLayout><Addbooks /></StoreOwnerLayout>} />
            <Route path="/dashboard/bookslist" element={<StoreOwnerLayout><Listbooks /></StoreOwnerLayout>} />
            <Route path="/dashboard/onebook/:id" element={<StoreOwnerLayout><Updatebook /></StoreOwnerLayout>} />
            <Route path="/dashboard/deletebook/:id" element={<StoreOwnerLayout><Deletebooks /></StoreOwnerLayout>} />
            <Route path="/dashboard/search" element={<StoreOwnerLayout><Searchbook /></StoreOwnerLayout>} />
            <Route path="/dashboard/addcategory" element={<StoreOwnerLayout><Addcategory /></StoreOwnerLayout>} />
            <Route path="/dashboard/listcategory" element={<StoreOwnerLayout><Listcategory /></StoreOwnerLayout>} />
            <Route path="/dashboard/userorders" element={<StoreOwnerLayout><ManageUserOrders /></StoreOwnerLayout>} />
            <Route path="/admin/all-users" element={<StoreOwnerLayout><Manageuser /></StoreOwnerLayout>} />
            <Route path="/admin/edituser/:id" element={<StoreOwnerLayout><Edituser /></StoreOwnerLayout>} />
            <Route path="/admin/deleteuser/:id" element={<StoreOwnerLayout><Deleteuser /></StoreOwnerLayout>} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ShopProvider>
      </SellerAuthProvider>
    </AuthProvider>
  );
}
