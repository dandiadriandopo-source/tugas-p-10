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
import EditKategori from "./pages/Kategori/EditKategori.jsx";
import AddProduk from "./pages/Produk/AddProduk.jsx";
import AddPelanggan from "./pages/Pelanggan/AddPelanggan.jsx";
import KartuAdd from "./pages/Kartu/KartuAdd.jsx";
import AddPesanan from "./pages/Pesanan/AddPesanan.jsx";
import UpdatePesanan from "./pages/Pesanan/UpdatePesanan.jsx";
import EditPesanan from "./pages/Pesanan/UpdatePesanan.jsx";
import EditProduk from "./pages/Produk/EditProduk.jsx";
import AddUser from "./pages/User/AddUsers.jsx";
import EditKartu from "./pages/Kartu/EditKartu.jsx";
import EditPelanggan from "./pages/Pelanggan/EditPelanggan.jsx";
import Login from "./pages/Login/Login.jsx";
import LandingPage from "./pages/LandingPage/LandingPage.jsx";

function App() {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <LandingPage />
            </div>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />

          {/* Pesanan */}
          <Route path="/dashboard/pesanan" element={<Pesanan />} />
          <Route path="/dashboard/pesanan/add" element={<AddPesanan />} />
          <Route
            path="/dashboard/pesanan/edit/:uuid"
            element={<EditPesanan />}
          />

          {/* Produk */}
          <Route path="/dashboard/produk" element={<Product />} />
          <Route path="/dashboard/produk/add" element={<AddProduk />} />
          <Route path="/dashboard/produk/edit/:uuid" element={<EditProduk />} />

          {/* Jenis Produk */}
          <Route path="/dashboard/kategori" element={<Kategori />} />
          <Route path="/dashboard/kategori/add" element={<AddKategori />} />
          <Route
            path="/dashboard/kategori/edit/:uuid"
            element={<EditKategori />}
          />

          {/* Pelanggan */}
          <Route path="/dashboard/pelanggan" element={<Pelanggan />} />
          <Route path="/dashboard/pelanggan/add" element={<AddPelanggan />} />
          <Route
            path="/dashboard/pelanggan/edit/:uuid"
            element={<EditPelanggan />}
          />

          {/* Kartu */}
          <Route path="/dashboard/kartu" element={<Kartu />} />
          <Route path="/dashboard/kartu/add" element={<KartuAdd />} />
          <Route path="/dashboard/kartu/edit/:uuid" element={<EditKartu />} />

          {/* Users */}
          <Route path="/dashboard/users/add" element={<AddUser />} />
          <Route path="/dashboard/users" element={<Users />} />

          {/* History */}
          <Route path="/dashboard/history" element={<h1>History</h1>} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
