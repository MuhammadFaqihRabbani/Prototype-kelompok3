// ==========================================
// AI Plant Whisperer - Dummy Data
// Sample environmental data for quick testing
// ==========================================

// Sample Data for Quick Fill
const SAMPLE_DATA = [
    {
        id: 1,
        soilMoisture: 45,
        temperature: 29,
        lightIntensity: 'medium',
        plantName: 'Tomat',
        condition: 'healthy',
        confidence: 94,
        description: 'Kondisi optimal untuk pertumbuhan tomat'
    },
    {
        id: 2,
        soilMoisture: 30,
        temperature: 33,
        lightIntensity: 'high',
        plantName: 'Cabai',
        condition: 'stress',
        confidence: 87,
        description: 'Tanaman mengalami stres air dan panas'
    },
    {
        id: 3,
        soilMoisture: 55,
        temperature: 27,
        lightIntensity: 'low',
        plantName: 'Bayam',
        condition: 'disease',
        confidence: 78,
        description: 'Risiko pembusukan akar dan defisiensi cahaya'
    },
    {
        id: 4,
        soilMoisture: 25,
        temperature: 35,
        lightIntensity: 'high',
        plantName: 'Padi',
        condition: 'stress',
        confidence: 82,
        description: 'Stres panas ekstrim dan kekurangan air'
    },
    {
        id: 5,
        soilMoisture: 60,
        temperature: 26,
        lightIntensity: 'medium',
        plantName: 'Selada',
        condition: 'healthy',
        confidence: 91,
        description: 'Kondisi baik untuk pertumbuhan selada'
    }
];

// Environmental Thresholds
const ENVIRONMENTAL_THRESHOLDS = {
    soilMoisture: {
        veryLow: 25,
        low: 35,
        optimal: 45,
        high: 65,
        veryHigh: 75
    },
    temperature: {
        veryLow: 15,
        low: 20,
        optimal: 25,
        high: 32,
        veryHigh: 38
    },
    lightIntensity: {
        low: { min: 0, max: 5000, label: 'Rendah' },
        medium: { min: 5000, max: 15000, label: 'Sedang' },
        high: { min: 15000, max: 50000, label: 'Tinggi' }
    }
};

// Plant Conditions and Recommendations
const PLANT_CONDITIONS = {
    healthy: {
        label: 'Sehat',
        icon: 'fa-leaf',
        color: '#7BAE7F',
        description: 'Tanaman dalam kondisi baik dan sehat',
        recommendations: [
            'Pertahankan kondisi lingkungan saat ini.',
            'Lakukan pemupukan rutin sesuai kebutuhan tanaman.',
            'Pantau kesehatan tanaman secara berkala.',
            'Pastikan drainase tanah berfungsi dengan baik.'
        ]
    },
    stress: {
        label: 'Stres',
        icon: 'fa-exclamation-triangle',
        color: '#F5B041',
        description: 'Tanaman mengalami stres lingkungan',
        recommendations: [
            'Evaluasi kondisi kelembaban dan suhu lingkungan.',
            'Tingkatkan frekuensi monitoring harian.',
            'Sesuaikan penyiraman dengan kebutuhan tanaman.',
            'Berikan naungan jika suhu terlalu tinggi.',
            'Periksa sistem drainase dan aerasi tanah.'
        ]
    },
    disease: {
        label: 'Perlu Perhatian',
        icon: 'fa-heartbeat',
        color: '#E74C3C',
        description: 'Tanaman memerlukan perhatian khusus',
        recommendations: [
            'Konsultasi dengan ahli agronomi sesegera mungkin.',
            'Isolasi tanaman jika diperlukan untuk mencegah penyebaran.',
            'Periksa tanda-tanda penyakit pada daun dan akar.',
            'Terapkan treatment khusus sesuai diagnosis.',
            'Dokumentasikan perubahan kondisi tanaman.',
            'Evaluasi ulang kondisi lingkungan secara menyeluruh.'
        ]
    }
};

// Model Information
const MODEL_INFO = {
    version: 'v2.4.1',
    releaseDate: '15 November 2024',
    trainingDataset: '50,000+ gambar tanaman',
    accuracy: '92.3%',
    plantSpecies: '25+ spesies',
    lastUpdate: 'Desember 2024',
    framework: 'TensorFlow & PyTorch',
    deploymentStatus: 'Production (Prototype)'
};

