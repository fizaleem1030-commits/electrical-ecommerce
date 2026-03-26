import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from "./components/layout/CartContext"; 

// 1. Layouts
import CustomerLayout from "./components/layout/CustomerLayout";
import AdminLayout from "./components/layout/AdminLayout";

// 2. Customer Pages
import Home from "./pages/customer/Home";
import ProductDetail from "./pages/customer/ProductDetail";
import CategoryPage from "./pages/customer/CategoryPage";
import Blog from "./pages/customer/Blog";
import BlogDetails from "./pages/customer/BlogDetails";
import About from "./pages/customer/About";
import Contact from "./pages/customer/Contact";

// 3. Admin Pages
import AdminDashboard from "./pages/admin/Dashboard";
import AddProduct from "./pages/admin/AddProduct";

// 4. Other Components
import HeroSlider from "./components/home/HeroSlider";
import OrderList from './pages/admin/OrderList';
import CustomerList from './pages/admin/CustomerList';

function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          
          {/* CUSTOMER ROUTES: Wrapper Layout apply ho gaya hai */}
          <Route element={<CustomerLayout />}>
            <Route path="/" element={
              <>
                <HeroSlider />
                <Home />
                <div className="py-10 text-center">
                  <h1 className="text-4xl font-black text-slate-900 mb-4 uppercase">
                    Welcome to AK <span className="text-orange-500">ElectroHub</span>
                  </h1>
                </div>
              </>
            } />
            <Route path="/category/:categoryName" element={<CategoryPage />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/product/:id" element={<ProductDetail />} />
          </Route>

          {/* ADMIN ROUTES: Sidebar wala layout yahan se shuru hota hai */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="add-product" element={<AddProduct />} />
            <Route path="orders"  element={<OrderList />} />
            <Route path="customers" element={<CustomerList />} />
          </Route>

        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;