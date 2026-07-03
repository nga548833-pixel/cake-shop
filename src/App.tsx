import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './page/Home';

import About from './page/About';
import Shop from './page/Shop';
import ShopDetails from './page/ShopDetails';
import ShoppingCart from './page/ShoppingCart';
import Checkout from './page/Checkout';
import Wishlist from './page/Wishlist';
import Class from './page/Class';
import Blog from './page/Blog';
import BlogDetails from './page/BlogDetails';
import Contact from './page/Contact';
import ThankYou from './page/ThankYou';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="shop" element={<Shop />} />
          <Route path="shop-details/:id" element={<ShopDetails />} />
          <Route path="shopping-cart" element={<ShoppingCart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="class" element={<Class />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog-details" element={<BlogDetails />} />
          <Route path="contact" element={<Contact />} />
          <Route path="thank-you" element={<ThankYou />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;