export interface Payment {
  id: number;
  orderId: number;
  pay_method: string;
  pay_status: string;
  amount: number;
  paid_at: string | null;
}
