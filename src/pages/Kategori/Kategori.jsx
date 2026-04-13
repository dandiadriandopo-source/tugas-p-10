import axios from "axios";
import { useEffect, useState } from "react";
import { NavLink, useNavigate, useOutletContext } from "react-router-dom";
import Card from "../../components/Card/Card";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import axioxInstance from "../../utils/axiosInstance";

const Kategori = () => {
  const [categories, setcategories] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { search } = useOutletContext();
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    getProductCategories();
  }, []);

    const getProductCategories = async () => {
      setLoading(true);
      // ======================================================================================
      // 1. cara pertama buat get data pake jwt di axios
      // ======================================================================================
      const token = localStorage.getItem("token");
      console.log(token);
      try {
        const result = await axioxInstance.get(
          `${import.meta.env.VITE_API_URL}/jenis-produk`,
        );
        setcategories(result.data.data);
        console.log(categories);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

  const filteredData = categories.filter((category) => {
    return category.nama?.toLowerCase().includes(search.toLowerCase());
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
    const msg = window.confirm("Yakin ingin menghapus kategori ini?");
    if (!msg) return;
    try {
      await axioxInstance.delete(
        `${import.meta.env.VITE_API_URL}/jenis-produk/${uuid}`,
      );
      getProductCategories();
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (uuid) => {
    navigate(`/dashboard/kategori/edit/${uuid}`);
  };

  return (
    <div>
      <div className="kategori-header">
        <h3>Daftar Kategori</h3>
        <NavLink to="/dashboard/kategori/add">Tambah Kategori</NavLink>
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
              <th>Gambar</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    {Array.from({ length: 4 }).map((_, i) => (
                      <td key={i}>
                        <Skeleton />
                      </td>
                    ))}
                  </tr>
                ))
              : paginatedData.map((category, index) => (
                  <tr key={index}>
                    {/* BUAT NENTUIN NOMOR ITEMNYA PAKE RUMUS INI */}
                    <td>{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}</td>
                    <td>{category.nama}</td>
                    <td>
                      <img src={category.url} alt="gambar" width={120} />
                    </td>
                    <td>
                      <button onClick={() => handleEdit(category.uuid)}>
                        Edit
                      </button>
                      <button onClick={() => handleDelete(category.uuid)}>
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

export default Kategori;
