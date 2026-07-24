import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
// import Home from '../pages/HomePage/home';
// import CryptocurrencyExchangePage from '../pages/CryptocurrencyExchangeDevelopment/cryptocurrencyExchangePage';
// import BinanceClonePage from '../pages/BinanceCloneScript/binanceClonePage';
// import CryptocurrencyExchangeScriptPage from '../pages/CryptocurrencyExchangeScript/cryptocurrencyExchangeScriptPage';
// import NftMarketplaceScriptPage from '../pages/NftMarketplaceScript/NftMarketplaceScriptPage';
// import UniswapCloneScriptPage from '../pages/UniswapCloneScript/uniswapCloneScriptPage';
// import DAOMakerLaunchpadCloneScriptPage from '../pages/DAOMakerLaunchpadCloneScript/daoMakerLaunchpadCloneScriptPage';
// import HyperledgerFabricCloneScriptPage from '../pages/HyperledgerFabricCloneScript/hyperledgerFabricCloneScript';
// import CryptoLotteryCloneScriptPage from '../pages/CryptoLotteryCloneScript/cryptoLotteryCloneScriptPage';
// import AboutUsPage from '../pages/AboutUs/aboutUs';
// import RealWorldAssetTokenization from '../pages/RealWorldAssetTokenization/realWorldAssetTokenization';
import loader from "../assets/images/Loading_icon.gif";
// import Layout from './layout';
import AllProducts from '../pages/AllProducts/allProducts';
import AllCategories from '../pages/AllCategories/allCategory';
import ForgotPassword from '../pages/LoginSignup/forgotpassword';
import Login from '../pages/LoginSignup/login';
import Signup from '../pages/LoginSignup/signup';
import CreateCategory from '../pages/AllCategories/createCategory';
import CreateProduct from '../pages/AllProducts/createProduct';
import Home from '../pages/HomePage/home';
import AdminLayout from '../components/AdminLayout';
import AllUsers from '../pages/AllUsers/allUser';
import AllOrders from '../pages/AllOrders/allOrder';
// const Home = lazy(() => import('../pages/HomePage/home'));

const RouterFile: React.FC = () => {
  return (
    <Suspense fallback={
      <div className='hv-100 w-100 d-flex align-items-center justify-content-center'>
          <img src={loader} className='m-auto' />
      </div>
    }>
      <Router>
        <AdminLayout>
          <Routes>
              <Route path="/admin" element={<Login />} />
              <Route path="/admin/dashboard" element={<Home />} />
              <Route path="/admin/products/create" element={<CreateProduct />} />
              <Route path="/admin/products/edit/:id" element={<CreateProduct />} />
              <Route path="/admin/products" element={<AllProducts />} />
              <Route path="/admin/categories/create" element={<CreateCategory />} />
              <Route path="/admin/categories/edit/:id" element={<CreateCategory />} />
              <Route path="/admin/categories" element={<AllCategories />} />
              <Route path="/admin/customers" element={<AllUsers />} />
              <Route path="/admin/login" element={<Login />} />
              <Route path="/admin/signup" element={<Signup />} />
              <Route path="/admin/forgot-password" element={<ForgotPassword />} />
              <Route path="/admin/orders" element={<AllOrders />} />
          </Routes>
        </AdminLayout>
      </Router>
    </Suspense>
  );
};

export default RouterFile;