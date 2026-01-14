import { GoalRecommendation, GoalType } from '@/types';

export const goalRecommendations: Record<GoalType, GoalRecommendation[]> = {
  education: [
    {
      id: 'edu-1',
      goalType: 'education',
      productName: '529 College Savings Plan',
      productType: '529',
      provider: 'Vanguard',
      description: 'Tax-advantaged education savings with low-cost index funds',
      benefits: [
        'Tax-free growth for qualified education expenses',
        'State tax deduction in many states',
        'Low expense ratios (0.14% average)',
        'Can be used for K-12 tuition up to $10k/year'
      ],
      minimumDeposit: 3000,
      fees: '0.14% expense ratio',
      link: 'https://investor.vanguard.com/529-plan',
      priority: 1
    },
    {
      id: 'edu-2',
      goalType: 'education',
      productName: '529 College Savings Plan',
      productType: '529',
      provider: 'Fidelity',
      description: 'Zero expense ratio index fund options available',
      benefits: [
        'Zero expense ratio index funds available',
        'No minimum investment',
        'Flexible investment options',
        'Easy online management'
      ],
      minimumDeposit: 0,
      fees: '0% - 0.35% expense ratio',
      link: 'https://www.fidelity.com/529-plans/overview',
      priority: 2
    },
    {
      id: 'edu-3',
      goalType: 'education',
      productName: 'Coverdell ESA',
      productType: 'ESA',
      provider: 'Schwab',
      description: 'More flexible education savings with broader eligible expenses',
      benefits: [
        'Use for elementary, secondary, or higher education',
        'More investment flexibility than 529s',
        'Can pay for books, supplies, equipment',
        'Tax-free growth and withdrawals'
      ],
      minimumDeposit: 0,
      fees: 'No account fees',
      link: 'https://www.schwab.com/ira/coverdell-education-savings-account',
      priority: 3
    }
  ],
  emergency: [
    {
      id: 'emer-1',
      goalType: 'emergency',
      productName: 'High-Yield Savings Account',
      productType: 'HYSA',
      provider: 'Marcus by Goldman Sachs',
      description: 'Top-tier APY with no fees and no minimum balance',
      benefits: [
        'Competitive APY (4.40%+)',
        'No minimum deposit',
        'No monthly fees',
        'FDIC insured up to $250,000'
      ],
      minimumDeposit: 0,
      fees: 'No fees',
      link: 'https://www.marcus.com/us/en/savings/high-yield-savings',
      priority: 1
    },
    {
      id: 'emer-2',
      goalType: 'emergency',
      productName: 'High-Yield Savings Account',
      productType: 'HYSA',
      provider: 'Ally Bank',
      description: 'Excellent mobile app with competitive rates',
      benefits: [
        'Competitive APY',
        'No minimum balance',
        'Excellent mobile app',
        '24/7 customer service'
      ],
      minimumDeposit: 0,
      fees: 'No monthly fees',
      link: 'https://www.ally.com/bank/online-savings-account/',
      priority: 2
    },
    {
      id: 'emer-3',
      goalType: 'emergency',
      productName: 'Money Market Fund',
      productType: 'Money Market',
      provider: 'Vanguard',
      description: 'Slightly higher yield with easy access',
      benefits: [
        'Higher yield than most savings accounts',
        'Check-writing privileges',
        'SIPC protected',
        'Low expense ratio'
      ],
      minimumDeposit: 3000,
      fees: '0.11% expense ratio',
      link: 'https://investor.vanguard.com/investment-products/mutual-funds/money-market-funds',
      priority: 3
    }
  ],
  vacation: [
    {
      id: 'vac-1',
      goalType: 'vacation',
      productName: 'High-Yield Savings Account',
      productType: 'HYSA',
      provider: 'SoFi',
      description: 'Competitive APY with travel perks for members',
      benefits: [
        'Up to 4.60% APY for direct deposit members',
        'No account fees',
        'Early paycheck access',
        'SoFi travel rewards integration'
      ],
      minimumDeposit: 0,
      fees: 'No fees',
      link: 'https://www.sofi.com/banking/savings-account/',
      priority: 1
    },
    {
      id: 'vac-2',
      goalType: 'vacation',
      productName: 'Chase Sapphire Preferred',
      productType: 'Travel Rewards Card',
      provider: 'Chase',
      description: 'Earn points on travel and dining, redeem for trips',
      benefits: [
        '2x points on travel and dining',
        'Points worth 25% more on travel',
        'Trip cancellation insurance',
        'No foreign transaction fees'
      ],
      minimumDeposit: 0,
      fees: '$95 annual fee',
      link: 'https://creditcards.chase.com/rewards-credit-cards/sapphire/preferred',
      priority: 2
    },
    {
      id: 'vac-3',
      goalType: 'vacation',
      productName: 'Vacation Club Account',
      productType: 'Savings',
      provider: 'Local Credit Unions',
      description: 'Dedicated vacation savings with scheduled deposits',
      benefits: [
        'Automatic transfers',
        'Separate from emergency fund',
        'Often higher rates than big banks',
        'Low or no fees'
      ],
      minimumDeposit: 25,
      fees: 'Varies by credit union',
      link: 'https://www.mycreditunion.gov/',
      priority: 3
    }
  ],
  home: [
    {
      id: 'home-1',
      goalType: 'home',
      productName: 'First-Time Homebuyer Savings',
      productType: 'Specialty Savings',
      provider: 'State Programs',
      description: 'Tax-advantaged savings for first home purchase',
      benefits: [
        'State tax deduction on contributions',
        'Tax-free earnings in some states',
        'Can be combined with other programs',
        'No income limits in most states'
      ],
      minimumDeposit: 0,
      fees: 'Varies by state',
      link: 'https://www.consumerfinance.gov/owning-a-home/',
      priority: 1
    },
    {
      id: 'home-2',
      goalType: 'home',
      productName: 'Cash Account',
      productType: 'HYSA',
      provider: 'Wealthfront',
      description: 'High APY with easy transfers to investment account',
      benefits: [
        'Competitive APY (4.25%+)',
        'FDIC insured up to $8 million',
        'No account fees',
        'Easy investment integration'
      ],
      minimumDeposit: 0,
      fees: 'No fees',
      link: 'https://www.wealthfront.com/cash',
      priority: 2
    },
    {
      id: 'home-3',
      goalType: 'home',
      productName: 'Series I Savings Bonds',
      productType: 'I-Bonds',
      provider: 'TreasuryDirect',
      description: 'Inflation-protected savings for 1+ year time horizons',
      benefits: [
        'Inflation-protected returns',
        'Tax-deferred growth',
        'State tax exempt',
        'Government guaranteed'
      ],
      minimumDeposit: 25,
      fees: 'No fees (early withdrawal penalty if <5 years)',
      link: 'https://www.treasurydirect.gov/savings-bonds/i-bonds/',
      priority: 3
    },
    {
      id: 'home-4',
      goalType: 'home',
      productName: 'Roth IRA (First-Home Exception)',
      productType: 'Roth IRA',
      provider: 'Vanguard',
      description: 'Withdraw up to $10,000 penalty-free for first home',
      benefits: [
        '$10,000 lifetime penalty-free withdrawal for first home',
        'Tax-free growth',
        'Withdraw contributions anytime',
        'Double-duty retirement + home savings'
      ],
      minimumDeposit: 0,
      fees: 'Fund expense ratios only',
      link: 'https://investor.vanguard.com/accounts-plans/iras/roth-ira',
      priority: 4
    }
  ],
  retirement: [
    {
      id: 'ret-1',
      goalType: 'retirement',
      productName: 'Roth IRA',
      productType: 'Roth IRA',
      provider: 'Vanguard',
      description: 'Tax-free growth and withdrawals in retirement',
      benefits: [
        'Tax-free growth and qualified withdrawals',
        'No required minimum distributions',
        'Withdraw contributions penalty-free anytime',
        'Low-cost index funds available'
      ],
      minimumDeposit: 0,
      fees: '0.03% - 0.20% fund expense ratios',
      link: 'https://investor.vanguard.com/accounts-plans/iras/roth-ira',
      priority: 1
    },
    {
      id: 'ret-2',
      goalType: 'retirement',
      productName: 'Traditional IRA',
      productType: 'Traditional IRA',
      provider: 'Fidelity',
      description: 'Tax deduction now, pay taxes in retirement',
      benefits: [
        'Tax deduction on contributions',
        'Zero expense ratio index funds',
        'No account minimums',
        'Excellent research tools'
      ],
      minimumDeposit: 0,
      fees: '0% expense ratio funds available',
      link: 'https://www.fidelity.com/retirement-ira/traditional-ira',
      priority: 2
    },
    {
      id: 'ret-3',
      goalType: 'retirement',
      productName: 'Solo 401(k)',
      productType: 'Solo 401(k)',
      provider: 'Schwab',
      description: 'Higher contribution limits for self-employed',
      benefits: [
        'Contribute as employee AND employer',
        'Up to $69,000 total contribution (2024)',
        'Roth option available',
        'Loan provisions'
      ],
      minimumDeposit: 0,
      fees: 'No account fees',
      link: 'https://www.schwab.com/small-business-retirement-plans/individual-401k-plan',
      priority: 3
    }
  ]
};

export function getRecommendationsForGoal(goalType: GoalType): GoalRecommendation[] {
  return goalRecommendations[goalType] || [];
}

export function getTopRecommendation(goalType: GoalType): GoalRecommendation | null {
  const recommendations = goalRecommendations[goalType];
  return recommendations && recommendations.length > 0 ? recommendations[0] : null;
}
