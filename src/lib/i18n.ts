export type Language = 'en' | 'sw' | 'fr';

export interface Translations {
  // Common
  app_name: string;
  loading: string;
  error: string;
  success: string;
  cancel: string;
  save: string;
  delete: string;
  edit: string;
  close: string;
  
  // Navigation
  nav_dashboard: string;
  nav_transactions: string;
  nav_predictions: string;
  nav_settings: string;
  
  // Auth
  login: string;
  logout: string;
  email: string;
  password: string;
  phone_number: string;
  enter_email: string;
  enter_password: string;
  sign_in: string;
  sign_up: string;
  create_account: string;
  
  // Dashboard
  dashboard_title: string;
  current_balance: string;
  stability_score: string;
  cash_flow_chart: string;
  recent_transactions: string;
  
  // Transactions
  transactions_title: string;
  add_transaction: string;
  amount: string;
  type: string;
  income: string;
  expense: string;
  category: string;
  description: string;
  cash_transaction: string;
  filter_all: string;
  filter_income: string;
  filter_expense: string;
  voice_input: string;
  
  // Predictions
  predictions_title: string;
  generate_forecast: string;
  forecast_7days: string;
  predicted_income: string;
  predicted_expense: string;
  confidence: string;
  risk_alert: string;
  
  // Credit Score
  credit_score: string;
  score_factors: string;
  improvement_advice: string;
  
  // Settings
  settings_title: string;
  language: string;
  profile: string;
  name: string;
  
  // Messages
  transaction_added: string;
  transaction_deleted: string;
  forecast_generated: string;
  profile_updated: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    // Common
    app_name: 'FinSight AI',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    cancel: 'Cancel',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    close: 'Close',
    
    // Navigation
    nav_dashboard: 'Dashboard',
    nav_transactions: 'Transactions',
    nav_predictions: 'Predictions',
    nav_settings: 'Settings',
    
    // Auth
    login: 'Login',
    logout: 'Logout',
    email: 'Email',
    password: 'Password',
    phone_number: 'Phone Number',
    enter_email: 'Enter your email',
    enter_password: 'Enter your password',
    sign_in: 'Sign In',
    sign_up: 'Sign Up',
    create_account: 'Create Account',
    
    // Dashboard
    dashboard_title: 'Dashboard',
    current_balance: 'Current Balance',
    stability_score: 'Business Stability Score',
    cash_flow_chart: '7-Day Cash Flow',
    recent_transactions: 'Recent Transactions',
    
    // Transactions
    transactions_title: 'Transactions',
    add_transaction: 'Add Transaction',
    amount: 'Amount',
    type: 'Type',
    income: 'Income',
    expense: 'Expense',
    category: 'Category',
    description: 'Description',
    cash_transaction: 'Cash Transaction',
    filter_all: 'All',
    filter_income: 'Income',
    filter_expense: 'Expense',
    voice_input: 'Voice Input',
    
    // Predictions
    predictions_title: 'AI Predictions',
    generate_forecast: 'Generate Forecast',
    forecast_7days: '7-Day Forecast',
    predicted_income: 'Predicted Income',
    predicted_expense: 'Predicted Expense',
    confidence: 'Confidence',
    risk_alert: 'Risk Alert',
    
    // Credit Score
    credit_score: 'Credit Score',
    score_factors: 'Score Factors',
    improvement_advice: 'Improvement Advice',
    
    // Settings
    settings_title: 'Settings',
    language: 'Language',
    profile: 'Profile',
    name: 'Name',
    
