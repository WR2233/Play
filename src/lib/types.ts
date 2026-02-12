export type Role = "interviewer" | "user";

export type InterviewPhase =
  | "idle"
  | "greeting"
  | "questioning"
  | "closing"
  | "finished";

export interface Message {
  role: Role;
  content: string;
  timestamp: number;
}

export interface EvaluationResult {
  overallScore: number; // 1-10
  categories: EvaluationCategory[];
  strengths: string[];
  improvements: string[];
  summary: string;
}

export interface EvaluationCategory {
  name: string;
  score: number; // 1-10
  comment: string;
}

export interface ChatRequest {
  action: "chat" | "evaluate";
  messages: Message[];
  questionCount?: number;
}

export interface ChatResponse {
  reply: string;
  shouldEnd: boolean;
}

export interface EvaluateResponse {
  evaluation: EvaluationResult;
}
