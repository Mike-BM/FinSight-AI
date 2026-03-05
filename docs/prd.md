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
- Sidebar navigation with sections: Dashboard, Transactions, Predictions, Community, AI Coach, Settings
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

### 2.7 Community & Peer Insights
- Peer comparison component displaying:
  - User's percentile rank among similar businesses
  - Community size (number of similar businesses)
  - Revenue comparison chart (User vs Average vs Top 10% vs Best)
  - Location-based insights (area name, rent comparison, market trends)
- Anonymous tips from top performers with like counts
- Business type and location-based benchmarking

### 2.8 AI Business Coach
- Chat interface with message history
- Text input for questions
- Voice recording capability for voice queries
- AI-generated responses with:
  - Contextual advice based on user's financial data
  - Suggested follow-up questions
  - Insight cards (warnings, opportunities)
- Pre-loaded conversation starters
- Smooth scrolling message display
- Loading states during AI response generation

### 2.9 Settings
- Language selection (English, Swahili, French)
- User profile management

## 3. Data Structure

### 3.1 User Data
- User ID
- Phone number
- Name
- Preferred language
- Business type
- Location/area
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

### 3.5 Community Data
- Aggregated anonymous statistics by business type and location
- Revenue benchmarks (average, top 10%, best)
- Location-based market insights
- Anonymous tips from top performers with engagement metrics

### 3.6 AI Coach Conversation Data
- Conversation ID
- User ID
- Message history (role, content, timestamp)
- Suggested actions
- Insight cards generated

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
- Peer Comparison Card: Bar chart with revenue comparison and location insights
- Tips List: Anonymous tips from top performers with like counts
- Chat Interface: Message bubbles with user/assistant distinction, suggestion chips, insight cards
- Voice Input Button: Microphone toggle with recording state

### 4.2 Design Guidelines
- Mobile-first responsive design
- Color scheme: Emerald (success), Amber (warning), Rose (danger), Slate (neutral), Purple (premium features)
- Use of shadcn/ui components: Button, Card, Input, Dialog, Select, Badge, Progress
- Animation library: Framer Motion for smooth transitions
- Chart library: Recharts for data visualization
- Icons: Lucide React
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

### 5.7 Community Insights API
- Fetch aggregated peer comparison data by business type and location
- Retrieve anonymous tips from top performers
- Get location-based market insights

### 5.8 AI Business Coach API
- Send user query with context (user data, transaction history)
- Receive AI-generated response with suggestions and insights
- Support voice-to-text conversion for voice queries

## 6. Multilingual Support
- Supported languages: English, Swahili, French
- Language switcher in settings page
- All UI text translatable

## 7. Technical Requirements

### 7.1 Backend Services
- Database: Supabase (PostgreSQL)
- AI Services: OpenAI GPT-4 for predictions and business coach, OpenAI Whisper for voice transcription

### 7.2 Key Functionalities
- Error handling for all API operations
- Loading states for asynchronous operations
- Try-catch blocks for database operations
- Console logging for debugging
- Mobile responsive design mandatory
- Real-time message updates in chat interface
- Smooth scrolling and animations

## 8. Implementation Priority

1. Project setup and configuration
2. Database schema implementation
3. Authentication system
4. Dashboard layout and navigation
5. Transaction management (CRUD operations)
6. AI prediction feature
7. Credit score calculation
8. Voice transcription integration
9. Community & Peer Insights feature
10. AI Business Coach feature
11. UI polish and animations
12. Deployment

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

## 10. Community & Peer Insights Logic

### 10.1 Peer Comparison
- Aggregate anonymous data from businesses with similar type and location
- Calculate user's percentile rank
- Display revenue benchmarks (average, top 10%, best performer)
- Provide location-specific insights (rent comparison, market trends)

### 10.2 Anonymous Tips
- Collect and display tips from top-performing businesses
- Track engagement metrics (likes)
- Filter tips by relevance to user's business type

## 11. AI Business Coach Logic

### 11.1 Contextual Responses
- Analyze user query combined with:
  - Transaction history
  - Cash flow patterns
  - Credit score
  - Business type and location
  - Peer comparison data
- Generate personalized advice
- Provide actionable suggestions
- Identify opportunities and warnings

### 11.2 Conversation Flow
- Maintain message history for context
- Offer suggested follow-up questions
- Display insight cards for key findings
- Support both text and voice input
- Smooth scrolling to latest message