    // Messages
    transaction_added: 'Transaction added successfully',
    transaction_deleted: 'Transaction deleted successfully',
    forecast_generated: 'Forecast generated successfully',
    profile_updated: 'Profile updated successfully',
  },
  sw: {
    // Common
    app_name: 'FinSight AI',
    loading: 'Inapakia...',
    error: 'Kosa',
    success: 'Mafanikio',
    cancel: 'Ghairi',
    save: 'Hifadhi',
    delete: 'Futa',
    edit: 'Hariri',
    close: 'Funga',
    
    // Navigation
    nav_dashboard: 'Dashibodi',
    nav_transactions: 'Miamala',
    nav_predictions: 'Utabiri',
    nav_settings: 'Mipangilio',
    
    // Auth
    login: 'Ingia',
    logout: 'Toka',
    email: 'Barua pepe',
    password: 'Nywila',
    phone_number: 'Nambari ya Simu',
    enter_email: 'Weka barua pepe yako',
    enter_password: 'Weka nywila yako',
    sign_in: 'Ingia',
    sign_up: 'Jisajili',
    create_account: 'Fungua Akaunti',
    
    // Dashboard
    dashboard_title: 'Dashibodi',
    current_balance: 'Salio la Sasa',
    stability_score: 'Alama ya Utulivu wa Biashara',
    cash_flow_chart: 'Mtiririko wa Pesa wa Siku 7',
    recent_transactions: 'Miamala ya Hivi Karibuni',
    
    // Transactions
    transactions_title: 'Miamala',
    add_transaction: 'Ongeza Muamala',
    amount: 'Kiasi',
    type: 'Aina',
    income: 'Mapato',
    expense: 'Matumizi',
    category: 'Jamii',
    description: 'Maelezo',
    cash_transaction: 'Muamala wa Pesa Taslimu',
    filter_all: 'Yote',
    filter_income: 'Mapato',
    filter_expense: 'Matumizi',
    voice_input: 'Ingizo la Sauti',
    
    // Predictions
    predictions_title: 'Utabiri wa AI',
    generate_forecast: 'Tengeneza Utabiri',
    forecast_7days: 'Utabiri wa Siku 7',
    predicted_income: 'Mapato Yanayotarajiwa',
    predicted_expense: 'Matumizi Yanayotarajiwa',
    confidence: 'Uaminifu',
    risk_alert: 'Tahadhari ya Hatari',
    
    // Credit Score
    credit_score: 'Alama ya Mkopo',
    score_factors: 'Sababu za Alama',
    improvement_advice: 'Ushauri wa Kuboresha',
    
    // Settings
    settings_title: 'Mipangilio',
    language: 'Lugha',
    profile: 'Wasifu',
    name: 'Jina',
    
    // Messages
    transaction_added: 'Muamala umeongezwa kwa mafanikio',
    transaction_deleted: 'Muamala umefutwa kwa mafanikio',
    forecast_generated: 'Utabiri umetengenezwa kwa mafanikio',
    profile_updated: 'Wasifu umesasishwa kwa mafanikio',
  },
  fr: {
    // Common
    app_name: 'FinSight AI',
    loading: 'Chargement...',
    error: 'Erreur',
    success: 'Succès',
    cancel: 'Annuler',
    save: 'Enregistrer',
    delete: 'Supprimer',
    edit: 'Modifier',
    close: 'Fermer',
    
    // Navigation
    nav_dashboard: 'Tableau de bord',
    nav_transactions: 'Transactions',
    nav_predictions: 'Prédictions',
    nav_settings: 'Paramètres',
    
    // Auth
    login: 'Connexion',
    logout: 'Déconnexion',
    email: 'Email',
    password: 'Mot de passe',
    phone_number: 'Numéro de téléphone',
    enter_email: 'Entrez votre email',
    enter_password: 'Entrez votre mot de passe',
    sign_in: 'Se connecter',
    sign_up: "S'inscrire",
    create_account: 'Créer un compte',
    
    // Dashboard
    dashboard_title: 'Tableau de bord',
    current_balance: 'Solde actuel',
    stability_score: 'Score de stabilité commerciale',
    cash_flow_chart: 'Flux de trésorerie sur 7 jours',
    recent_transactions: 'Transactions récentes',
    
    // Transactions
    transactions_title: 'Transactions',
    add_transaction: 'Ajouter une transaction',
    amount: 'Montant',
    type: 'Type',
    income: 'Revenu',
    expense: 'Dépense',
    category: 'Catégorie',
    description: 'Description',
    cash_transaction: 'Transaction en espèces',
    filter_all: 'Tout',
    filter_income: 'Revenu',
    filter_expense: 'Dépense',
    voice_input: 'Entrée vocale',
    
    // Predictions
    predictions_title: 'Prédictions IA',
    generate_forecast: 'Générer des prévisions',
    forecast_7days: 'Prévisions sur 7 jours',
    predicted_income: 'Revenu prévu',
    predicted_expense: 'Dépense prévue',
    confidence: 'Confiance',
    risk_alert: 'Alerte de risque',
    
    // Credit Score
    credit_score: 'Score de crédit',
    score_factors: 'Facteurs de score',
    improvement_advice: "Conseils d'amélioration",
    
    // Settings
    settings_title: 'Paramètres',
    language: 'Langue',
    profile: 'Profil',
    name: 'Nom',
    
    // Messages
    transaction_added: 'Transaction ajoutée avec succès',
    transaction_deleted: 'Transaction supprimée avec succès',
    forecast_generated: 'Prévisions générées avec succès',
    profile_updated: 'Profil mis à jour avec succès',
  },
};

export function useTranslation(language: Language = 'en') {
  return translations[language];
}
