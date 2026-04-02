import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddProduk = () => {
  const navigate = useNavigate();

  const [namaProduk, setNamaProduk] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
  };

  return (
    <div>
      <div>
        <h3>Tambah Produk</h3>
      </div>
      <from onSubmit={handleSubmit}>
        <div>
          <label htmlFor="nama">Nama Produk</label>
          <input
            type="text"
            id="nama"
            placeholder="contoh: Alat Masak"
            onChange={(e) => setNamaProduk(e.target.value)}
            required
          />
        </div>
      </from>
    </div>
  );
};

export default AddProduk;
