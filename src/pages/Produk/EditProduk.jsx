import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axioxInstance from "../../utils/axiosInstance";

const EditProduk = () => {
  const navigate = useNavigate();

  const [namaProduk, setNamaProduk] = useState("");
  const [stok, setStok] = useState(0);
  const [kategori, setKategori] = useState("");
  const [minStok, setMinStok] = useState(0);
  const [harga, setHarga] = useState(0);
  const [gambar, setGambar] = useState(null);
  const [preview, setPriview] = useState(null);

  const [kategoriList, setKategoriList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const { uuid } = useParams();

  useEffect(() => {
    getProdukByUUID();
    getCategories();
  }, []);

  const getProdukByUUID = async () => {
    setLoading(true);
    try {
      const produk = await axioxInstance.get(
        `${import.meta.env.VITE_API_URL}/produk/${uuid}`,
      );

      setPriview(produk.data.data.url);
      setNamaProduk(produk.data.data.nama_barang);
      setHarga(produk.data.data.harga);
      setMinStok(produk.data.data.min_stok);
      setStok(produk.data.data.stok);
      setKategori(produk.data.data.jenis_produk_id);
    } catch (error) {
      console.log(error.response);
    } finally {
      setLoading(false);
    }
  };

  const handleChangeImage = (e) => {
    const file = e.target.files[0];
    setGambar(file);
    setPriview(URL.createObjectURL(file));
    console.log(preview);
  };

  const getCategories = async () => {
    try {
      const result = await axioxInstance.get(
        `${import.meta.env.VITE_API_URL}/jenis-produk`,
      );
      setKategoriList(result.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    console.log(namaProduk);

    try {
      await axioxInstance.put(
        `${import.meta.env.VITE_API_URL}/produk/${uuid}`,
        {
          nama_barang: namaProduk,
          stok,
          min_stok: minStok,
          harga,
          jenis_produk_id: kategori,
          gambar,
        },
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );
      navigate(-1);
      console.log(uuid);
    } catch (error) {
      console.log(error.response);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="user-header">
        <h3>Edit produk</h3>
      </div>
      <form onSubmit={handleSubmit} className="form-wrapper">
        <div className="form-grid">
          <label htmlFor="nama_produk">Nama Produk </label>
          <input
            type="text"
            id="nama_produk"
            value={namaProduk}
            placeholder="Contoh: Indomie Goreng"
            onChange={(e) => setNamaProduk(e.target.value)}
            required
          />
          {errors.nama_produk && (
            <span className="error" style={{ color: "red" }}>
              {errors.nama_produk}
            </span>
          )}
        </div>
        <div className="form-grid">
          <label htmlFor="stok">Stok</label>
          <input
            type="number"
            value={stok}
            id="stok"
            onChange={(e) => setStok(e.target.value)}
            required
          />
          {errors.stok && (
            <span className="error" style={{ color: "red" }}>
              {errors.stok}
            </span>
          )}
        </div>
        <div className="form-grid">
          <label htmlFor="min_stok">Minimal Stok</label>
          <input
            type="number"
            id="min_stok"
            value={minStok}
            onChange={(e) => setMinStok(e.target.value)}
            required
          />
          {errors.min_stok && (
            <span className="error" style={{ color: "red" }}>
              {errors.min_stok}
            </span>
          )}
        </div>
        <div className="form-grid">
          <label htmlFor="harga">Harga</label>
          <input
            type="number"
            value={harga}
            id="harga"
            placeholder="Contoh: 80000"
            onChange={(e) => setHarga(e.target.value)}
            required
          />
          {errors.harga && (
            <span className="error" style={{ color: "red" }}>
              {errors.harga}
            </span>
          )}
        </div>
        <div className="form-grid">
          <label htmlFor="nama_kategori">Nama Kategori</label>
          <select
            name="nama_kategori"
            id="nama_kategori"
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
          >
            <option value=""></option>
            {kategoriList.map((c) => (
              <option value={c.id}>{c.nama}</option>
            ))}
          </select>
          {errors.nama_kategori && (
            <span className="error" style={{ color: "red" }}>
              {errors.nama_kategori}
            </span>
          )}
        </div>
        <div className="form-grid">
          <label htmlFor="gambar">Gambar</label>
          <input
            type="file"
            name=""
            id="gambar"
            accept="image/*"
            onChange={handleChangeImage}
          />
          {errors.global && (
            <span className="error" style={{ color: "red" }}>
              {errors.global}
            </span>
          )}
          {preview && <img src={preview} alt="image priview" width={220} />}
        </div>
        <div className="btn-group">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn-delete"
            disabled={loading}
          >
            Batal
          </button>
          <button type="submit" className="btn-tambah" disabled={loading}>
            {loading ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProduk;
