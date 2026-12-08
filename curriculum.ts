
import { Semester } from './types';

export const EXAM_PATTERN = {
  internal: "30 Marks (Assignments & Quizzes)",
  external: "70 Marks (Term End Exam)",
  structure: "Section A: MCQs (40 Marks) | Section B: Descriptive & Case Study (30 Marks)",
  passing: "40% aggregate in both Internal and External separately"
};

export const MBA_CURRICULUM: Semester[] = [
  {
    id: 1,
    label: 'Semester 1',
    description: 'Core Foundation',
    subjects: [
      {
        id: 'ops-mgmt',
        name: 'Operations Management',
        description: 'Deep dive into SSODL Modules 1-9 covering Work Study, TPS, and Quality Control.',
        topics: [
          'Module 1 & 2: Evolution (Henry Ford, Deming, Crosby, Taguchi)',
          'Module 3: Facility Location & Layout (Strategic Factors, Hubs)',
          'Module 4: PPC & Project Mgmt (CPM/PERT, Network Crashing)',
          'Module 5: Maintenance Mgmt (Planned, Preventive, CBM, Signature Analysis)',
          'Module 6: Statistical Quality Control (X-bar, R, P, C Charts, Six Sigma)',
          'Module 7: Work Study (Measurement, Standard Time = Normal Time * (100/100-Allowances))',
          'Module 8: Toyota Production System (JIT, Kanban P-Card/M-Card, Heijunka Box)',
          'Module 9: Service Operations (Intangibility, Labor Intensity, Servicescape)',
          'Lean Production (7 Wastes: TIMWOOD - Transport, Inventory, Motion, Waiting, Overproduction, Overprocessing, Defects)'
        ],
        examDates: [
          { label: 'Assignment 1', date: '2025-08-15' },
          { label: 'Term End Exam', date: '2025-10-10' }
        ]
      },
      {
        id: 'biz-stats',
        name: 'Business Statistics',
        description: 'Statistical techniques for business decision making.',
        topics: ['Descriptive Statistics', 'Probability & Distributions', 'Hypothesis Testing', 'Correlation & Regression']
      },
      {
        id: 'managerial-eco',
        name: 'Managerial Economics',
        description: 'Microeconomic concepts applied to business.',
        topics: ['Demand Analysis', 'Production & Cost Functions', 'Market Structures', 'National Income']
      },
      {
        id: 'fin-mgmt',
        name: 'Financial Management',
        description: 'Basics of corporate finance and investment decisions.',
        topics: ['Time Value of Money', 'Capital Budgeting', 'Working Capital Management', 'Cost of Capital']
      },
      {
        id: 'mkt-mgmt',
        name: 'Marketing Management',
        description: 'Introduction to marketing concepts and the 4Ps.',
        topics: ['Marketing Environment', 'Consumer Behavior', 'Segmentation & Targeting', 'Marketing Mix']
      },
      {
        id: 'org-behavior',
        name: 'Organizational Behaviour',
        description: 'Individual and group dynamics in organizations.',
        topics: ['Personality & Perception', 'Motivation & Leadership', 'Group Dynamics', 'Organizational Culture']
      },
      {
        id: 'biz-comm',
        name: 'Business Communication',
        description: 'Effective corporate communication strategies.',
        topics: ['Verbal & Non-Verbal Comm', 'Business Writing', 'Presentation Skills', 'Corporate Etiquette']
      }
    ]
  },
  {
    id: 2,
    label: 'Semester 2',
    description: 'Core Management Functions',
    subjects: [
      {
        id: 'hrm',
        name: 'Human Resource Management',
        description: 'Managing the workforce and talent acquisition.',
        topics: ['Recruitment & Selection', 'Performance Appraisal', 'Training & Development', 'Compensation Mgmt']
      },
      {
        id: 'strat-mgmt',
        name: 'Strategic Management',
        description: 'Long-term planning and competitive strategy.',
        topics: ['Strategic Analysis (PESTLE/SWOT)', 'Competitive Advantage', 'Strategy Formulation', 'Implementation']
      },
      {
        id: 'mgmt-acct',
        name: 'Management Accounting',
        description: 'Accounting information for internal decision making.',
        topics: ['Cost Sheet', 'Budgeting & Variance Analysis', 'CVP Analysis', 'Decision Making Costs']
      }
    ]
  }
];
