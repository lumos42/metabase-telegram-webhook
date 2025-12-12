export interface MetabaseRawData {
  cols: string[];
  rows: any[][];
}

export interface MetabaseData {
  type: string; // e.g., "question"
  question_id: number;
  question_name: string;
  question_url: string;
  visualization?: string; // data:image/png;base64,...
  raw_data?: MetabaseRawData;
}

export interface MetabaseWebhookPayload {
  type: string; // e.g., "alert"
  alert_id: number | null;
  alert_creator_id: number;
  alert_creator_name: string;
  data: MetabaseData;
  sent_at: string;
}

