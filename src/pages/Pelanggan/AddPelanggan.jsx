import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axioxInstance from "../../utils/axiosInstance";

const AddPelanggan = () => {
  const navigate = useNavigate();

  const [namaPelanggan, setNamaPelanggan] = useState("");
  const [gender, setGender] = useState("");
  const [nomorHandphone, setNomorHandphone] = useState("");
  const [alamat, setAlamat] = useState("");
  const [tglLahir, setTglLahir] = useState("");
  const [kartuId, setKartuId] = useState("");

  const [kartuList, setKartuList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    getkartukartu();
  }, []);

  const getkartukartu = async () => {
    try {
      const result = await axioxInstance.get(
        `${import.meta.env.VITE_API_URL}/kartu`,
      );
      setKartuList(result.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    try {
      await axioxInstance.post(
        `${import.meta.env.VITE_API_URL}/pelanggan`,
        {
          nama: namaPelanggan,
          gender,
          no_hp: nomorHandphone,
          alamat,
          tgl_lahir: tglLahir,
          kartu_id: kartuId,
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
    }
  };
  return (
    <div className="users-page">
      <div className="user-header">
        <h3>Tambah Pelanggan</h3>
      </div>
      <form onSubmit={handleSubmit} className="form-wrapper">
        <div className="form-grid">
          <label htmlFor="namaPelanggan">Nama Pelanggan</label>
          <input
            type="text"
            id="namaPelanggan"
            placeholder="Contoh: Eric"
            onChange={(e) => setNamaPelanggan(e.target.value)}
            required
          />
          {errors.namaPelanggan && (
            <span className="error" style={{ color: "red" }}>
              {errors.namaPelanggan}
            </span>
          )}
        </div>
        <div className="form-grid">
          <label htmlFor="gender">Gender</label>
          <select id="gender" onChange={(e) => setGender(e.target.value)}>
            <option value="">- Pilih Gender -</option>
            <option value="P">Perempuan</option>
            <option value="L">Laki-laki</option>
          </select>
          {errors.gender && (
            <span className="error" style={{ color: "red" }}>
              {errors.gender}
            </span>
          )}
        </div>
        <div className="form-grid">
          <label htmlFor="nomor">No Handphone</label>
          <input
            type="text"
            id="nomor"
            placeholder="Contoh: 089908757878"
            onChange={(e) => setNomorHandphone(e.target.value)}
            required
          />
          {errors.nomorHandphone && (
            <span className="error" style={{ color: "red" }}>
              {errors.nomorHandphone}
            </span>
          )}
        </div>
        <div className="form-grid">
          <label htmlFor="alamat">Alamat</label>
          <input
            type="text"
            id="alamat"
            placeholder="Contoh: jl.Belimbing"
            onChange={(e) => setAlamat(e.target.value)}
            required
          />
          {errors.alamat && (
            <span className="error" style={{ color: "red" }}>
              {errors.alamat}
            </span>
          )}
        </div>
        <div className="form-grid">
          <label htmlFor="tglLahir">Tanggal Lahir</label>
          <input
            type="date"
            id="tglLahir"
            onChange={(e) => setTglLahir(e.target.value)}
            required
          />
          {errors.tglLahir && (
            <span className="error" style={{ color: "red" }}>
              {errors.tglLahir}
            </span>
          )}
        </div>
        <div className="form-grid">
          <label htmlFor="kartu">Kartu</label>
          <select id="kartu" onChange={(e) => setKartuId(e.target.value)}>
            <option value="">- Pilih Kartu -</option>
            {kartuList.map((k) => (
              <option value={k.id}>{k.nama}</option>
            ))}
          </select>
          {errors.kartu && (
            <span className="error" style={{ color: "red" }}>
              {errors.kartu}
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

export default AddPelanggan;
