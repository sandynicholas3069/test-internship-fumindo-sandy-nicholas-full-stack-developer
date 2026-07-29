<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const API_URL = 'http://localhost:3000/asset';

const assets = ref([]);
const form = ref({
  asset_name: '',
  stock_quantity: 0,
  category: 'Consumable',
});
const isEditing = ref(false);
const editId = ref(null);

// 1. Ambil Data
const fetchAssets = async () => {
  try {
    const response = await axios.get(API_URL);
    assets.value = response.data;
  } catch (error) {
    console.error('Gagal mengambil data:', error);
  }
};

// 2. Simpan atau Update Data
const saveAsset = async () => {
  console.log('Fungsi saveAsset dipanggil! Payload:', form.value);
  try {
    if (isEditing.value) {
      await axios.put(`${API_URL}/${editId.value}`, form.value);
      alert('Data berhasil diperbarui!');
    } else {
      await axios.post(API_URL, form.value);
      alert('Data berhasil ditambahkan!');
    }
    resetForm();
    await fetchAssets();
  } catch (error) {
    console.error('Gagal menyimpan data:', error);
    alert('Gagal menyimpan data! Cek terminal backend atau Console browser (F12).');
  }
};

// 3. Edit Data
const editAsset = (asset) => {
  form.value = {
    asset_name: asset.asset_name,
    stock_quantity: asset.stock_quantity,
    category: asset.category,
  };
  isEditing.value = true;
  editId.value = asset.asset_id;
};

// 4. Hapus Data
const deleteAsset = async (id) => {
  if (confirm('Apakah Anda yakin ingin menghapus data Asset ini?')) {
    try {
      await axios.delete(`${API_URL}/${id}`);
      await fetchAssets();
    } catch (error) {
      console.error('Gagal menghapus data:', error);
    }
  }
};

// 5. Reset Form
const resetForm = () => {
  form.value = {
    asset_name: '',
    stock_quantity: 0,
    category: 'Consumable',
  };
  isEditing.value = false;
  editId.value = null;
};

onMounted(() => {
  fetchAssets();
});
</script>

<template>
  <div class="container">
    <h1>Asset Management Fumindo Mandiri Sejahtera</h1>

    <!-- Form Input (Tambah / Edit) -->
    <form @submit.prevent="saveAsset" class="asset-form">
      <div class="form-group">
        <label for="asset_name">Asset Name:</label>
        <input 
          type="text" 
          id="asset_name" 
          v-model="form.asset_name" 
          required 
        />
      </div>

      <div class="form-group">
        <label for="stock_quantity">Stock Quantity:</label>
        <input 
          type="number" 
          id="stock_quantity" 
          v-model.number="form.stock_quantity" 
          required 
          min="0"
        />
      </div>

      <div class="form-group">
        <label for="category">Category:</label>
        <select id="category" v-model="form.category" required>
          <option value="Consumable">Consumable</option>
          <option value="Non-Consumable">Non-Consumable</option>
        </select>
      </div>

      <div class="form-actions">
        <button type="submit" class="btn-submit">
          {{ isEditing ? 'Update Asset' : 'Tambah Asset' }}
        </button>
        <button type="button" @click="resetForm" v-if="isEditing" class="btn-cancel">
          Batal
        </button>
      </div>
    </form>

    <!-- Tabel Data Aset -->
    <table class="asset-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nama Aset</th>
          <th>Stok</th>
          <th>Kategori</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="asset in assets" :key="asset.asset_id">
          <td>{{ asset.asset_id }}</td>
          <td>{{ asset.asset_name }}</td>
          <td>{{ asset.stock_quantity }}</td>
          <td>{{ asset.category }}</td>
          <td>
            <button @click="editAsset(asset)" class="btn-edit">Edit</button>
            <button @click="deleteAsset(asset.asset_id)" class="btn-delete">Delete</button>
          </td>
        </tr>
        <tr v-if="assets.length === 0">
          <td colspan="5" style="text-align: center; color: #777;">
            Belum ada data aset. Silakan isi form di atas dan klik "Tambah Asset".
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.container { 
  font-family: Arial, sans-serif; 
  max-width: 850px; 
  margin: 0 auto; 
  padding: 20px; 
}
h1 { 
  text-align: center; 
  color: #333; 
}
.asset-form { 
  display: flex; 
  gap: 15px; 
  margin-bottom: 30px; 
  background: #f9f9f9; 
  padding: 20px; 
  border-radius: 8px; 
  align-items: flex-end;
  flex-wrap: wrap;
}
.form-group { 
  display: flex; 
  flex-direction: column; 
  flex: 1;
  min-width: 150px;
}
.asset-form input, .asset-form select { 
  padding: 8px; 
  margin-top: 5px; 
  border: 1px solid #ccc; 
  border-radius: 4px;
}
.form-actions { 
  display: flex; 
  gap: 10px; 
}
button { 
  padding: 9px 15px; 
  color: white; 
  border: none; 
  border-radius: 4px; 
  cursor: pointer; 
  font-weight: bold;
}
.btn-submit { background: #007bff; }
.btn-submit:hover { background: #0056b3; }
.btn-cancel { background: #6c757d; }
.btn-edit { background: #ffc107; color: #000; margin-right: 5px; }
.btn-delete { background: #dc3545; }
.asset-table { 
  width: 100%; 
  border-collapse: collapse; 
}
.asset-table th, .asset-table td { 
  border: 1px solid #ddd; 
  padding: 12px; 
  text-align: left; 
}
.asset-table th { 
  background-color: #f2f2f2; 
}
</style>