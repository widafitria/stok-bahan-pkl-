import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-app.js';
import {
  getFirestore,
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  deleteDoc,
  updateDoc,
  query,
  orderBy,
  Timestamp
} from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js';

const firebaseConfig = {
    apiKey: "AIzaSyDmI0zRauvzaL4oEuXinkmXhGiwTsYxYQc",
            authDomain: "insan-cemerlang-ee7af.firebaseapp.com",
            projectId: "insan-cemerlang-ee7af",
            storageBucket: "insan-cemerlang-ee7af.appspot.com",
            messagingSenderId: "1047091827759",
            appId: "1:1047091827759:web:0f1742d6f3922f856de2da",
            measurementId: "G-GL8J5GC8XB"
        };

// Inisialisasi firebase
const aplikasi = initializeApp(firebaseConfig)
const basisdata = getFirestore(aplikasi)

// ===== FUNGSI STOK BAHAN =====

// Tambah bahan baru
export async function tambahBahan(nama, stok, satuan, hargaBeli, supplier, minimumStok) {
  try {
    const refDokumen = await addDoc(collection(basisdata, "stok_bahan"), {
      nama: nama,
      stok: parseFloat(stok),
      satuan: satuan,
      harga_beli: parseFloat(hargaBeli),
      supplier: supplier,
      minimum_stok: parseFloat(minimumStok),
      dibuat_pada: Timestamp.now(),
      diperbarui_pada: Timestamp.now()
    })
    
    console.log("Berhasil menambah bahan:", nama)
    return refDokumen.id
  } catch (error) {
    console.log("Gagal menambah bahan:", error)
    throw error
  }
}

// Ambil semua daftar bahan
export async function ambilDaftarBahan() {
  const refDokumen = collection(basisdata, "stok_bahan");
  const kueri = query(refDokumen, orderBy("nama"));
  const cuplikankueri = await getDocs(kueri);

  let hasilkueri = [];
  cuplikankueri.forEach((dokumen) => {
    const data = dokumen.data();
    hasilkueri.push({
      id: dokumen.id,
      nama: data.nama,
      stok: data.stok,
      satuan: data.satuan,
      harga_beli: data.harga_beli,
      supplier: data.supplier,
      minimum_stok: data.minimum_stok,
      status_stok: data.stok <= data.minimum_stok ? "Hampir Habis" : "Aman",
      dibuat_pada: data.dibuat_pada?.toDate(),
      diperbarui_pada: data.diperbarui_pada?.toDate()
    })
  })

  return hasilkueri;
}

// Ambil bahan yang hampir habis
export async function ambilBahanHampirHabis() {
  const semuaBahan = await ambilDaftarBahan();
  return semuaBahan.filter(bahan => bahan.stok <= bahan.minimum_stok);
}

// Update stok bahan
export async function updateStokBahan(id, stokBaru) {
  try {
    await updateDoc(
      doc(basisdata, "stok_bahan", id),
      {
        stok: parseFloat(stokBaru),
        diperbarui_pada: Timestamp.now()
      }
    )
    console.log("Berhasil update stok bahan")
  } catch (error) {
    console.log("Gagal update stok bahan:", error)
    throw error
  }
}

// Hapus bahan
export async function hapusBahan(id) {
  try {
    await deleteDoc(doc(basisdata, "stok_bahan", id))
    console.log("Berhasil menghapus bahan")
  } catch (error) {
    console.log("Gagal menghapus bahan:", error)
    throw error
  }
}

// Ubah data bahan
export async function ubahBahan(id, dataBaru) {
  try {
    await updateDoc(
      doc(basisdata, "stok_bahan", id),
      {
        ...dataBaru,
        diperbarui_pada: Timestamp.now()
      }
    )
    console.log("Berhasil mengubah data bahan")
  } catch (error) {
    console.log("Gagal mengubah data bahan:", error)
    throw error
  }
}

// Ambil detail bahan
export async function ambilBahan(id) {
  try {
    const refDokumen = doc(basisdata, "stok_bahan", id)
    const snapshotDokumen = await getDoc(refDokumen)
    
    if (snapshotDokumen.exists()) {
      const data = snapshotDokumen.data();
      return {
        id: snapshotDokumen.id,
        nama: data.nama,
        stok: data.stok,
        satuan: data.satuan,
        harga_beli: data.harga_beli,
        supplier: data.supplier,
        minimum_stok: data.minimum_stok
      }
    }
    return null;
  } catch (error) {
    console.log("Gagal mengambil data bahan:", error)
    throw error
  }
}