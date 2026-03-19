import { Review } from './review';

export type ToyType = 'slagalica' | 'slikovnica' | 'figura' | 'karakter' | 'vozilo' | 'edukativna';
export type TargetGroup = 'devojčica' | 'dečak' | 'svi';
export type ToyStatus = 'dostupno' | 'rezervisano' | 'pristiglo' | 'otkazano';

export interface Toy {
  id: number;
  name: string;
  description: string;
  type: ToyType;
  ageRange: string;
  targetGroup: TargetGroup;
  productionDate: string;
  price: number;
  imageUrl: string;
  status: ToyStatus;
  rating: number;
  reviews: Review[];
}
