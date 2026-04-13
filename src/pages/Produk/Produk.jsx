import axios from "axios";
import axioxInstance from "../../utils/axiosInstance";
import { useEffect, useState } from "react";
import { NavLink, useNavigate, useOutletContext } from "react-router-dom";
// const BASE_URL =

const Product = () => {
  const navigate = useNavigate();
  const [product, setproduct] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { search } = useOutletContext();
  const [jenis, setJenis] = useState([]);

  useEffect(() => {
    getProductproduct();
    getCategories();
  }, []);

  const handleEdit = (uuid) => {
    navigate(`/dashboard/produk/edit/${uuid}`);
  };

  const getProductproduct = async () => {
    try {
      const result = await axioxInstance.get(
        `${import.meta.env.VITE_API_URL}/produk`,
      );
      setproduct(result.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const categoriName = (jenis_produk_id) => {
    const category = jenis.find((j) => j.id === jenis_produk_id);
    return category ? category.nama : "-";
  };

  const getCategories = async () => {
    try {
      const result = await axioxInstance.get(
        `${import.meta.env.VITE_API_URL}/jenis-produk`,
      );
      setJenis(result.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredData = product.filter((product) => {
    return product.nama_barang?.toLowerCase().includes(search.toLowerCase());
  });
  // memiliah jadi 1 halaman maks 10 data
  // 1.TENTUIN ITEM PER PAGENYA
  const ITEMS_PER_PAGE = 10;
  // 2.TENTUIN BERAPA TOTAL HALAMANNYA
  // Math.ceil buat buletin ke next angka
  const totalPage = Math.ceil(filteredData.length / ITEMS_PER_PAGE);

  // 3.SLICE BUAT NAMPILIN DATA SESUAI HALAMAN
  const paginatedData = filteredData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );
  // slice(mulai, selesai)

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);
  const handleDelete = async (uuid) => {
    const msg = window.confirm("Yakin ingin menghapus product ini?");
    if (!msg) return;
    try {
      await axioxInstance.delete(
        `${import.meta.env.VITE_API_URL}/produk/${uuid}`,
      );
      getProductproduct();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div className="product-header">
        <h3>Daftar product</h3>
        <NavLink to="/dashboard/produk/add">Tambah product</NavLink>
      </div>

      {/* SEMUA YANG ADA DI DALEM CARD (CHILDREN) BAKAL JADI PROPS CHILDREN */}
      {/* <Card>
        <h3>Ini judul card</h3>
        <h3>Ini konten card</h3>
      </Card>
      <Card>
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Accusamus,
          quas mollitia! Molestiae, rem numquam quidem pariatur ipsa recusandae
          ad repellendus ex aspernatur enim accusantium autem? Reiciendis eaque
          id quidem asperiores?
        </p>
      </Card> */}
      <div className="table-wrapper">
        <table border={1}>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama</th>
              <th>Stok</th>
              <th>Harga</th>
              <th>Kategori</th>
              <th>Gambar</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((product, index) => (
              <tr key={index}>
                {/* BUAT NENTUIN NOMOR ITEMNYA PAKE RUMUS INI */}
                <td>{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}</td>
                <td>{product.nama_barang}</td>
                <td>{product.stok}</td>
                <td>Rp{product.harga.toLocaleString("id-ID")}</td>
                <td>{categoriName(product.jenis_produk_id)}</td>
                {/* <td>{jenis[product.jenis_produk_id-1].nama}</td> */}
                <td>
                  <img src={product.url} alt="gambar" width={120} />
                </td>
                <td>
                  <button onClick={() => handleEdit(product.uuid)}>Edit</button>
                  <button onClick={() => handleDelete(product.uuid)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* PAGINATION */}
      {/* currentPage (cp) */}
      {/* totalPage (tp) */}
      {/* ======================================================= */}
      {/* KALO MAU BIKIN ELEMENT BERDASARKAN KONDISI BISA PAKE && */}
      {/* ======================================================= */}
      {totalPage > 1 && (
        <div className="pagination">
          <button
            className="btn-page"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            &laquo; Prev
          </button>

          {/* BUAT BIKIN BUTTON SESUAI JUMLAH TOTAL HALAMAN */}
          {Array.from({ length: totalPage }).map((a, i) => (
            <button
              className="btn-page"
              disabled={currentPage === i + 1}
              key={i}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
          <button
            className="btn-page"
            disabled={currentPage === totalPage}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            &raquo; Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Product;
