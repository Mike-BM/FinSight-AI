# FinSight AI Requirements Document

## 1. Application Overview

### 1.1 Application Name
FinSight AI

### 1.2 Application Description
A financial intelligence application designed for African SMEs (Small and Medium Enterprises) to manage transactions, track cash flow, generate AI-powered financial predictions, and assess business credit scores. The application is optimized for African market patterns, offline-first functionality, and local business practices including market day intelligence, chama integration, and seasonal awareness.

## 2. Core Features

### 2.1 Authentication
- Phone number login with OTP verification
- Simple login interface with phone input field
- OTP verification step

### 2.2 Dashboard
- Sidebar navigation with sections: Dashboard, Transactions, Predictions, Community, AI Coach, Market Intelligence, Settings
- Top bar displaying user name and language selector
- Main dashboard displays:
  - Current balance in KSh (calculated from all transactions)
  - Business Stability Score (0-100 scale with color coding: red/yellow/green)
  - 7-day cash flow chart
  - AI alert banner for financial warnings
  - Market Day Alert card with countdown and revenue predictions
  - Seasonal awareness warnings
  - Offline indicator with pending transaction count

### 2.3 Transactions Management
- Transaction list with filtering options (Income/Expense/All/Personal/Business)
- Add transaction functionality with form fields:
  - Amount input (KSh)
  - Type selector (Income/Expense)
  - Category field with auto-suggestions
  - Description text field
  - Cash transaction checkbox
  - Personal/Business tag selector
- Voice input capability for transaction entry (Swahili/English)
- Photo receipt scanning with AI extraction
- Offline transaction queuing with background sync

### 2.4 AI Predictions
- Generate Forecast button to trigger predictions (7-day and 30-day for Pro users)
- Display 7-day daily prediction cards showing:
  - Predicted income and expenses per day in KSh
  - Confidence percentage
  - Risk alerts
  - AI-generated explanation text
- Predictive alerts:
  - Cash shortfall warnings (5+ days advance)
  - Rent due reminders with gap calculation
  - Slow season warnings
  - Supplier payment due notifications

### 2.5 Credit Score Assessment
- Business credit score calculation (0-100 scale)
- Display of factors affecting the score
- AI-generated advice for score improvement
- Chama membership boost indicator
- Pre-approved loan offers with one-click apply

### 2.6 Voice Transcription
- Audio recording functionality
- Voice-to-text conversion for transaction input (Swahili/English)
- Voice responses in selected language
- Ask FinSight feature for voice questions and answers

### 2.7 Community & Peer Insights
- Peer comparison component displaying:
  - User's percentile rank among similar businesses
  - Community size (number of similar businesses)
  - Revenue comparison chart (User vs Average vs Top 10% vs Best) in KSh
  - Location-based insights (area name, rent comparison, market trends)
  - Savings rate comparison
- Anonymous tips from top performers with like counts
- Business type and location-based benchmarking
- Community tips: cost reduction strategies, negotiation successes
- Rankings: Top 10% indicators for savings rate, revenue growth

### 2.8 AI Business Coach
- Chat interface with message history
- Text input for questions
- Voice recording capability for voice queries (Swahili/English)
- AI-generated responses with:
  - Contextual advice based on user's financial data
  - Suggested follow-up questions
  - Insight cards (warnings, opportunities)
- Pre-loaded conversation starters
- Smooth scrolling message display
- Loading states during AI response generation
- Proactive tips: daily sales reminders, cash flow observations
- Business decision support: stock purchasing, hiring decisions, affordability checks

### 2.9 Market Day Intelligence
- Automatic detection of user's market days from transaction history
- Market day pattern recognition (e.g., Wednesday/Saturday)
- Countdown to next market day
- Expected revenue prediction for market days (range in KSh)
- Optimal restocking day suggestions (1-2 days before market)
- Market Day Alert card with revenue boost expectations
- Comparison: market day income vs regular day income

### 2.10 Seasonal Awareness
- Agricultural and business season tracking:
  - School fees seasons (January, May, September)
  - Harvest seasons for farmers
  - Holiday periods
  - Rainy season transport cost increases
- Seasonal warnings and predictions:
  - Expense increase alerts (e.g., 40% rise in January)
  - Income spike predictions for harvest
  - Sales pattern changes during holidays
- Slow season buffer building recommendations

### 2.11 Chama/SACCO Integration
- Create or join digital chamas (savings groups)
- Track group contributions
- Rotating savings visualization
- Contribution schedule and reminders
- Credit scoring boost for chama members
- Group savings progress tracking

