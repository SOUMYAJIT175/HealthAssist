# HealthAssist 🩺

A comprehensive health companion web application designed to help users monitor and prevent airborne diseases. Features include symptom detection, mask detection using machine learning, health tracking, and emergency hospital finder.

## Features

### Core Functionality
- **User Authentication**: Secure login/signup with OTP verification
- **Symptom Detection**: Interactive risk assessment based on reported symptoms
- **Mask Detection**: Real-time webcam-based mask wearing detection using TensorFlow.js
- **Health History**: Personal medical history tracking and notes
- **Rewards System**: Points-based gamification for health activities
- **Feedback System**: User feedback collection and display
- **Chatbot Assistant**: AI-powered health assistant for queries

### Health Information
- **Disease Information**: Educational content about airborne diseases
- **Precautions**: Comprehensive prevention guidelines
- **Prevention Tips**: Lifestyle and vaccination recommendations
- **Emergency Services**: Quick access to nearby hospitals via Google Maps

### Interactive Elements
- **Live Circuit Simulation**: Embedded Tinkercad circuit for smart waste management
- **Real-time Detection**: Webcam integration for mask compliance
- **Responsive Design**: Mobile-friendly interface

## Tech Stack

### Frontend
- **HTML5/CSS3**: Modern responsive design
- **JavaScript (ES6+)**: Core application logic
- **React**: Component-based UI (alternative implementation)
- **TensorFlow.js**: Machine learning for mask detection
- **Teachable Machine**: Pre-trained image classification model

### Libraries & Frameworks
- **Font Awesome**: Icons and UI elements
- **Google Fonts (Poppins)**: Typography
- **Local Storage**: Client-side data persistence

### Machine Learning
- **Model**: Custom trained mask detection model
- **Webcam API**: Real-time video capture and processing

## Installation & Setup

### Prerequisites
- Modern web browser with webcam support
- Node.js (for React version)
- Local web server (for serving model files)

### Quick Start
1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mediapp
   ```

2. **For Vanilla JS Version**
   - Open `index.html` in a web browser
   - Ensure model files are accessible at `./my_model/`

3. **For React Version**
   ```bash
   npm install
   npm start
   ```

### Model Setup
- Place your trained Teachable Machine model files in the `my_model/` directory:
  - `model.json`
  - `metadata.json`
  - `weights.bin`

### Local Development Server
For proper model loading, serve the application locally:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .
```

## Usage

### Getting Started
1. **Login/Signup**: Create an account with phone verification
2. **Complete Profile**: Add medical history information
3. **Explore Features**: Navigate through different sections using the top navigation

### Key Workflows

#### Symptom Detection
1. Navigate to "Detection" section
2. Check applicable symptoms
3. View risk assessment and recommendations

#### Mask Detection
1. Go to "Mask Detection" section
2. Click "Start Mask Detection"
3. Allow webcam permissions
4. Position face in camera view
5. Receive real-time feedback

#### Emergency Services
1. Click "🏥 Hospital" button
2. Enter city/area
3. Open Google Maps for nearby hospitals

### Chatbot Commands
- "What precautions should I take?"
- "How do I prevent airborne diseases?"
- "How to check my risk?"
- "Where is the nearest hospital?"
- "How do rewards work?"

## Project Structure

```
mediapp/
├── index.html              # Main application (Vanilla JS)
├── app.js                  # React application entry
├── index.js                # Mask detection logic
├── styles.css              # Application styling
├── test_scrolling.html     # Test file for scrolling
├── TODO.md                 # Development tasks
├── components/             # React components
│   ├── Login.js
│   ├── Detection.js
│   ├── DiseaseInfo.js
│   ├── HospitalPopup.js
│   ├── Feedback.js
│   ├── Rewards.js
│   └── ChatBot.js
└── my_model/               # ML model files
    ├── model.json
    ├── metadata.json
    └── weights.bin
```

## Browser Compatibility

- **Chrome**: Full support (recommended)
- **Firefox**: Full support
- **Safari**: Full support
- **Edge**: Full support

### Requirements
- Webcam access for mask detection
- JavaScript enabled
- Modern browser with ES6+ support

## Privacy & Security

- **Data Storage**: All user data stored locally in browser
- **No External Tracking**: No analytics or third-party tracking
- **Webcam Usage**: Only used for mask detection with user consent
- **OTP Verification**: Mock implementation for demo purposes

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow existing code style and structure
- Test on multiple browsers
- Ensure responsive design
- Add comments for complex logic
- Update documentation as needed

## Troubleshooting

### Common Issues

**Mask Detection Not Working**
- Check webcam permissions in browser settings
- Ensure model files are in correct location
- Try refreshing the page
- Check browser console for errors

**Model Loading Errors**
- Verify `my_model/` directory contains all required files
- Ensure files are served from a local server (not file://)
- Check network tab for failed requests

**Webcam Permissions**
- Click "Allow" when prompted for camera access
- Check browser settings for camera permissions
- Try different browsers if issues persist

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Disclaimer

**This application is for educational and informational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of qualified health providers with questions about medical conditions.**

### Medical Notice
- Symptom detection is not a medical diagnosis
- Risk assessments are estimates only
- For emergencies, contact local emergency services immediately
- Consult healthcare professionals for medical concerns

## Acknowledgments

- TensorFlow.js team for machine learning capabilities
- Teachable Machine for model training platform
- Font Awesome for icons
- Unsplash for background images
- Google Maps for hospital location services

---

**Built with ❤️ for public health awareness**
