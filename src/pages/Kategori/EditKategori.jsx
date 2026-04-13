import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axioxInstance from "../../utils/axiosInstance";

const EditKategori = () => {
  const navigate = useNavigate();

  const [namaKategori, setNamaKategori] = useState("");
  const [gambar, setGambar] = useState(null);

  const [loading, setLoading] = useState(false);
  const [preview, setPriview] = useState(null);
  const [errors, setErrors] = useState({});

  const { uuid } = useParams();

  useEffect(() => {
    getCategoriesByUUID();
  }, []);

  const getCategoriesByUUID = async () => {
    setLoading(true);
    try {
      const categories = await axioxInstance.get(
        `${import.meta.env.VITE_API_URL}/jenis-produk/${uuid}`,
      );
      setNamaKategori(categories.data.data.nama);
      setPriview(categories.data.data.url);
    } catch (error) {
      console.log(error.respom);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      await axioxInstance.put(
        `${import.meta.env.VITE_API_URL}/jenis-produk/${uuid}`,
        {
          nama: namaKategori,
          gambar,
        },
        {
          headers: {
            "Content-type": "multipart/form-data",
          },
        },
      );
      navigate(-1);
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

  return (
    <div>
      <div className="user-header">
        <h3>Edit Kategori</h3>
      </div>
      <form onSubmit={handleSubmit} className="form-wrapper">
        <div className="form-grid">
          <label htmlFor="nama">Nama Kategori</label>
          <input
            type="text"
            id="nama"
            value={namaKategori}
            placeholder="contoh: elektronik"
            onChange={(e) => setNamaKategori(e.target.value)}
            required
          />
          {errors.nama && (
            <span className="error" style={{ color: "red" }}>
              {errors.nama}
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

export default EditKategori;
