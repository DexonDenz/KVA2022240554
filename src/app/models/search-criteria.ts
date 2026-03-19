import { TargetGroup, ToyType } from './toy';

export interface SearchCriteria {
  name: string;
  description: string;
  type: ToyType | '';
  ageRange: string;
  targetGroup: TargetGroup | '';
  productionDate: string;
  minPrice: number | null;
  maxPrice: number | null;
  reviewText: string;
}
