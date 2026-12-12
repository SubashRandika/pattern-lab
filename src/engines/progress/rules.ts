/** Every number behind levels and revision. Progress is calculated, so a change here applies to saved progress too. */
export const rules = {
  /** How many sections before the assessment make a lesson Learning. Proficient needs all of them. */
  sectionsForLearning: 3,
  /** The assessment score, in percent, that passes. */
  passScore: 80,
  /** Tries that must fail before a challenge's solution can be shown. All hints must be open too. */
  triesBeforeSolution: 3,
  /** Days from the last study to each revision. The last one repeats. */
  revisionDays: [7, 21, 60],
  /** Days until questions answered wrongly should be tried again. */
  revisionDaysAfterMistakes: 2,
} as const
