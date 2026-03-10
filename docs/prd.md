# FinSight AI Requirements Document

## 1. Application Overview

### 1.1 Application Name
FinSight AI

### 1.2 Application Description
A financial intelligence application designed for African SMEs (Small and Medium Enterprises) to manage transactions, track cash flow, generate AI-powered financial predictions, and assess business credit scores.

## 2. Core Features

### 2.1 Authentication
- Phone number login with OTP verification
- Simple login interface with phone input field
- OTP verification step

### 2.2 Dashboard
- Sidebar navigation with sections: Dashboard, Transactions, Predictions, Settings
- Top bar displaying user name and language selector
- Main dashboard displays:
  - Current balance (calculated from all transactions)
  - Business Stability Score (0-100 scale with color coding)
  - 7-day cash flow chart
  - AI alert banner for financial warnings

### 2.3 Transactions Management
- Transaction list with filtering options (Income/Expense/All)
- Add transaction functionality with form fields:
  - Amount input
  - Type selector (Income/Expense)
  - Category field with auto-suggestions
  - Description text field
  - Cash transaction checkbox
- Voice input capability for transaction entry

### 2.4 AI Predictions
- Generate Forecast button to trigger predictions
- Display 7-day daily prediction cards showing:
  - Predicted income and expenses per day
  - Confidence percentage
  - Risk alerts
  - AI-generated explanation text

### 2.5 Credit Score Assessment
- Business credit score calculation (0-100 scale)
- Display of factors affecting the score
- AI-generated advice for score improvement

### 2.6 Voice Transcription
- Audio recording functionality
- Voice-to-text conversion for transaction input

### 2.7 Settings
- Language selection (English, Swahili, French)
- User profile management

## 3. Data Structure

### 3.1 User Data
- User ID
- Phone number
- Name
- Preferred language
- Account creation and update timestamps

### 3.2 Transaction Data
- Transaction ID
- User ID
- Amount
- Type (Income or Expense)
- Category
- Description
- Cash transaction indicator
- Transaction timestamp

### 3.3 Prediction Data
- Prediction ID
- User ID
- Prediction type (Cash Flow or Risk)
- Prediction data (daily forecasts)
- Confidence level
- Creation timestamp

### 3.4 Credit Score Data
- Score ID
- User ID
- Score value (0-100)
- Contributing factors
- Improvement advice
- Last update timestamp

## 4. User Interface Components

### 4.1 Key Components
- Balance Card: Displays current balance with trend indicator
- Stability Score: Circular progress indicator (0-100) with color coding (red/yellow/green)
- Cash Flow Chart: Area chart showing 7-day cash flow trends
- Transaction List: Filterable table of all transactions
- Transaction Form: Modal dialog for adding transactions with voice input option
- Prediction Card: Daily forecast display with confidence metrics
- Alert Banner: Styled warning banner for financial alerts
- Voice Recorder: Recording button with active state indication

### 4.2 Design Guidelines
- Mobile-first responsive design
- Color scheme: Emerald (success), Amber (warning), Rose (danger), Slate (neutral)
- Use of shadcn/ui components: Button, Card, Input, Dialog, Select, Badge, Progress
- Optional African-inspired warm color accents

## 5. API Integration

### 5.1 Authentication API
- OTP verification endpoint

### 5.2 Transaction API
- List user transactions
- Create new transaction

### 5.3 AI Prediction API
- Generate 7-day cash flow forecast
- Analyze last 90 days of transaction history
- Return daily predictions with confidence levels and alerts

### 5.4 Credit Score API
- Calculate business credit score
- Analyze transaction patterns
- Generate improvement recommendations

### 5.5 Voice Transcription API
- Convert audio input to text
- Support transaction data extraction from voice

### 5.6 M-Pesa Webhook (Mock)
- Accept payment notifications
- Auto-create transaction records

## 6. Multilingual Support
- Supported languages: English, Swahili, French
- Language switcher in settings page
- All UI text translatable

## 7. Technical Requirements

### 7.1 Backend Services
- Database: Supabase (PostgreSQL)
- AI Services: OpenAI GPT-4 for predictions, OpenAI Whisper for voice transcription

### 7.2 Key Functionalities
- Error handling for all API operations
- Loading states for asynchronous operations
- Try-catch blocks for database operations
- Console logging for debugging
- Mobile responsive design mandatory

## 8. Implementation Priority

1. Project setup and configuration
2. Database schema implementation
3. Authentication system
4. Dashboard layout and navigation
5. Transaction management (CRUD operations)
6. AI prediction feature
7. Credit score calculation
8. Voice transcription integration
9. UI polish and animations
10. Deployment

## 9. AI Prediction Logic

### 9.1 Prediction Prompt
The AI system analyzes the last 90 days of transaction history and generates:
- Daily income and expense predictions for next 7 days
- Alert messages for potential cash flow issues
- Confidence percentage for predictions
- Detailed explanation of prediction rationale

### 9.2 Credit Score Calculation
- Analyzes transaction history patterns
- Identifies key factors affecting creditworthiness
- Generates actionable advice for score improvement
- Updates score periodically based on new transactions