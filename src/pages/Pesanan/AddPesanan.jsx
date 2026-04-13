import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axioxInstance from "../../utils/axiosInstance";

const AddPesanan = () => {
  const navigate = useNavigate();

  const [tgl, setTgl] = useState("");
  const [total, setTotal] = useState(0);
  const [pelangganId, setPelangganId] = useState("");

  const [pelangganList, setPelangganList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const getpelanggan = async () => {
    try {
      const result = await axioxInstance.get(
        `${import.meta.env.VITE_API_URL}/pelanggan`,
      );
      setPelangganList(result.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getpelanggan();
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    try {
      await axioxInstance.post(`${import.meta.env.VITE_API_URL}/pesanan`, {
        tanggal: tgl,
        total,
        pelanggan_id: pelangganId,
      });

      navigate(-1);
    } catch (error) {
      console.log(error.response);
    }
  };

  return (
    <div className="users-page">
      <div className="user-header">
        <h3>Tambah Pesanan</h3>
      </div>
      <form onSubmit={handleSubmit} className="form-wrapper">
        <div className="form-grid">
          <label htmlFor="tgl">Tanggal</label>
          <input
            type="date"
            id="tgl"
            onChange={(e) => setTgl(e.target.value)}
            required
          />
          {errors.tgl && (
            <span className="error" style={{ color: "red" }}>
              {errors.tgl}
            </span>
          )}
        </div>
        <div className="form-grid">
          <label htmlFor="total">Total</label>
          <input
            type="text"
            id="total"
            onChange={(e) => setTotal(e.target.value)}
          />
          {errors.total && (
            <span className="error" style={{ color: "red" }}>
              {errors.total}
            </span>
          )}
        </div>
        <div className="form-grid">
          <label htmlFor="pelanggan">Pelanggan</label>
          <select
            id="pelanggan"
            onChange={(e) => setPelangganId(e.target.value)}
          >
            <option value="">- Pilih Pelanggan -</option>
            {pelangganList.map((p) => (
              <option value={p.id}>{p.nama}</option>
            ))}
          </select>
          {errors.diskon && (
            <span className="error" style={{ color: "red" }}>
              {errors.diskon}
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

export default AddPesanan;
