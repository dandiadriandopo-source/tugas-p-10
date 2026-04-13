import React, { useEffect, useState } from "react";
import NavbarLandingOage from "../../components/NavbarLandingPage/NavbarLandingOage";
import "./LandingPage.css";
import heroImage from "../../../public/hero.svg";
import notFoundImg from "../../../public/notFound.png";
import { FcRemoveImage } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import axioxInstance from "../../utils/axiosInstance";
import MyFooter from "../../components/MyFooter/MyFooter";

// ======================================================================================
// ----------------------- Saya ga AI kak, bener bener sendiri --------------------------
// ------------------------------- Bisa di tes eheehhe ----------------------------------
// ======================================================================================

const LandingPage = () => {
  const [categories, setcategories] = useState([]);
  const [produk, setProduk] = useState([]);
  const [produkList, setProdukList] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);

  const [notFound, setNotFound] = useState(false);

  const navigate = useNavigate();

  const redirect = () => {
    navigate("/dashboard/pesanan");
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      const [resCategories, resProduk] = await Promise.all([
        axioxInstance.get(`${import.meta.env.VITE_API_URL}/jenis-produk`),
        axioxInstance.get(`${import.meta.env.VITE_API_URL}/produk`),
      ]);

      setcategories(resCategories.data.data);
      setProduk(resProduk.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  const cariKategori = (idCategory) => {
    const search = categories.find((c) => c.id === idCategory);
    return search.nama;
  };

  const searchProduk = async (idCatefory) => {
    const produkFinded = produk.filter((p) => p.jenis_produk_id === idCatefory);
    if (produkFinded.length === 0) {
      setNotFound(true);
    } else {
      setProdukList(produkFinded);
      setNotFound(false);
    }
  };

  const mapping = produkList.length === 0 ? produk : produkList;

  return (
    <div className="landing-page">
      <div className="navbar">
        <NavbarLandingOage />
      </div>
      <div className="hero">
        <div className="hero-title">
          <h1>Belanja barang mudah dan aman</h1>
          <p>Temukan berbagai macam produk sesuai kebutuhan anda</p>
          <button onClick={() => redirect()}>Belanja Sekarang</button>
        </div>
        <div className="hero-image">
          <img src={heroImage} alt="hero-image" width={300} />
        </div>
      </div>
      <div className="card-wrapper">
        <h3>Kategori Produk</h3>
        <div className="cards">
          <button
            className={activeCategory === null ? "active" : ""}
            onClick={() => {
              setProdukList(produk);
              setActiveCategory(null);
              setNotFound(false);
            }}
          >
            semua
          </button>
          {categories.map((c) => (
            <div key={c.id}>
              <button
                className={activeCategory === c.id ? "active" : ""}
                onClick={() => {
                  searchProduk(c.id);
                  setActiveCategory(c.id);
                }}
              >
                {c.nama}
              </button>
            </div>
          ))}
        </div>
        <div className="card-produk">
          {notFound ? (
            <div className="not-found-item">
              <div className="item">
                <img src={notFoundImg} alt="" />
                <p>Maaf, produk dengan kategori tersebut kosong</p>
              </div>
            </div>
          ) : (
            mapping.map((p) => (
              <div key={p.id} className="card">
                <div className="card-img">
                  {p.url ? (
                    <img src={p.url} alt="" />
                  ) : (
                    <div className="icon-no-image">
                      <FcRemoveImage />
                    </div>
                  )}
                </div>
                <div className="card-desc">
                  <small>{cariKategori(p.jenis_produk_id)}</small>
                  <br />
                  <h3>
                    {p.nama_barang.length > 26
                      ? p.nama_barang.slice(0, 26) + "..."
                      : p.nama_barang}
                  </h3>
                  <small style={{ color: "gray" }}>stok: {p.stok}</small>
                  <h3>Rp{p.harga.toLocaleString("id-ID")}</h3>
                  <div className="btn-card">
                    <button className="keranjang">+ Keranjang</button>
                    <button className="beli">Beli</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <MyFooter />
    </div>
  );
};

export default LandingPage;
