import React, { useEffect, useState } from "react";
import { data, useNavigate, useParams } from "react-router-dom";
import axioxInstance from "../../utils/axiosInstance";

const EditPesanan = () => {
  const navigate = useNavigate();

  const [TanggalPesanan, setTanggalPesanan] = useState("");
  const [total, setTotal] = useState(0);
  const [pelangganId, setPelangganId] = useState("");

  const [pelangganList, setPelangganList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [namaPelanggan, setNamaPelanggan] = useState("");

  const { uuid } = useParams();

  useEffect(() => {
    getPesananByUUID();
    getpelanggan();
  }, []);

  const getPesananByUUID = async () => {
    setLoading(true);
    try {
      const pesanan = await axioxInstance.get(
        `${import.meta.env.VITE_API_URL}/pesanan/${uuid}`,
      );

      setTanggalPesanan(pesanan.data.data.tanggal);
      setTotal(pesanan.data.data.total);
      setNamaPelanggan(pesanan.data.data.pelanggan.nama);
    } catch (error) {
      console.log(error.response);
    } finally {
      setLoading(false);
    }
  };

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      await axioxInstance.put(
        `${import.meta.env.VITE_API_URL}/jenis-produk/${uuid}`,
        {
          nama: TanggalPesanan,
          total,
          pelanggan_id: pelangganId,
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
    <div>
      <div className="user-header">
        <h3>Edit Pesanan</h3>
      </div>
      <form onSubmit={handleSubmit} className="form-wrapper">
        <div className="form-grid">
          <label htmlFor="tgl">Tanggal Pesanan</label>
          <input
            type="date"
            id="tgl"
            value={TanggalPesanan}
            placeholder="contoh: 08-09-2026"
            onChange={(e) => setTanggalPesanan(e.target.value)}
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
            type="number"
            id="total"
            value={total}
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
            <option value="">{namaPelanggan}</option>
            {pelangganList.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nama}
              </option>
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

export default EditPesanan;
