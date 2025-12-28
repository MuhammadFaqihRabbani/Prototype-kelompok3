// ==========================================
// AI Plant Whisperer - Main JavaScript
// ==========================================

// ==========================================
// GLOBAL STATE
// ==========================================
let analysisData = {
    soilMoisture: 45,
    temperature: 29,
    lightIntensity: 'medium',
    plantName: '',
    imagePreview: null,
    condition: 'healthy',
    confidence: 92,
    recommendations: []
};

// ==========================================
// MODAL FUNCTIONS
// ==========================================
function showInfoModal(type) {
    const modal = document.getElementById('infoModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');

    if (!modal) return;

    let title = '';
    let content = '';

    if (type === 'environmental') {
        title = 'Data Lingkungan';
        content = `
            <p><strong>Kelembaban Tanah:</strong> Mengukur kandungan air dalam tanah. Nilai optimal bervariasi tergantung jenis tanaman.</p>
            <p><strong>Suhu Udara:</strong> Mempengaruhi laju fotosintesis dan respirasi tanaman.</p>
            <p><strong>Intensitas Cahaya:</strong> Menentukan kemampuan tanaman untuk fotosintesis.</p>
        `;
    } else if (type === 'results') {
        title = 'Hasil Analisis';
        content = `
            <p>Hasil analisis menampilkan:</p>
            <ul>
                <li>Status kondisi tanaman (Sehat/Stres/Penyakit)</li>
                <li>Tingkat kepercayaan AI (0-100%)</li>
                <li>Rekomendasi perawatan spesifik</li>
                <li>Visualisasi data lingkungan</li>
            </ul>
        `;
    }

    modalTitle.textContent = title;
    modalBody.innerHTML = content;
    modal.classList.add('show');
}

function closeModal() {
    const modal = document.getElementById('infoModal');
    if (modal) {
        modal.classList.remove('show');
    }
}

function showContactInfo() {
    showNotification('Hubungi kami di: support@aiplantwhisperer.com', 'success');
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('infoModal');
    if (event.target === modal) {
        closeModal();
    }
}

// ==========================================
// IMAGE UPLOAD FUNCTIONS
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    const plantImageInput = document.getElementById('plantImage');
    if (plantImageInput) {
        plantImageInput.addEventListener('change', handleImageUpload);
    }

    // Sync range sliders with number inputs
    syncRangeInputs();
});

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
        showNotification('Ukuran file terlalu besar. Maksimal 5MB.', 'error');
        event.target.value = '';
        return;
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
        showNotification('File harus berupa gambar.', 'error');
        event.target.value = '';
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        analysisData.imagePreview = e.target.result;
        displayImagePreview(e.target.result);
    };
    reader.readAsDataURL(file);
}

function displayImagePreview(imageSrc) {
    const uploadLabel = document.getElementById('uploadLabel');
    const imagePreview = document.getElementById('imagePreview');
    const previewImg = document.getElementById('previewImg');

    if (uploadLabel && imagePreview && previewImg) {
        uploadLabel.style.display = 'none';
        previewImg.src = imageSrc;
        imagePreview.style.display = 'block';
    }
}

function removeImage() {
    const plantImageInput = document.getElementById('plantImage');
    const uploadLabel = document.getElementById('uploadLabel');
    const imagePreview = document.getElementById('imagePreview');

    if (plantImageInput) plantImageInput.value = '';
    if (uploadLabel) uploadLabel.style.display = 'flex';
    if (imagePreview) imagePreview.style.display = 'none';
    
    analysisData.imagePreview = null;
}

// ==========================================
// RANGE SLIDER SYNC
// ==========================================
function syncRangeInputs() {
    // Soil Moisture
    const soilMoistureInput = document.getElementById('soilMoisture');
    const soilMoistureRange = document.getElementById('soilMoistureRange');

    if (soilMoistureInput && soilMoistureRange) {
        soilMoistureInput.addEventListener('input', (e) => {
            soilMoistureRange.value = e.target.value;
        });
        soilMoistureRange.addEventListener('input', (e) => {
            soilMoistureInput.value = e.target.value;
        });
    }

    // Temperature
    const temperatureInput = document.getElementById('temperature');
    const temperatureRange = document.getElementById('temperatureRange');

    if (temperatureInput && temperatureRange) {
        temperatureInput.addEventListener('input', (e) => {
            temperatureRange.value = e.target.value;
        });
        temperatureRange.addEventListener('input', (e) => {
            temperatureInput.value = e.target.value;
        });
    }
}

