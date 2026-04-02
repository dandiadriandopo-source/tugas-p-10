import { Route, Routes } from "react-router-dom";
import Kategori from "./pages/Kategori/Kategori.jsx";
import Dashboard from "./pages/Dashboard/Dashboard.jsx";
import DashboardLayout from "./pages/Dashboard-Layout/DashboardLayout.jsx";
import AddKategori from "./pages/Kategori/AddKategori.jsx";
import Product from "./pages/Produk/Produk.jsx";
import Pesanan from "./pages/Pesanan/Pesanan.jsx";
import Pelanggan from "./pages/Pelanggan/Pelanggan.jsx";
import Kartu from "./pages/Kartu/Kartu.jsx";
import Users from "./pages/User/User.jsx";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<h1>Hello World</h1>} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<h1>Dashboard</h1>} />
          {/* Pesanan */}
          <Route path="/dashboard/pesanan" element={<Pesanan />} />

          {/* Produk */}
          <Route path="/dashboard/produk" element={<Product />} />
          <Route
            path="/dashboard/produk/add"
            element={<h1>Tambah Produk</h1>}
          />
          <Route path="/dashboard/produk/edit" element={<h1>Edit Produk</h1>} />

          {/* Jenis Produk */}
          <Route path="/dashboard/kategori" element={<Kategori />} />
          <Route path="/dashboard/kategori/add" element={<AddKategori />} />

          {/* Pelanggan */}
          <Route path="/dashboard/pelanggan" element={<Pelanggan />} />

          {/* Kartu */}
          <Route path="/dashboard/kartu" element={<Kartu />} />

          {/* Users */}
          <Route path="/dashboard/users" element={<Users />} />

          {/* History */}
          <Route path="/dashboard/history" element={<h1>History</h1>} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
