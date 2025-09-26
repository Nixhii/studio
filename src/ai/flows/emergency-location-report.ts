'use server';

/**
 * @fileOverview Generates a location report based on the user's movement.
 *
 * - generateLocationReport - A function that generates the location report.
 * - GenerateLocationReportInput - The input type for the generateLocationReport function.
 * - GenerateLocationReportOutput - The return type for the generateLocationReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLocationReportInputSchema = z.object({
  latitude: z.number().describe('The latitude of the user.'),
  longitude: z.number().describe('The longitude of the user.'),
  timestamp: z.number().describe('The timestamp of the location update.'),
  previousLatitude: z.number().optional().describe('The previous latitude of the user.'),
  previousLongitude: z.number().optional().describe('The previous longitude of the user.'),
  previousTimestamp: z.number().optional().describe('The previous timestamp of the location update.'),
});
export type GenerateLocationReportInput = z.infer<typeof GenerateLocationReportInputSchema>;

const GenerateLocationReportOutputSchema = z.object({
  report: z.string().describe('A report of the user\'s location and movement.'),
});
export type GenerateLocationReportOutput = z.infer<typeof GenerateLocationReportOutputSchema>;

export async function generateLocationReport(input: GenerateLocationReportInput): Promise<GenerateLocationReportOutput> {
  return generateLocationReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLocationReportPrompt',
  input: {schema: GenerateLocationReportInputSchema},
  output: {schema: GenerateLocationReportOutputSchema},
  prompt: `You are an assistant that generates a location report based on the user\'s current and previous location.

Current Latitude: {{latitude}}
Current Longitude: {{longitude}}
Current Timestamp: {{timestamp}}
Previous Latitude: {{previousLatitude}}
Previous Longitude: {{previousLongitude}}
Previous Timestamp: {{previousTimestamp}}

Generate a report describing the user\'s location and movement. Include information such as whether the user is moving, has stayed in the same location, or their velocity of movement. If previous location data is not available, generate a report based on the current location only.`,
});

const generateLocationReportFlow = ai.defineFlow(
  {
    name: 'generateLocationReportFlow',
    inputSchema: GenerateLocationReportInputSchema,
    outputSchema: GenerateLocationReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
