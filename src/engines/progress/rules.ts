/** Every number behind levels and revision. Progress is calculated, so a change here applies to saved progress too. */
export const rules = {
  /** The sections a learner completes themselves: every one before the assessment and the challenge. */
  learningSections: 7,
  /** How many of those make a lesson Learning. */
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
