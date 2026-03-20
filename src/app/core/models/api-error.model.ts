export interface ApiError {
  error: string;
  message: string;
  status: number;
  timestamp: string;
  fieldErrors?: { field: string; message: string }[] | null;
}