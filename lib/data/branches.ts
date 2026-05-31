import { Branch } from '../types';

export const BRANCHES: Branch[] = [
  {
    code: 'HO',
    name: 'Head Office',
    shortName: 'HO',
    location: 'Hanoi',
    type: 'head-office',
    isActive: true,
  },
  {
    code: 'CS1',
    name: 'Clinic Site 1',
    shortName: 'CS1',
    location: 'Ho Chi Minh City',
    type: 'clinic',
    isActive: true,
  },
  {
    code: 'CS2',
    name: 'Clinic Site 2',
    shortName: 'CS2',
    location: 'Da Nang',
    type: 'clinic',
    isActive: true,
  },
];

export const getBranchByCode = (code: string): Branch | undefined =>
  BRANCHES.find((b) => b.code === code);