// ==========================================
// FORM SUBMISSION
// ==========================================
const plantInputForm = document.getElementById('plantInputForm');
if (plantInputForm) {
    plantInputForm.addEventListener('submit', handleFormSubmit);
}

function handleFormSubmit(event) {
    event.preventDefault();

    // Validate image upload
    if (!analysisData.imagePreview) {
        showNotification('Harap upload foto tanaman terlebih dahulu.', 'warning');
        return;
    }

    // Collect form data
    analysisData.soilMoisture = parseInt(document.getElementById('soilMoisture').value);
    analysisData.temperature = parseInt(document.getElementById('temperature').value);
    analysisData.lightIntensity = document.getElementById('lightIntensity').value;
    analysisData.plantName = document.getElementById('plantName').value || 'Tanaman Tidak Disebutkan';

    // Store in sessionStorage
    sessionStorage.setItem('analysisData', JSON.stringify(analysisData));

    // Navigate to process page
    window.location.href = 'process.html';
}

// ==========================================
// QUICK FILL DATA
// ==========================================
function fillSampleData(sampleNumber) {
    const samples = window.SAMPLE_DATA || [
        { soilMoisture: 45, temperature: 29, lightIntensity: 'medium', plantName: 'Tomat' },
        { soilMoisture: 30, temperature: 33, lightIntensity: 'high', plantName: 'Cabai' },
        { soilMoisture: 55, temperature: 27, lightIntensity: 'low', plantName: 'Bayam' }
    ];

    const sample = samples[sampleNumber - 1];
    if (!sample) return;

    // Fill form fields
    const soilMoistureInput = document.getElementById('soilMoisture');
    const soilMoistureRange = document.getElementById('soilMoistureRange');
    const temperatureInput = document.getElementById('temperature');
    const temperatureRange = document.getElementById('temperatureRange');
    const lightIntensitySelect = document.getElementById('lightIntensity');
    const plantNameInput = document.getElementById('plantName');

    if (soilMoistureInput) soilMoistureInput.value = sample.soilMoisture;
    if (soilMoistureRange) soilMoistureRange.value = sample.soilMoisture;
    if (temperatureInput) temperatureInput.value = sample.temperature;
    if (temperatureRange) temperatureRange.value = sample.temperature;
    if (lightIntensitySelect) lightIntensitySelect.value = sample.lightIntensity;
    if (plantNameInput) plantNameInput.value = sample.plantName;

    showNotification('Data contoh telah diisi!', 'success');
}

// ==========================================
// ANALYSIS PROCESS SIMULATION
// ==========================================
function startAnalysisSimulation() {
    const steps = ['step1', 'step2', 'step3', 'step4', 'step5'];
    const progressFill = document.getElementById('progressFill');
    const progressPercent = document.getElementById('progressPercent');
    const funFacts = [
        'Tahukah Anda? Tanaman dapat berkomunikasi dengan tanaman lain melalui jaringan akar dan sinyal kimia.',
        'Fakta Menarik: Beberapa tanaman dapat "mendengar" suara air mengalir dan mengarahkan akarnya ke sumber air.',
        'Ilmu Pengetahuan: Tanaman memiliki sistem kekebalan yang dapat "mengingat" serangan patogen sebelumnya.',
        'Penelitian Menunjukkan: Tanaman dapat merasakan sentuhan dan merespons dengan perubahan pertumbuhan.',
        'Studi Terbaru: Musik klasik dapat mempengaruhi pertumbuhan beberapa jenis tanaman.'
    ];

    let currentStep = 0;
    let progress = 0;

    const interval = setInterval(() => {
        // Update progress
        progress += 20;
        if (progressFill) progressFill.style.width = progress + '%';
        if (progressPercent) progressPercent.textContent = progress;

        // Update step status
        if (currentStep > 0) {
            const prevStep = document.getElementById(steps[currentStep - 1]);
            if (prevStep) {
                prevStep.classList.remove('active');
                prevStep.classList.add('completed');
                const statusIcon = prevStep.querySelector('.step-status i');
                if (statusIcon) {
                    statusIcon.className = 'fas fa-check-circle';
                }
            }
        }

        if (currentStep < steps.length) {
            const currentStepElement = document.getElementById(steps[currentStep]);
            if (currentStepElement) {
                currentStepElement.classList.add('active');
            }
        }

        // Update fun fact
        const funFactElement = document.getElementById('funFact');
        if (funFactElement && currentStep < funFacts.length) {
            funFactElement.textContent = funFacts[currentStep];
        }

        currentStep++;

        // Complete simulation
        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                // Determine result based on stored data
                determineAnalysisResult();
                window.location.href = 'result.html';
            }, 1000);
        }
    }, 1500);
}

