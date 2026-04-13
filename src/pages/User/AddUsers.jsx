import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axioxInstance from "../../utils/axiosInstance";

const AddUser = () => {
  const navigate = useNavigate();

  // state data user
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [role, setRole] = useState("pelanggan");
  const [status, setStatus] = useState("aktif");

  // data pelanggan
  const [nama, setNama] = useState("");
  const [gender, setGender] = useState("L");
  const [noHp, setNoHp] = useState("");
  const [alamat, setAlamat] = useState("");
  const [tglLahir, setTglLahir] = useState("");
  const [kartuId, setKartuId] = useState("");
  const [kartuList, setKartuList] = useState([]);

  const [gambar, setGambar] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const getKartuList = async () => {
    try {
      const result = await axioxInstance.get(
        `${import.meta.env.VITE_API_URL}/kartu`,
      );
      setKartuList(result.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  useEffect(() => {
    getKartuList();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      const userResponse = await axioxInstance.post(
        `${import.meta.env.VITE_API_URL}/users`,
        {
          username,
          email,
          password: pass,
          role,
          status,
          gambar,
        },
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      if (role === "pelanggan") {
        const newUserId = userResponse.data.data.id;
        await axioxInstance.post(`${import.meta.env.VITE_API_URL}/pelanggan`, {
          nama,
          gender,
          no_hp: noHp,
          alamat,
          tgl_lahir: tglLahir,
          kartu_id: kartuId,
          user_id: newUserId,
        });
      }

      navigate(-1);
    } catch (error) {
      console.log(error.response);
      alert(error.response.data.errors[0].msg);
    }
  };

  const handleChangeImage = (e) => {
    const file = e.target.files[0];
    setGambar(file);
    setPreview(URL.createObjectURL(file));
    console.log(preview);
  };

  return (
    <div className="users-page">
      <div className="user-header">
        <h3>Tambah User</h3>
      </div>
      <form onSubmit={handleSubmit} className="form-wrapper">
        <div className="form-grid">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            placeholder="Contoh: Ahmad"
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          {errors.username && (
            <span className="error" style={{ color: "red" }}>
              {errors.username}
            </span>
          )}
        </div>
        <div className="form-grid">
          <label htmlFor="email">email</label>
          <input
            type="email"
            id="email"
            placeholder="Contoh: Ahmad@gmail.com"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          {errors.email && (
            <span className="error" style={{ color: "red" }}>
              {errors.email}
            </span>
          )}
        </div>
        <div className="form-grid">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="*****"
            onChange={(e) => setPass(e.target.value)}
            required
          />
          {errors.pass && (
            <span className="error" style={{ color: "red" }}>
              {errors.pass}
            </span>
          )}
        </div>
        <div className="form-grid">
          <label htmlFor="role">Role</label>
          <select
            id="role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="" disabled>
              - Pilih Role -
            </option>
            <option value="pelanggan">Pelanggan</option>
            <option value="admin">Admin</option>
          </select>
          {errors.role && (
            <span className="error" style={{ color: "red" }}>
              {errors.role}
            </span>
          )}
        </div>
        <div className="form-grid">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="" disabled>
              - Pilih status -
            </option>
            <option value="aktif">Aktif</option>
            <option value="nonaktif">Nonaktif</option>
          </select>
          {errors.status && (
            <span className="error" style={{ color: "red" }}>
              {errors.status}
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
        {/* ======================================================== */}

        {/* ======================================================== */}
        {role === "pelanggan" && (
          <>
            <div className="form-grid">
              <label htmlFor="nama">Nama</label>
              <input
                type="text"
                id="nama"
                placeholder="Contoh: Ahmad"
                onChange={(e) => setNama(e.target.value)}
                required
              />
              {errors.nama && (
                <span className="error" style={{ color: "red" }}>
                  {errors.nama}
                </span>
              )}
            </div>
            <div className="form-grid">
              <label htmlFor="l">
                gender
                <input
                  type="radio"
                  id="l"
                  value="L"
                  checked={gender === "L"}
                  onChange={(e) => setGender(e.target.value)}
                  required
                />
                Laki-laki
              </label>
              <label htmlFor="p">
                <input
                  type="radio"
                  id="p"
                  value="P"
                  checked={gender === "P"}
                  onChange={(e) => setGender(e.target.value)}
                  required
                />{" "}
                Perempuan
              </label>
              {errors.gender && (
                <span className="error" style={{ color: "red" }}>
                  {errors.gender}
                </span>
              )}
            </div>
            <div className="form-grid">
              <label htmlFor="nomor_hp">Nomor hp</label>
              <input
                type="text"
                id="nomor_hp"
                placeholder="Contoh: 0808080707067"
                onChange={(e) => setNoHp(e.target.value)}
                required
              />
              {errors.noHp && (
                <span className="error" style={{ color: "red" }}>
                  {errors.noHp}
                </span>
              )}
            </div>
            <div className="form-grid">
              <label htmlFor="alamat">Alamat</label>
              <input
                type="text"
                id="alamat"
                placeholder="Contoh: jl.Merdeka"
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
              <label htmlFor="tgl">Tanggal Lahir</label>
              <input
                type="date"
                id="tgl"
                placeholder="Contoh: 09-08-2002"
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
              <label htmlFor="kartu_id">Membership</label>
              <select
                id="kartu_id"
                value={kartuId}
                onChange={(e) => setKartuId(e.target.value)}
              >
                <option value="kartu_id">Kartu</option>
                {kartuList.map((k) => (
                  <option key={k.id} value={k.id}>
                    {k.nama}
                  </option>
                ))}
              </select>
              {errors.kartuId && (
                <span className="error" style={{ color: "red" }}>
                  {errors.kartuId}
                </span>
              )}
            </div>
          </>
        )}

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

export default AddUser;
