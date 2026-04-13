import { useEffect, useState } from "react";
import { NavLink, useNavigate, useOutletContext } from "react-router-dom";
import Card from "../../components/Card/Card";
import axioxInstance from "../../utils/axiosInstance";
// const BASE_URL =

const Kartu = () => {
  const navigate = useNavigate();
  const [kartu, setkartu] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { search } = useOutletContext();

  useEffect(() => {
    getkartukartu();
  }, []);

  const getkartukartu = async () => {
    try {
      const result = await axioxInstance.get(
        `${import.meta.env.VITE_API_URL}/kartu`,
      );
      setkartu(result.data.data);
      console.log(kartu);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredData = kartu.filter((kartu) => {
    return kartu.kode?.toLowerCase().includes(search.toLowerCase());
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

  const handleEdit = (uuid) => {
    navigate(`/dashboard/kartu/edit/${uuid}`);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  const handleDelete = async (uuid) => {
    const msg = window.confirm("Yakin ingin menghapus kartu ini?");
    if (!msg) return;
    try {
      await axioxInstance.delete(
        `${import.meta.env.VITE_API_URL}/kartu/${uuid}`,
      );
      getkartukartu();
    } catch (error) {
      console.log(error);
    }
  };

  console.log(totalPage);

  return (
    <div>
      <div className="kartu-header">
        <h3>Daftar kartu</h3>
        <NavLink to="/dashboard/kartu/add">Tambah kartu</NavLink>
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
              <th>kode</th>
              <th>nama</th>
              <th>diskon</th>
              <th>iuran</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((kartu, index) => (
              <tr key={index}>
                {/* BUAT NENTUIN NOMOR ITEMNYA PAKE RUMUS INI */}
                <td>{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}</td>
                <td>{kartu.kode}</td>
                <td>{kartu.nama}</td>
                <td>{kartu.diskon}</td>
                <td>Rp{kartu.iuran.toLocaleString("id-ID")}</td>
                <td>
                  <button onClick={() => handleEdit(kartu.uuid)}>Edit</button>
                  <button onClick={() => handleDelete(kartu.uuid)}>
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

export default Kartu;
