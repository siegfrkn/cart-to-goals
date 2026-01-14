import { GoalType } from '@/types';

export interface GoalEducation {
  title: string;
  description: string;
  keyPoints: string[];
  taxImplications: string[];
  commonMistakes: string[];
  nextSteps: string[];
}

export const goalEducation: Record<GoalType, GoalEducation> = {
  emergency: {
    title: 'Building Your Emergency Fund',
    description: 'An emergency fund is your financial safety net for unexpected expenses like job loss, medical bills, or major repairs.',
    keyPoints: [
      'Target 3-6 months of essential expenses',
      'Keep funds liquid and easily accessible',
      'Separate from checking to avoid temptation',
      'Replenish immediately after using'
    ],
    taxImplications: [
      'Interest earned is taxable income',
      'No special tax advantages for emergency funds',
      'Consider tax-advantaged accounts once fully funded'
    ],
    commonMistakes: [
      'Investing emergency funds in stocks (too volatile)',
      'Keeping in checking account (easy to spend)',
      'Setting unrealistic savings goals',
      'Using for non-emergencies'
    ],
    nextSteps: [
      'Calculate your monthly essential expenses',
      'Open a high-yield savings account',
      'Set up automatic transfers',
      'Review and adjust target annually'
    ]
  },
  education: {
    title: 'Saving for Education',
    description: 'Education savings plans help you prepare for the rising costs of education while enjoying tax benefits.',
    keyPoints: [
      '529 plans offer tax-free growth for education',
      'Can be used for K-12, college, and trade schools',
      'Many states offer tax deductions for contributions',
      'Funds can be transferred to other family members'
    ],
    taxImplications: [
      'Contributions may be state tax-deductible',
      'Earnings grow federal tax-free',
      'Qualified withdrawals are tax-free',
      'Non-qualified withdrawals face taxes and 10% penalty'
    ],
    commonMistakes: [
      'Not considering state tax benefits',
      'Choosing expensive plan options',
      'Forgetting about K-12 eligibility',
      'Not updating beneficiary when needed'
    ],
    nextSteps: [
      'Research your state\'s 529 plan tax benefits',
      'Compare plan fees and investment options',
      'Set up automatic monthly contributions',
      'Review asset allocation as child ages'
    ]
  },
  vacation: {
    title: 'Planning Your Dream Vacation',
    description: 'A dedicated vacation fund helps you enjoy travel without going into debt or stressing your regular budget.',
    keyPoints: [
      'Set a specific trip budget and timeline',
      'Keep vacation savings separate from emergency fund',
      'Consider travel rewards to stretch your dollars',
      'Book during off-peak times for savings'
    ],
    taxImplications: [
      'Interest earned is taxable income',
      'Travel reward points generally not taxable',
      'No special tax advantages for vacation savings'
    ],
    commonMistakes: [
      'Underestimating total trip costs',
      'Not accounting for spending money',
      'Booking last-minute at premium prices',
      'Using emergency fund for vacation'
    ],
    nextSteps: [
      'Research destination costs thoroughly',
      'Open a dedicated savings account',
      'Sign up for travel rewards programs',
      'Set up automatic savings transfers'
    ]
  },
  home: {
    title: 'Saving for Your First Home',
    description: 'Buying a home requires significant upfront savings. Proper planning helps you reach your goal faster and qualify for better loans.',
    keyPoints: [
      'Down payment: 3.5% (FHA) to 20% (conventional)',
      'Closing costs typically 2-5% of purchase price',
      'Moving and immediate repair costs add up',
      'First-time buyer programs can help'
    ],
    taxImplications: [
      'Mortgage interest is tax-deductible',
      'Some states offer first-time buyer tax credits',
      'Roth IRA allows $10k penalty-free withdrawal for first home',
      'Property taxes become deductible as homeowner'
    ],
    commonMistakes: [
      'Only saving for down payment (forgetting closing costs)',
      'Not checking credit score early',
      'Skipping pre-approval process',
      'Not researching first-time buyer programs'
    ],
    nextSteps: [
      'Check and improve your credit score',
      'Research local home prices and set target',
      'Explore first-time homebuyer programs',
      'Get pre-approved to know your budget'
    ]
  },
  retirement: {
    title: 'Planning for Retirement',
    description: 'Retirement savings benefit enormously from compound growth. Starting early and contributing consistently is the key to a comfortable retirement.',
    keyPoints: [
      'Employer match is free money - always contribute enough to get it',
      'Roth vs Traditional depends on current vs future tax rate',
      'Target saving 15% of income for retirement',
      'Diversify across account types and investments'
    ],
    taxImplications: [
      'Traditional: Tax deduction now, taxed in retirement',
      'Roth: No deduction now, tax-free in retirement',
      '401(k) contributions reduce taxable income',
      'Required minimum distributions start at age 73'
    ],
    commonMistakes: [
      'Not contributing enough to get employer match',
      'Withdrawing early and paying penalties',
      'Being too conservative when young',
      'Not increasing contributions with raises'
    ],
    nextSteps: [
      'Review employer retirement plan options',
      'Contribute at least enough for full match',
      'Open IRA for additional tax-advantaged savings',
      'Automate contribution increases annually'
    ]
  }
};

export function getGoalEducation(goalType: GoalType): GoalEducation {
  return goalEducation[goalType];
}
