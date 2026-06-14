import React, { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from './layouts/Sidebar'
import Header from './layouts/Header'
import "./assets/tailwind.css"

// 1️⃣ Mengubah impor halaman menggunakan React.lazy() sesuai instruksi tugas
const Dashboard = React.lazy(() => import('./pages/Dashboard'))
const Orders = React.lazy(() => import('./pages/Orders'))
const Customers = React.lazy(() => import('./pages/Customers'))
const Products = React.lazy(() => import('./pages/Products'))
const ProductDetail = React.lazy(() => import('./pages/ProductDetail'))
const Notes = React.lazy(() => import('./pages/Notes')) 

function App() {
  return (
    <div id="app-container" className="bg-gray-100 min-h-screen flex">
      <div id="layout-wrapper" className="flex flex-row flex-1">
        <Sidebar />
        <div id="main-content" className="flex-1 p-4">
          <Header />
          
          {/* 2️⃣ Wajib membungkus Routes dengan Suspense jika menggunakan React.lazy() */}
          <Suspense fallback={<div className="p-4 text-gray-500 font-medium">Loading halaman...</div>}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/products" element={<Products />} />
              <Route path="/notes" element={<Notes />} />
              
              {/* 3️⃣ Menambahkan route baru untuk halaman detail produk dinamis */}
              <Route path="/products/:id" element={<ProductDetail />} />
            </Routes>
          </Suspense>

        </div>
      </div>
    </div>
  )
}

export default App