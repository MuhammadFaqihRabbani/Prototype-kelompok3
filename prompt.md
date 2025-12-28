# Prototype Creation Request

## 1. Project Information

**Project Name:** AI Plant Whisperer

**Project Type:** UI/UX Web Application Prototype for academic purposes

**Brief Description:**  
AI Plant Whisperer is a web-based prototype that simulates an intelligent agriculture assistant. The system analyzes plant leaf images and environmental sensor data to detect plant stress, diseases, or nutrient deficiencies, then provides care recommendations. This prototype is for academic simulation only and does not connect to real sensors or backend services.

---

## 2. Problems to Solve

- Problem 1: Farmers have difficulty monitoring plant health continuously and in real time.
- Problem 2: Early signs of plant stress or disease are often missed due to manual observation.
- Problem 3: Environmental data (humidity, temperature, light) is not integrated with visual plant analysis.
- Problem 4: Farmers lack clear, actionable recommendations based on data analysis.
- Problem 5: Existing solutions are often complex and not user-friendly for small-scale farmers.

---

## 3. Target Users

- User 1: Farmers and agricultural workers
- User 2: Agricultural students and researchers
- User 3: Agricultural extension officers

---

## 4. Technology Stack

- **Frontend:** HTML5, CSS3, JavaScript (vanilla)
- **Backend:** None (prototype only)
- **Database:** None (dummy and simulated data)
- **Icon Library:** Font Awesome (free CDN)

---

## 5. Design Specifications

### Colors
| Element | Color Code | Description |
|---------|------------|-------------|
| Primary | `#E8B4B8` | Soft pink (main theme) |
| Secondary | `#F6E6E8` | Light pastel background |
| Background | `#FAFAFA` | Off-white |
| Text | `#3A3A3A` | Dark gray |
| Accent | `#7BAE7F` | Green accent for plant health |

### Layout
- **Approach:** Mobile-first
- **Max Width Container:** 390px
- **Layout:** Single column, vertical scrolling
- **Buttons:** Touch-friendly (minimum height 44px)

### Interface Language
- [x] Bahasa Indonesia

---

## 6. Page Structure

### Page 1: Landing Page
**Purpose:** Introduction to the AI Plant Whisperer system  
**Required Elements:**
- App title "AI Plant Whisperer"
- Short tagline (e.g., "Listening to Plants Through AI")
- Illustration placeholder
- "Get Started" button

---

### Page 2: Dashboard
**Purpose:** Overview of system features and recent analysis  
**Required Elements:**
- Welcome message
- Feature cards:
  - Plant Image Analysis
  - Environmental Data
  - Analysis Results
  - Ethics & Transparency
- Navigation menu

---

### Page 3: Plant Data Input
**Purpose:** Simulate data input into the system  
**Required Elements:**
- Image upload field (plant leaf)
- Environmental data inputs:
  - Soil moisture
  - Air temperature
  - Light intensity
- "Analyze Plant" button

---

### Page 4: Analysis Process
**Purpose:** Show system workflow and processing steps  
**Required Elements:**
- Step indicators:
  - Data Visual
  - Environmental Data
  - Preprocessing
  - Feature Extraction
  - Plant Condition Classification
- Loading animation (simulation)

---

### Page 5: Analysis Result
**Purpose:** Display plant condition and recommendations  
**Required Elements:**
- Plant condition status (Healthy / Stress / Disease)
- Confidence score
- Care recommendations
- Visualization placeholder (chart or indicator)
- Notification if confidence is low

---

### Page 6: Ethics & Accountability
**Purpose:** Explain ethical principles applied in the system  
**Required Elements:**
- Transparency section:
  - Explanation score
  - Model version info
- Accountability section:
  - Audit log description
  - Human-in-the-loop explanation
- Simple table or card layout

---

## 7. User Flow

1. User opens the app → sees Landing Page
2. User clicks "Get Started" → enters Dashboard
3. User selects "Plant Data Input" → uploads image and inputs data
4. User clicks "Analyze Plant" → system shows Analysis Process page
5. System finishes simulation → user sees Analysis Result
6. User reviews recommendations → optionally views Ethics & Accountability page

---

## 8. Dummy Data / Simulation

### Sample Environmental Data

| No | Soil Moisture | Temperature | Light Intensity | Condition |
|----|---------------|-------------|-----------------|-----------|
| 1 | 45% | 29°C | Medium | Healthy |
| 2 | 30% | 33°C | High | Water Stress |
| 3 | 55% | 27°C | Low | Nutrient Deficiency |
| 4 | 25% | 35°C | High | Heat Stress |
| 5 | 60% | 26°C | Medium | Healthy |

---

## 9. Interactive Features Required

- [x] Image upload with preview
- [x] Form input with basic validation
- [x] Loading animation / spinner
- [x] Process simulation delay
- [x] Notification / alert message
- [x] Simple data visualization (placeholder)
- [x] Modal or info popup

---

## 10. Desired File Structure

ai-plant-whisperer/
├── index.html
├── css/
│ └── styles.css
├── js/
│ └── app.js
├── pages/
│ ├── dashboard.html
│ ├── input.html
│ ├── process.html
│ ├── result.html
│ └── ethics.html
├── data/
│ └── dummy-data.js
└── assets/
└── images/


---

## 11. What is NOT Included in the Prototype

- ❌ Real AI model inference
- ❌ Real IoT sensor integration
- ❌ Real backend or API
- ❌ Real database
- ❌ Real authentication system

---

## 12. Success Criteria

- All pages are connected correctly
- User flow is clear and intuitive
- Mobile-first layout works properly
- Dummy data is displayed consistently
- Simulated analysis feels realistic
- Ethical principles are clearly communicated

---

## 13. Additional Instructions for AI

1. Write clean, readable, and well-commented code.
2. Use CSS variables for colors.
3. Ensure all buttons have hover and active states.
4. Use Font Awesome icons via CDN.
5. Use placeholder images only.
6. Do not use any frontend framework.
7. Build all pages in one complete output.
8. Provide a brief explanation of how to run the prototype locally.