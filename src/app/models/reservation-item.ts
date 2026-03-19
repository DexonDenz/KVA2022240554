import { Toy } from './toy';

export interface ReservationItem {
  id: number;
  toy: Toy;
  quantity: number;
  reservedAt: string;
  userRating?: number;
}