### 2.12 Offline-First Functionality
- Service Worker implementation for offline capability
- Transaction queuing when offline
- Background sync when connection returns
- Offline indicator showing connection status
- Pending transaction count display
- Auto-sync on reconnection

### 2.13 Smart Receipts
- Photo capture of handwritten receipts
- AI extraction of:
  - Amount
  - Vendor name
  - Items purchased
  - Date
- Auto-categorization of expenses
- Digital record storage for taxes and audits

### 2.14 Family/Business Separation
- Transaction tagging: Personal or Business
- Separate dashboards for personal and business finances
- Personal income usage tracking
- Comparison with industry average (e.g., 30% personal use vs 20% average)
- Alerts when personal usage exceeds recommended levels

### 2.15 M-Pesa Integration
- M-Pesa connect card (mock)
- Auto-sync of M-Pesa transactions
- Automatic transaction record creation from M-Pesa notifications

### 2.16 Referral Program
- Referral code generation
- Invite tracking system
- Reward: 1 month Pro free per successful referral
- Referral progress display
- Leaderboard for top referrers
- Prize system for top performers

### 2.17 Subscription Tiers
- Free Tier:
  - Up to 50 transactions/month
  - Basic cash flow tracking
  - Simple reports
  - One currency (KSh)
- Pro Tier (KSh 500/month):
  - Unlimited transactions
  - AI predictions (7-day and 30-day)
  - Credit scoring
  - M-Pesa auto-sync
  - Multi-currency support
  - Priority support
- Business Tier (KSh 2,000/month):
  - Everything in Pro
  - Multiple business locations
  - Team access (5 users)
  - Advanced analytics
  - API access
  - Custom reports
- Upgrade prompts when limits reached
- Clear tier comparison display

### 2.18 Value-Added Services
- Tax filing assistance (KSh 1,000/year)
- Business registration help (KSh 2,500 one-time)
- Insurance partnerships (crop, health, business)
- Accounting software integration (QuickBooks, Sage)

### 2.19 Settings
- Language selection (English, Swahili, French)
- User profile management
- Business type and location settings
- Market day preferences
- Notification preferences
- Subscription management

## 3. Data Structure

### 3.1 User Data
- User ID
- Phone number
- Name
- Preferred language
- Business type
- Location/area
- Market days (detected pattern)
- Chama memberships
- Subscription tier
- Referral code
- Account creation and update timestamps

### 3.2 Transaction Data
- Transaction ID
- User ID
- Amount (KSh)
- Type (Income or Expense)
- Category
- Description
- Cash transaction indicator
- Personal/Business tag
- Receipt photo path (if applicable)
- Sync status (synced/pending)
- Transaction timestamp

### 3.3 Prediction Data
- Prediction ID
- User ID
- Prediction type (Cash Flow or Risk)
- Prediction period (7-day or 30-day)
- Prediction data (daily forecasts in KSh)
- Confidence level
- Alert messages
- Creation timestamp

### 3.4 Credit Score Data
- Score ID
- User ID
- Score value (0-100)
- Contributing factors
- Improvement advice
- Chama boost indicator
- Pre-approved loan offers
- Last update timestamp

### 3.5 Community Data
- Aggregated anonymous statistics by business type and location
- Revenue benchmarks (average, top 10%, best) in KSh
- Location-based market insights
- Anonymous tips from top performers with engagement metrics
- Savings rate benchmarks
- Cost reduction strategies

### 3.6 AI Coach Conversation Data
- Conversation ID
- User ID
- Message history (role, content, timestamp)
- Suggested actions
- Insight cards generated
- Voice input indicator

### 3.7 Market Intelligence Data
- User ID
- Detected market days
- Market day revenue patterns
- Regular day revenue patterns
- Optimal restocking days
- Revenue predictions

### 3.8 Seasonal Data
- Season type (school fees, harvest, holiday, rainy)
- Start and end dates
- Expected impact (expense increase %, income spike %)
- User-specific historical patterns

### 3.9 Chama Data
- Chama ID
- Chama name
- Member list
- Contribution schedule
- Contribution amounts
- Rotation order
- Total savings

### 3.10 Referral Data
- Referrer user ID
- Referee user ID
- Referral code
- Referral status (pending/completed)
- Reward status
- Referral timestamp

## 4. User Interface Components