// Analysis Statistics (for dashboard)
const DASHBOARD_STATS = {
    todayAnalysis: 127,
    healthyPlants: 89,
    needsAttention: 14,
    totalUsers: 543,
    avgConfidence: 88.5,
    mostAnalyzedPlant: 'Tomat'
};

// Fun Facts for Loading Screen
const FUN_FACTS = [
    'Tahukah Anda? Tanaman dapat berkomunikasi dengan tanaman lain melalui jaringan akar dan sinyal kimia.',
    'Fakta Menarik: Beberapa tanaman dapat "mendengar" suara air mengalir dan mengarahkan akarnya ke sumber air.',
    'Ilmu Pengetahuan: Tanaman memiliki sistem kekebalan yang dapat "mengingat" serangan patogen sebelumnya.',
    'Penelitian Menunjukkan: Tanaman dapat merasakan sentuhan dan merespons dengan perubahan pertumbuhan.',
    'Studi Terbaru: Musik klasik dapat mempengaruhi pertumbuhan beberapa jenis tanaman.',
    'Fakta Unik: Tanaman dapat memproduksi senyawa kimia untuk melindungi diri dari hama.',
    'Pengetahuan: Akar tanaman dapat tumbuh mengikuti arah gravitasi (gravitropisme).',
    'Menarik: Beberapa tanaman dapat mengubah warna daunnya sebagai respons terhadap stres.',
    'Sains: Fotosintesis menghasilkan sekitar 130 miliar ton oksigen per tahun di seluruh dunia.',
    'Penelitian: Tanaman dapat merasakan getaran dan menggunakannya untuk mendeteksi bahaya.'
];

// Common Plant Diseases (for reference)
const COMMON_DISEASES = {
    leafSpot: {
        name: 'Bercak Daun',
        symptoms: ['Bercak coklat pada daun', 'Daun menguning', 'Gugur daun'],
        causes: ['Jamur', 'Bakteri', 'Kelembaban tinggi'],
        treatment: ['Buang daun terinfeksi', 'Fungisida', 'Tingkatkan sirkulasi udara']
    },
    rootRot: {
        name: 'Busuk Akar',
        symptoms: ['Akar berwarna coklat/hitam', 'Pertumbuhan terhambat', 'Layu'],
        causes: ['Penyiraman berlebih', 'Drainase buruk', 'Jamur patogen'],
        treatment: ['Kurangi penyiraman', 'Perbaiki drainase', 'Ganti media tanam']
    },
    powderyMildew: {
        name: 'Embun Tepung',
        symptoms: ['Lapisan putih seperti tepung', 'Daun keriting', 'Pertumbuhan abnormal'],
        causes: ['Kelembaban tinggi', 'Ventilasi buruk', 'Jamur'],
        treatment: ['Fungisida', 'Tingkatkan ventilasi', 'Kurangi kelembaban']
    },
    nutrientDeficiency: {
        name: 'Defisiensi Nutrisi',
        symptoms: ['Klorosis (daun kuning)', 'Pertumbuhan kerdil', 'Daun pucat'],
        causes: ['pH tanah tidak sesuai', 'Kurang pupuk', 'Nutrisi tidak seimbang'],
        treatment: ['Pemupukan berimbang', 'Sesuaikan pH tanah', 'Tambahkan kompos']
    }
};

// Export data for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        SAMPLE_DATA,
        ENVIRONMENTAL_THRESHOLDS,
        PLANT_CONDITIONS,
        MODEL_INFO,
        DASHBOARD_STATS,
        FUN_FACTS,
        COMMON_DISEASES
    };
}

// Make data available globally in browser
if (typeof window !== 'undefined') {
    window.SAMPLE_DATA = SAMPLE_DATA;
    window.ENVIRONMENTAL_THRESHOLDS = ENVIRONMENTAL_THRESHOLDS;
    window.PLANT_CONDITIONS = PLANT_CONDITIONS;
    window.MODEL_INFO = MODEL_INFO;
    window.DASHBOARD_STATS = DASHBOARD_STATS;
    window.FUN_FACTS = FUN_FACTS;
    window.COMMON_DISEASES = COMMON_DISEASES;
}
