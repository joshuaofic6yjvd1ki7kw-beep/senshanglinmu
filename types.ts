import { ReactNode } from 'react';

export interface SectionProps {
  id: string;
  className?: string;
  children: ReactNode;
}

export interface CurriculumStage {
  id: number;
  age: string;
  title: string;
  desc: string;
  output: string;
}

export interface StatItem {
  value: string;
  label: string;
  desc: string;
}