### 4.1 Key Components
- Balance Card: Displays current balance in KSh with trend indicator
- Stability Score: Circular progress indicator (0-100) with color coding (red/yellow/green)
- Cash Flow Chart: Area chart showing 7-day cash flow trends in KSh
- Transaction List: Filterable table of all transactions with Personal/Business tags
- Transaction Form: Modal dialog for adding transactions with voice input and photo receipt options
- Prediction Card: Daily forecast display with confidence metrics in KSh
- Alert Banner: Styled warning banner for financial alerts
- Voice Recorder: Recording button with active state indication (Swahili/English)
- Peer Comparison Card: Bar chart with revenue comparison in KSh and location insights
- Tips List: Anonymous tips from top performers with like counts
- Chat Interface: Message bubbles with user/assistant distinction, suggestion chips, insight cards, voice input
- Market Day Card: Countdown timer, revenue prediction range, restocking suggestions
- Seasonal Alert Banner: Season-specific warnings and predictions
- Chama Dashboard: Group savings visualization, contribution tracker, rotation schedule
- Offline Indicator: Connection status with pending transaction count
- Receipt Scanner: Camera interface with AI extraction preview
- Separation Dashboard: Personal vs Business finance comparison
- Subscription Tier Card: Feature comparison, upgrade prompts
- Referral Widget: Code display, invite button, progress tracker, leaderboard
- M-Pesa Connect Card: Sync status, last sync time, auto-sync toggle

### 4.2 Design Guidelines
- Mobile-first responsive design
- Color scheme:
  - Emerald green (trust, money, growth) - primary
  - Warm amber accents (African sunset)
  - Rose (danger)
  - Slate (neutral)
  - Purple (premium features)
- Use of shadcn/ui components: Button, Card, Input, Dialog, Select, Badge, Progress, Tabs, Avatar
- Animation library: Framer Motion for smooth transitions
- Chart library: Recharts for data visualization
- Icons: Lucide React
- African-inspired warm color accents
- Imagery:
  - African business owners
  - Market scenes
  - Mobile phones prominently featured
- Language:
  - Friendly, approachable tone
  - Local terminology (Chama, Stock, Savings)
  - Conversational style: Let's grow your business
- Friendly, approachable illustrations

## 5. API Integration

### 5.1 Authentication API
- OTP verification endpoint

### 5.2 Transaction API
- List user transactions
- Create new transaction
- Update transaction (sync status)
- Bulk create (offline sync)

### 5.3 AI Prediction API
- Generate 7-day cash flow forecast
- Generate 30-day cash flow forecast (Pro tier)
- Analyze last 90 days of transaction history
- Return daily predictions with confidence levels and alerts in KSh
- Predictive alerts generation (cash shortfall, rent due, slow season)

### 5.4 Credit Score API
- Calculate business credit score
- Analyze transaction patterns
- Generate improvement recommendations
- Calculate chama membership boost
- Generate pre-approved loan offers

### 5.5 Voice Transcription API
- Convert audio input to text (Swahili/English)
- Support transaction data extraction from voice
- Text-to-speech for voice responses

### 5.6 M-Pesa Webhook (Mock)
- Accept payment notifications
- Auto-create transaction records

### 5.7 Community Insights API
- Fetch aggregated peer comparison data by business type and location
- Retrieve anonymous tips from top performers
- Get location-based market insights
- Fetch savings rate benchmarks

### 5.8 AI Business Coach API
- Send user query with context (user data, transaction history, market patterns)
- Receive AI-generated response with suggestions and insights
- Support voice-to-text conversion for voice queries
- Generate proactive tips

### 5.9 Market Intelligence API
- Detect market day patterns from transaction history
- Generate market day predictions
- Calculate optimal restocking days
- Compare market day vs regular day revenue

### 5.10 Seasonal Intelligence API
- Fetch seasonal calendar
- Generate seasonal predictions based on user history
- Calculate expected impact percentages

### 5.11 Chama API
- Create chama
- Join chama
- Track contributions
- Calculate rotation schedule
- Update savings totals

### 5.12 Receipt Scanning API
- Upload receipt photo
- AI extraction of amount, vendor, items, date
- Auto-categorization

### 5.13 Referral API
- Generate referral code
- Track referrals
- Update reward status
- Fetch leaderboard

### 5.14 Subscription API
- Check subscription tier
- Upgrade/downgrade tier
- Process payments
- Track usage limits

### 5.15 Data Insights API (B2B)
- Generate anonymized business intelligence reports
- Aggregate SME economic health data
- Export retail trends data

## 6. Multilingual Support
- Supported languages: English, Swahili, French
- Language switcher in settings page
- All UI text translatable
- Voice input/output in English and Swahili
- Local terminology usage (Chama, Stock, Savings)

