import axios from 'axios';

const API_URL = 'http://192.168.1.3:8080/api';

export interface Product {
  id_item: string;
  nama_produk: string;
  kode_type: string;
  brand: string;
  berat: string;
  status: string;
  is_featured: string;
  stok: string;
  harga_jual: string;
  gambar: string;
  deskripsi: string;
  harga_beli: string;
}

export interface ApiResponse {
  status: number;
  messages: {
    success: string;
  };
  data: Product[];
}

export const getProducts = async (): Promise<Product[]> => {
  try {
    const response = await axios.get<ApiResponse>(`${API_URL}/products`);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

export const getProductById = async (id: string): Promise<Product> => {
  try {
    const response = await axios.get<ApiResponse>(`${API_URL}/products/${id}`);
    return response.data.data[0];
  } catch (error) {
    console.error('Error fetching product:', error);
    throw error;
  }
};

export const createProduct = async (product: Omit<Product, 'id_item'>): Promise<Product> => {
  try {
    const response = await axios.post<ApiResponse>(`${API_URL}/products`, product);
    return response.data.data[0];
  } catch (error) {
    console.error('Error creating product:', error);
    throw error;
  }
};

export const updateProduct = async (id: string, product: Partial<Product>): Promise<Product> => {
  try {
    const response = await axios.put<ApiResponse>(`${API_URL}/products/${id}`, product);
    return response.data.data[0];
  } catch (error) {
    console.error('Error updating product:', error);
    throw error;
  }
};

export const deleteProduct = async (id: string): Promise<void> => {
  try {
    await axios.delete(`${API_URL}/products/${id}`);
  } catch (error) {
    console.error('Error deleting product:', error);
    throw error;
  }
};
