// Configuration untuk URLs dan endpoints
export const CONFIG = {
  // API Base URL
  API_BASE_URL: 'http://192.168.1.3:8080/api',

  // Assets URL
  ASSETS_BASE_URL: 'http://192.168.1.3:8080/assets',

  // Dashboard Assets (untuk logo, banner)
  DASHBOARD_ASSETS_URL: 'http://192.168.1.3:8080/assets/assets_dashboard/images',

  // Banner Images
  BANNERS: {
    banner1: 'http://192.168.1.3:8080/assets/assets_dashboard/images/banner-1.png',
    banner2: 'http://192.168.1.3:8080/assets/assets_dashboard/images/banner-2.png',
    banner3: 'http://192.168.1.3:8080/assets/assets_dashboard/images/banner-3.png',
  },

  // Logo
  LOGO: 'http://192.168.1.3:8080/assets/assets_dashboard/images/logo.svg',

  // Upload Path untuk Produk
  UPLOAD_PATH: 'http://192.168.1.3:8080/assets/upload',

  // Timeout untuk requests
  REQUEST_TIMEOUT: 10000,

  // Debug mode
  DEBUG: true,
};

// Helper function untuk build image URL
export const getImageUrl = (filename: string): string => {
  if (filename.startsWith('http')) {
    return filename; // URL sudah lengkap
  }
  return `${CONFIG.UPLOAD_PATH}/${filename}`;
};

// Helper function untuk build banner URL
export const getBannerUrl = (bannerKey: keyof typeof CONFIG.BANNERS): string => {
  return CONFIG.BANNERS[bannerKey];
};