## 7. Technical Requirements

### 7.1 Backend Services
- Database: Supabase (PostgreSQL)
- AI Services: OpenAI GPT-4 for predictions and business coach, OpenAI Whisper for voice transcription
- Real-time subscriptions for instant updates

### 7.2 Performance Requirements
- Works on 2G networks
- App size under 5MB
- Battery efficient
- Works on Android 8+
- PWA for iOS users

### 7.3 Key Functionalities
- Error handling for all API operations
- Loading states for asynchronous operations
- Try-catch blocks for database operations
- Console logging for debugging
- Mobile responsive design mandatory
- Real-time message updates in chat interface
- Smooth scrolling and animations
- Service Worker for offline functionality
- Background sync for queued transactions
- Offline indicator with real-time status

## 8. Implementation Priority

### Week 1 (Critical)
1. Fix currency to KSh everywhere
2. Working prediction generation
3. M-Pesa connect card (mock)
4. Market day detection
5. Offline indicator

### Week 2 (Differentiators)
1. Peer comparison feature
2. AI business coach chat
3. Seasonal alerts
4. Pro tier upgrade flows
5. Referral system

### Full Implementation Priority
1. Project setup and configuration
2. Database schema implementation
3. Authentication system
4. Dashboard layout and navigation
5. Transaction management (CRUD operations) with Personal/Business tags
6. Offline-first functionality with Service Worker
7. M-Pesa integration (mock)
8. Market day intelligence
9. AI prediction feature (7-day and 30-day)
10. Credit score calculation with chama boost
11. Voice transcription integration (Swahili/English)
12. Community & Peer Insights feature
13. AI Business Coach feature with voice support
14. Seasonal awareness system
15. Chama/SACCO integration
16. Smart receipts with photo scanning
17. Family/Business separation
18. Subscription tier system
19. Referral program
20. Value-added services integration
21. UI polish and animations
22. Deployment

## 9. AI Prediction Logic

### 9.1 Prediction Prompt
The AI system analyzes the last 90 days of transaction history and generates:
- Daily income and expense predictions for next 7 days (Free tier) or 30 days (Pro tier) in KSh
- Alert messages for potential cash flow issues
- Confidence percentage for predictions
- Detailed explanation of prediction rationale
- Market day pattern consideration
- Seasonal impact consideration

### 9.2 Predictive Alerts
- Cash shortfall warnings (5+ days advance)
- Rent due reminders with gap calculation in KSh
- Slow season warnings with buffer recommendations
- Supplier payment due notifications with negotiation suggestions

### 9.3 Credit Score Calculation
- Analyzes transaction history patterns
- Identifies key factors affecting creditworthiness
- Generates actionable advice for score improvement
- Updates score periodically based on new transactions
- Applies chama membership boost
- Generates pre-approved loan offers with one-click apply

## 10. Community & Peer Insights Logic

### 10.1 Peer Comparison
- Aggregate anonymous data from businesses with similar type and location
- Calculate user's percentile rank
- Display revenue benchmarks (average, top 10%, best performer) in KSh
- Provide location-specific insights (rent comparison, market trends)
- Show savings rate comparison
- Display Top 10% indicators

### 10.2 Anonymous Tips
- Collect and display tips from top-performing businesses
- Track engagement metrics (likes)
- Filter tips by relevance to user's business type
- Include cost reduction strategies and negotiation successes

## 11. AI Business Coach Logic

### 11.1 Contextual Responses
- Analyze user query combined with:
  - Transaction history
  - Cash flow patterns
  - Credit score
  - Business type and location
  - Peer comparison data
  - Market day patterns
  - Seasonal trends
- Generate personalized advice
- Provide actionable suggestions
- Identify opportunities and warnings

### 11.2 Conversation Flow
- Maintain message history for context
- Offer suggested follow-up questions
- Display insight cards for key findings
- Support both text and voice input (Swahili/English)
- Smooth scrolling to latest message
- Proactive tips: daily sales reminders, cash flow observations
- Business decision support: stock purchasing, hiring decisions, affordability checks

### 11.3 Voice Interface
- Voice input in Swahili/English
- Voice responses in selected language
- Ask FinSight feature for voice Q&A
- Suitable for less literate users

## 12. Market Day Intelligence Logic

### 12.1 Pattern Detection
- Analyze transaction history to identify recurring high-revenue days
- Detect day-of-week patterns (e.g., Wednesday/Saturday)
- Calculate average market day revenue vs regular day revenue
- Identify regional market day variations

