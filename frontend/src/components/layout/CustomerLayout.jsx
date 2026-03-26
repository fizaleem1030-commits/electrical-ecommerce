import React from 'react';
import Navbar from '/src/components/common/Navbar';
import Footer from '/src/components/common/Footer';
import CartDrawer from '/src/components/layout/CartDrawer';
import { Outlet } from 'react-router-dom';

const CustomerLayout = () => {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="min-h-screen">
        <Outlet /> {/* Yahan Customer ke routes render honge */}
      </main>
      <Footer />
    </>
  );
};

export default CustomerLayout;