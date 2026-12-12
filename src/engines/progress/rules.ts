/** The numbers behind progress. Phase 8 adds the rules for each level. */
export const rules = {
  /** The assessment score, in percent, that passes. */
  passScore: 80,
  /** Tries that must fail before a challenge's solution can be shown. All hints must be open too. */
  triesBeforeSolution: 3,
} as const