### 12.2 Predictions and Recommendations
- Predict next market day revenue (range in KSh)
- Calculate expected revenue boost percentage
- Suggest optimal restocking days (1-2 days before market)
- Display countdown to next market day
- Show Market Day Alert card with actionable insights

## 13. Seasonal Awareness Logic

### 13.1 Season Tracking
- School fees seasons: January, May, September
- Harvest seasons: varies by region and crop type
- Holiday periods: Christmas, Easter, Eid, etc.
- Rainy season: transport cost increases

### 13.2 Impact Predictions
- Analyze user's historical data for seasonal patterns
- Predict expense increases (e.g., 40% rise in January for school fees)
- Predict income spikes during harvest or holiday seasons
- Alert users to slow seasons with buffer building recommendations
- Display seasonal warnings on dashboard

## 14. Chama/SACCO Integration Logic

### 14.1 Group Management
- Create new chama with name and member list
- Join existing chama via invite code
- Set contribution schedule (weekly, monthly)
- Define contribution amounts
- Establish rotation order

### 14.2 Tracking and Visualization
- Track individual contributions
- Calculate total group savings
- Visualize rotation schedule
- Send contribution reminders
- Display progress towards savings goals
- Apply credit score boost for active chama members

## 15. Offline-First Functionality Logic

### 15.1 Service Worker Implementation
- Cache critical app assets
- Enable offline app loading
- Queue transactions when offline
- Store pending transactions locally

### 15.2 Background Sync
- Detect connection restoration
- Auto-sync queued transactions
- Update sync status in real-time
- Display offline indicator with pending count
- Show sync success/failure notifications

## 16. Smart Receipts Logic

### 16.1 Photo Capture
- Camera interface for receipt photo
- Image quality optimization
- Local storage before upload

### 16.2 AI Extraction
- Upload photo to receipt scanning API
- AI extracts:
  - Amount in KSh
  - Vendor name
  - Items purchased
  - Date
- Auto-categorize expense based on items
- Create transaction record with extracted data
- Store digital receipt for future reference

## 17. Family/Business Separation Logic

### 17.1 Transaction Tagging
- Tag each transaction as Personal or Business
- Default suggestion based on category
- User can override tag

### 17.2 Separate Dashboards
- Personal finance dashboard: personal income, expenses, savings
- Business finance dashboard: business revenue, costs, profit
- Combined view option

### 17.3 Usage Analysis
- Calculate percentage of business income used for personal expenses
- Compare with industry average (e.g., 20%)
- Alert when personal usage exceeds recommended levels
- Provide recommendations for better separation

## 18. Monetization Model

### 18.1 Freemium Tiers
- Free Tier: 50 transactions/month, basic features
- Pro Tier: KSh 500/month, unlimited transactions, AI predictions, M-Pesa sync
- Business Tier: KSh 2,000/month, multi-location, team access, advanced analytics
- Upgrade prompts when limits reached
- Clear feature comparison display

### 18.2 Transaction Fees (B2B Revenue)
- Partner with MFIs and banks
- 2-3% origination fee on approved loans
- Revenue share: 70% FinSight, 30% lender
- Display pre-approved loan offers in KSh
- One-click apply functionality

### 18.3 Data Insights (B2B)
- Sell anonymized business intelligence reports
- Retail trends reports: $500 per report
- Credit behavior data for bank partners
- SME economic health data for government/NGOs
- Admin dashboard showing data contribution

### 18.4 Referral Program
- Generate unique referral codes
- Track referrals and conversions
- Reward: 1 month Pro free per successful referral
- Display referral progress
- Leaderboard for top referrers
- Prize system for top performers

### 18.5 Value-Added Services
- Tax filing assistance: KSh 1,000/year
- Business registration help: KSh 2,500 one-time
- Insurance partnerships: crop, health, business
- Accounting software integration: QuickBooks, Sage

## 19. Demo Script for Pitch

Brian runs a vegetable stall in Nairobi. Every Saturday, he earns KSh 25,000 at the market. But every Tuesday, he's broke.

FinSight AI recognizes his Wednesday/Saturday market pattern. It predicts his cash flow 7 days ahead, warning him of Tuesday's shortfall before it happens.

The AI suggests: Delay supplier payment by 2 days or Access pre-approved KSh 15,000 credit.

Brian's credit score is 72 - calculated from his M-Pesa history, not collateral he doesn't have. He qualifies for instant credit.

Today, Brian doesn't just survive. He plans. He grows. He wins.

FinSight AI: The financial brain for Africa's 44 million SMEs.