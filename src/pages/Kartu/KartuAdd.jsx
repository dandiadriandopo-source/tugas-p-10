import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axioxInstance from "../../utils/axiosInstance";

const KartuAdd = () => {
  const navigate = useNavigate();

  const [namaKartu, setNamaKartu] = useState("");
  const [kode, setKode] = useState("");
  const [diskon, setDiskon] = useState("");
  const [iuran, setIuran] = useState("");

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    try {
      await axioxInstance.post(
        `${import.meta.env.VITE_API_URL}/kartu`,
        {
          nama: namaKartu,
          kode,
          diskon,
          iuran,
        },
        {
          headers: {
            "Content-Type": "multipart/form-data",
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
  return (
    <div className="users-page">
      <div className="user-header">
        <h3>Tambah Kartu</h3>
      </div>
      <form onSubmit={handleSubmit} className="form-wrapper">
        <div className="form-grid">
          <label htmlFor="nama">Nama Kartu</label>
          <input
            type="text"
            id="nama"
            placeholder="Contoh: Nugget"
            onChange={(e) => setNamaKartu(e.target.value)}
            required
          />
          {errors.namaKartu && (
            <span className="error" style={{ color: "red" }}>
              {errors.namaKartu}
            </span>
          )}
        </div>
        <div className="form-grid">
          <label htmlFor="kode">Kode</label>
          <input
            type="text"
            id="kode"
            placeholder="contoh: NGT"
            onChange={(e) => setKode(e.target.value)}
          />
          {errors.kode && (
            <span className="error" style={{ color: "red" }}>
              {errors.kode}
            </span>
          )}
        </div>
        <div className="form-grid">
          <label htmlFor="diskon">Diskon</label>
          <input
            type="text"
            id="diskon"
            placeholder="contoh: 0.25"
            onChange={(e) => setDiskon(e.target.value)}
          />
          {errors.diskon && (
            <span className="error" style={{ color: "red" }}>
              {errors.diskon}
            </span>
          )}
        </div>
        <div className="form-grid">
          <label htmlFor="iuran">Iuran</label>
          <input
            type="text"
            id="iuran"
            placeholder="contoh: 0.25"
            onChange={(e) => setIuran(e.target.value)}
          />
          {errors.iuran && (
            <span className="error" style={{ color: "red" }}>
              {errors.iuran}
            </span>
          )}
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

export default KartuAdd;