// ==========================================
// DETERMINE ANALYSIS RESULT
// ==========================================
function determineAnalysisResult() {
    // Get stored analysis data
    const storedData = sessionStorage.getItem('analysisData');
    if (storedData) {
        analysisData = JSON.parse(storedData);
    }

    // Analyze conditions
    const { soilMoisture, temperature, lightIntensity } = analysisData;

    // Determine plant condition
    let condition = 'healthy';
    let confidence = 92;
    let recommendations = [];

    // Water stress
    if (soilMoisture < 35) {
        condition = 'stress';
        confidence = 87;
        recommendations.push('Tingkatkan frekuensi penyiraman. Tanah terlalu kering.');
        recommendations.push('Periksa sistem irigasi untuk memastikan distribusi air merata.');
    }

    // Heat stress
    if (temperature > 32) {
        condition = 'stress';
        confidence = 85;
        recommendations.push('Berikan naungan parsial untuk mengurangi paparan panas berlebih.');
        recommendations.push('Tingkatkan ventilasi udara di sekitar tanaman.');
    }

    // Nutrient deficiency (low moisture + low light)
    if (soilMoisture > 50 && lightIntensity === 'low') {
        condition = 'disease';
        confidence = 78;
        recommendations.push('Kurangi penyiraman untuk mencegah pembusukan akar.');
        recommendations.push('Pindahkan tanaman ke lokasi dengan cahaya lebih baik.');
        recommendations.push('Periksa tanda-tanda jamur atau penyakit pada daun.');
    }

    // Healthy condition
    if (soilMoisture >= 40 && soilMoisture <= 60 && temperature >= 25 && temperature <= 30 && lightIntensity === 'medium') {
        condition = 'healthy';
        confidence = 94;
        recommendations.push('Tanaman dalam kondisi optimal. Lanjutkan perawatan rutin.');
        recommendations.push('Monitor secara berkala untuk deteksi dini masalah potensial.');
    }

    // Store results
    analysisData.condition = condition;
    analysisData.confidence = confidence;
    analysisData.recommendations = recommendations.length > 0 ? recommendations : [
        'Pertahankan kondisi lingkungan saat ini.',
        'Lakukan pemupukan rutin sesuai kebutuhan tanaman.',
        'Pantau kesehatan tanaman secara berkala.'
    ];
    analysisData.analysisTime = new Date().toLocaleString('id-ID');
    analysisData.analysisId = 'APW-' + Date.now().toString(36).toUpperCase();

    sessionStorage.setItem('analysisData', JSON.stringify(analysisData));
}

