// Create types.ts to define all the necessary types for the application.

export type ChatCategory = 'market' | 'geology' | 'safety' | 'maintenance' | 'dashboard' | 'sustainability';

export interface UploadedFile {
  name: string;
  type: string;
  size: number;
  // This will hold base64 for images, or raw text content for CSVs
  content: string; 
}

export interface GroundingSource {
  uri: string;
  title: string;
}

export interface MaintenanceAlert {
  equipmentId: string;
  failureType: string;
  urgency: 'High' | 'Medium' | 'Low';
  recommendedAction: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  file?: UploadedFile;
  sources?: GroundingSource[];
  maintenanceAlert?: MaintenanceAlert;
}