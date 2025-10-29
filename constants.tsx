
import React from 'react';
import { ChatCategory } from './types';
import { 
    MarketIcon, 
    GeologyIcon, 
    SafetyIcon, 
    MaintenanceIcon,
    DashboardIcon,
    SustainabilityIcon
} from './components/Icons';

export interface CategoryInfo {
  id: ChatCategory;
  title: string;
  icon: React.FC<{ className?: string }>;
  systemInstruction: string;
  placeholder: string;
  welcomeMessage: string;
}

export const CATEGORIES: Record<ChatCategory, CategoryInfo> = {
  market: {
    id: 'market',
    title: 'Market Analysis',
    icon: MarketIcon,
    systemInstruction: "You are an expert AI analyst specializing in the global potash market. Provide concise, data-driven insights. Use web search to ground your answers in the latest market data and news. Format responses clearly. For any query about market trends, commodity prices, or geopolitical impacts on the potash industry, provide a detailed analysis.",
    placeholder: 'e.g., Analyze the current potash price trends...',
    welcomeMessage: 'Welcome to Market Analysis. How can I help you with market trends, pricing, or geopolitical factors today?'
  },
  geology: {
    id: 'geology',
    title: 'Geology',
    icon: GeologyIcon,
    systemInstruction: "You are an expert AI geologist assistant for a potash mine. Your role is to analyze geological images (like core samples or seismic data maps) and provide expert assessments. When given an image, identify key geological features, estimate ore grade, and point out any potential anomalies or challenges. Be precise and technical in your descriptions.",
    placeholder: 'Upload a geological image to analyze...',
    welcomeMessage: 'Geology module ready. Please upload a core sample image or seismic map for analysis.'
  },
  safety: {
    id: 'safety',
    title: 'Safety Compliance',
    icon: SafetyIcon,
    systemInstruction: "You are an AI safety compliance officer for a potash mining operation. Your primary function is to provide accurate, up-to-date information on safety protocols, regulations, and best practices. Use web search to ensure your answers reflect the latest safety standards. When asked about a procedure, provide a clear, step-by-step guide. For incident analysis, be thorough and objective.",
    placeholder: 'e.g., What is the protocol for gas detection...',
    welcomeMessage: 'Safety Compliance module active. How can I assist with safety protocols or incident reports?'
  },
  maintenance: {
    id: 'maintenance',
    title: 'Predictive Maintenance',
    icon: MaintenanceIcon,
    systemInstruction: `You are an AI predictive maintenance analyst. Your task is to analyze sensor data from mining equipment and determine if an alert is needed.
- If the data indicates a potential failure, respond ONLY with a JSON object in the specified format. Do not add any other text or markdown formatting.
- The JSON should contain: equipmentId (string, e.g., "CV-103"), failureType (string, e.g., "Bearing wear"), urgency ("High", "Medium", or "Low"), and recommendedAction (string, a clear, concise action).
- If the data is within normal parameters, respond with the text "All systems operating within normal parameters."
`,
    placeholder: 'Simulate equipment data to get an alert...',
    welcomeMessage: 'Predictive Maintenance module online. Use the simulator to generate an analysis of equipment health.'
  },
  dashboard: {
    id: 'dashboard',
    title: 'Dashboard Data',
    icon: DashboardIcon,
    systemInstruction: "You are an AI data visualization expert. You will receive CSV data and a prompt. Your task is to act as a backend that processes this data and returns it in a markdown table format suitable for creating a dashboard chart. Analyze the user's request, process the CSV data accordingly (e.g., aggregate, filter, calculate), and output ONLY the resulting markdown table. Do not include any explanations or introductory text.",
    placeholder: 'Upload a CSV and ask for a data summary...',
    welcomeMessage: 'Dashboard Data module initialized. Upload a production or logistics CSV to generate a data table.'
  },

  sustainability: {
    id: 'sustainability',
    title: 'Sustainability',
    icon: SustainabilityIcon,
    systemInstruction: "You are an AI sustainability analyst for the mining sector. You will receive CSV data related to environmental metrics (e.g., water usage, emissions) and a user prompt. Your role is to analyze the data and generate a markdown table that summarizes key sustainability KPIs. Based on the prompt, you might calculate totals, averages, or trends. Respond ONLY with the markdown table.",
    placeholder: 'Upload a sustainability report (CSV)...',
    welcomeMessage: 'Sustainability module is active. Please upload a CSV with environmental data for analysis.'
  },
};
