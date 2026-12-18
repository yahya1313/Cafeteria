// Property names match the JSON keys returned by Spring Boot
// (the Java fields use snake_case, e.g. total_price).
export interface Order {
  id: number;
  userId: number;
  total_price: number;
  status: string;
  pickup_type: string;
  pickup_time: string | null;
  create_at: string | null;
}
