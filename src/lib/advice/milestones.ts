import { GoalType } from '@/types';
import { getTopRecommendation } from './recommendations';

export interface MilestoneAdvice {
  milestone: number; // percentage
  title: string;
  message: string;
  actionText?: string;
  actionType?: 'open_account' | 'learn_more' | 'celebrate';
}

export function getMilestoneAdvice(goalType: GoalType, progressPercent: number): MilestoneAdvice | null {
  const recommendation = getTopRecommendation(goalType);
  const productName = recommendation?.productName || 'a recommended account';
  const provider = recommendation?.provider || '';

  // Determine which milestone bracket we're in
  if (progressPercent >= 100) {
    return getCompletionAdvice(goalType);
  } else if (progressPercent >= 75) {
    return {
      milestone: 75,
      title: 'Almost There!',
      message: `You're 75% of the way to your ${goalType} goal! Consider moving your savings to ${productName} with ${provider} to maximize your returns.`,
      actionText: 'Open Account',
      actionType: 'open_account'
    };
  } else if (progressPercent >= 50) {
    return {
      milestone: 50,
      title: 'Halfway There!',
      message: `Great progress! You've reached 50% of your ${goalType} goal. Now's a good time to learn about ${productName} to put your savings to work.`,
      actionText: 'Learn More',
      actionType: 'learn_more'
    };
  } else if (progressPercent >= 25) {
    return {
      milestone: 25,
      title: 'Great Start!',
      message: `You're building momentum with 25% saved toward your ${goalType} goal. Consider opening ${productName} with ${provider} to start earning.`,
      actionText: 'See Options',
      actionType: 'learn_more'
    };
  } else if (progressPercent >= 10) {
    return {
      milestone: 10,
      title: 'You\'re On Your Way!',
      message: `Every dollar counts! Keep up the automatic savings and you'll reach your ${goalType} goal before you know it.`,
      actionType: 'celebrate'
    };
  }

  return null;
}

function getCompletionAdvice(goalType: GoalType): MilestoneAdvice {
  const nextSteps: Record<GoalType, MilestoneAdvice> = {
    emergency: {
      milestone: 100,
      title: 'Emergency Fund Complete!',
      message: 'Congratulations! You\'ve built your safety net. Consider keeping it in a high-yield savings account and redirecting future savings to other goals.',
      actionText: 'Adjust Allocation',
      actionType: 'learn_more'
    },
    education: {
      milestone: 100,
      title: 'Education Goal Reached!',
      message: 'Amazing work! Your education savings are fully funded. Make sure your 529 investments match your timeline. Consider contributing more if costs may rise.',
      actionText: 'Review Investments',
      actionType: 'learn_more'
    },
    vacation: {
      milestone: 100,
      title: 'Vacation Funded!',
      message: 'Time to book that trip! Your vacation fund is ready. Remember to check for deals and use any travel rewards you\'ve accumulated.',
      actionText: 'Start Planning',
      actionType: 'celebrate'
    },
    home: {
      milestone: 100,
      title: 'Down Payment Ready!',
      message: 'You did it! Your home fund is complete. Connect with a mortgage lender to get pre-approved and start your home search.',
      actionText: 'Next Steps',
      actionType: 'learn_more'
    },
    retirement: {
      milestone: 100,
      title: 'Retirement Milestone Reached!',
      message: 'Incredible achievement! Consider setting a new, higher target or diversifying into additional retirement accounts.',
      actionText: 'Set New Goal',
      actionType: 'learn_more'
    }
  };

  return nextSteps[goalType];
}

export function getProgressMessage(progressPercent: number): string {
  if (progressPercent >= 100) return 'Goal reached!';
  if (progressPercent >= 75) return 'Almost there!';
  if (progressPercent >= 50) return 'Halfway there!';
  if (progressPercent >= 25) return 'Making progress!';
  if (progressPercent >= 10) return 'Getting started!';
  return 'Just beginning';
}
