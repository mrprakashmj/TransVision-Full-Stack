'use server';

import {
  personalizedGuidance,
  type PersonalizedGuidanceInput,
  type PersonalizedGuidanceOutput,
} from '@/ai/flows/personalized-guidance';

export async function getPersonalizedGuidance(
  input: PersonalizedGuidanceInput
): Promise<PersonalizedGuidanceOutput> {
  return await personalizedGuidance(input);
}
