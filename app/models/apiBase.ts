export interface IAPIBase {
  success: boolean;
  status_code: number;
  message: string;
  data: any;
  error: any[];
}