// ==========================================
// DISPLAY ANALYSIS RESULTS
// ==========================================
function displayAnalysisResults() {
    // Retrieve stored data
    const storedData = sessionStorage.getItem('analysisData');
    if (storedData) {
        analysisData = JSON.parse(storedData);
    }

    const { condition, confidence, recommendations, soilMoisture, temperature, lightIntensity, analysisTime, analysisId } = analysisData;

    // Update condition status
    const conditionCard = document.querySelector('.condition-card');
    const statusIcon = document.querySelector('.status-icon i');
    const statusText = document.getElementById('statusText');
    const statusDescription = document.getElementById('statusDescription');

    if (conditionCard) {
        conditionCard.classList.add(condition);
    }

    if (statusText) {
        const statusTexts = {
            healthy: 'Sehat',
            stress: 'Stres',
            disease: 'Perlu Perhatian'
        };
        statusText.textContent = statusTexts[condition] || 'Sehat';
    }

    if (statusDescription) {
        const descriptions = {
            healthy: 'Tanaman dalam kondisi baik dan sehat',
            stress: 'Tanaman mengalami stres lingkungan',
            disease: 'Tanaman memerlukan perhatian khusus'
        };
        statusDescription.textContent = descriptions[condition] || 'Tanaman dalam kondisi baik';
    }

    if (statusIcon) {
        const icons = {
            healthy: 'fa-leaf',
            stress: 'fa-exclamation-triangle',
            disease: 'fa-heartbeat'
        };
        statusIcon.className = 'fas ' + (icons[condition] || 'fa-leaf');
    }

    // Update confidence score
    updateConfidenceScore(confidence);

    // Update environmental data
    if (document.getElementById('envMoisture')) {
        document.getElementById('envMoisture').textContent = soilMoisture + '%';
    }
    if (document.getElementById('envTemp')) {
        document.getElementById('envTemp').textContent = temperature + '°C';
    }
    if (document.getElementById('envLight')) {
        const lightTexts = { low: 'Rendah', medium: 'Sedang', high: 'Tinggi' };
        document.getElementById('envLight').textContent = lightTexts[lightIntensity] || 'Sedang';
    }

    // Update environmental status icons
    updateEnvironmentalStatus(soilMoisture, temperature, lightIntensity);

    // Display recommendations
    displayRecommendations(recommendations);

    // Update analysis details
    if (document.getElementById('analysisTime')) {
        document.getElementById('analysisTime').textContent = analysisTime || new Date().toLocaleString('id-ID');
    }
    if (document.getElementById('analysisId')) {
        document.getElementById('analysisId').textContent = analysisId || 'APW-' + Date.now().toString(36).toUpperCase();
    }

    // Show low confidence warning
    if (confidence < 70) {
        const confidenceNote = document.getElementById('confidenceNote');
        if (confidenceNote) {
            confidenceNote.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Tingkat kepercayaan rendah. Konsultasi dengan ahli agronomi disarankan.';
            confidenceNote.classList.remove('hidden');
        }
    }
}

function updateConfidenceScore(confidence) {
    const confidenceValue = document.getElementById('confidenceValue');
    const confidenceCircle = document.getElementById('confidenceCircle');

    if (confidenceValue) {
        confidenceValue.textContent = confidence + '%';
    }

    if (confidenceCircle) {
        // Calculate stroke-dashoffset
        const circumference = 2 * Math.PI * 54; // radius = 54
        const offset = circumference - (confidence / 100) * circumference;
        confidenceCircle.style.strokeDashoffset = offset;

        // Change color based on confidence level
        if (confidence >= 85) {
            confidenceCircle.style.stroke = '#7BAE7F'; // success
        } else if (confidence >= 70) {
            confidenceCircle.style.stroke = '#F5B041'; // warning
        } else {
            confidenceCircle.style.stroke = '#E74C3C'; // danger
        }
    }
}

function updateEnvironmentalStatus(soilMoisture, temperature, lightIntensity) {
    const moistureStatus = document.getElementById('moistureStatus');
    const tempStatus = document.getElementById('tempStatus');
    const lightStatus = document.getElementById('lightStatus');

    if (moistureStatus) {
        moistureStatus.innerHTML = soilMoisture >= 35 && soilMoisture <= 65 
            ? '<i class="fas fa-check-circle"></i>' 
            : '<i class="fas fa-exclamation-triangle"></i>';
    }

    if (tempStatus) {
        tempStatus.innerHTML = temperature >= 20 && temperature <= 32 
            ? '<i class="fas fa-check-circle"></i>' 
            : '<i class="fas fa-exclamation-triangle"></i>';
    }

    if (lightStatus) {
        lightStatus.innerHTML = lightIntensity === 'medium' || lightIntensity === 'high'
            ? '<i class="fas fa-check-circle"></i>' 
            : '<i class="fas fa-exclamation-triangle"></i>';
    }
}

function displayRecommendations(recommendations) {
    const recommendationsList = document.getElementById('recommendationsList');
    if (!recommendationsList) return;

    recommendationsList.innerHTML = '';

    recommendations.forEach(rec => {
        const recItem = document.createElement('div');
        recItem.className = 'recommendation-item';
        recItem.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <div class="recommendation-text">${rec}</div>
        `;
        recommendationsList.appendChild(recItem);
    });
}

// ==========================================
// NOTIFICATION SYSTEM
// ==========================================
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const icon = type === 'success' ? 'fa-check-circle' : 
                 type === 'warning' ? 'fa-exclamation-triangle' : 
                 'fa-times-circle';
    
    notification.innerHTML = `
        <i class="fas ${icon}"></i>
        <span class="notification-text">${message}</span>
    `;

    document.body.appendChild(notification);

    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}
