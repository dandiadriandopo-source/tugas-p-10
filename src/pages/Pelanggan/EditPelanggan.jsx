import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axioxInstance from "../../utils/axiosInstance";

const EditPelanggan = () => {
  const navigate = useNavigate();

  const [namaPelanggan, setNamaPelanggan] = useState("");
  const [gender, setGender] = useState("");
  const [noHp, setNoHp] = useState("");
  const [alamat, setAlamat] = useState("");
  const [tglLahir, setTglLahir] = useState("");
  const [kartuId, setKartuId] = useState("");

  const [namaKartu, setNamaKartu] = useState("");
  const [kartuList, setKartuList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const { uuid } = useParams();

  useEffect(() => {
    getPelangganByUUID();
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

  const getPelangganByUUID = async () => {
    setLoading(true);
    try {
      const Pelanggan = await axioxInstance.get(
        `${import.meta.env.VITE_API_URL}/pelanggan/${uuid}`,
      );
      setNamaPelanggan(Pelanggan.data.data.nama);
      setGender(Pelanggan.data.data.gender);
      setNoHp(Pelanggan.data.data.no_hp);
      setAlamat(Pelanggan.data.data.alamat);
      setTglLahir(Pelanggan.data.data.tgl_lahir);
      setKartuId(Pelanggan.data.data.kartu_id);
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
        `${import.meta.env.VITE_API_URL}/pelanggan/${uuid}`,
        {
          nama: namaPelanggan,
          gender,
          no_hp: noHp,
          alamat,
          tgl_lahir: tglLahir,
          kartu_id: kartuId,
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
        <h3>Edit Pelanggan</h3>
      </div>
      <form onSubmit={handleSubmit} className="form-wrapper">
        <div className="form-grid">
          <label htmlFor="namaPelanggan">Nama Pelanggan</label>
          <input
            type="text"
            id="namaPelanggan"
            placeholder="Contoh: Eric"
            value={namaPelanggan}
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
          <select
            id="gender"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="" disabled>
              - Pilih Gender -
            </option>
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
            value={noHp}
            type="text"
            id="nomor"
            placeholder="Contoh: 089908757878"
            onChange={(e) => setNoHp(e.target.value)}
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
            value={alamat}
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
            value={tglLahir}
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
          <select
            value={kartuId}
            id="kartu"
            onChange={(e) => setKartuId(e.target.value)}
          >
            <option value=""></option>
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

export default EditPelanggan;
