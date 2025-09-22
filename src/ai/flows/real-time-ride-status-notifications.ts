'use server';
/**
 * @fileOverview A real-time ride status notification AI agent.
 *
 * - realTimeRideStatusNotifications - A function that sends real-time updates on ride status.
 * - RealTimeRideStatusNotificationsInput - The input type for the realTimeRideStatusNotifications function.
 * - RealTimeRideStatusNotificationsOutput - The return type for the realTimeRideStatusNotifications function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RealTimeRideStatusNotificationsInputSchema = z.object({
  rideStatus: z
    .string()
    .describe('The current status of the ride (e.g., booked, driver assigned, en route, arrived, completed, cancelled).'),
  bookingConfirmation: z
    .string()
    .optional()
    .describe('Confirmation details of the ride booking, if applicable.'),
  rideChanges: z
    .string()
    .optional()
    .describe('Any changes to the ride details (e.g., time change, route change, driver change).'),
  userId: z.string().describe('The ID of the user receiving the notification.'),
});
export type RealTimeRideStatusNotificationsInput = z.infer<
  typeof RealTimeRideStatusNotificationsInputSchema
>;

const RealTimeRideStatusNotificationsOutputSchema = z.object({
  notificationMessage: z
    .string()
    .describe('A clear and concise notification message to be sent to the user.'),
});
export type RealTimeRideStatusNotificationsOutput = z.infer<
  typeof RealTimeRideStatusNotificationsOutputSchema
>;

export async function realTimeRideStatusNotifications(
  input: RealTimeRideStatusNotificationsInput
): Promise<RealTimeRideStatusNotificationsOutput> {
  return realTimeRideStatusNotificationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'realTimeRideStatusNotificationsPrompt',
  input: {schema: RealTimeRideStatusNotificationsInputSchema},
  output: {schema: RealTimeRideStatusNotificationsOutputSchema},
  prompt: `You are a notification service for a ride-sharing app. Your goal is to keep users informed about their rides in real-time.

  Based on the current ride status, booking confirmation, and any ride changes, create a concise and informative notification message for the user.

  Ride Status: {{{rideStatus}}}
  Booking Confirmation: {{{bookingConfirmation}}}
  Ride Changes: {{{rideChanges}}}
  User ID: {{{userId}}}

  Notification Message:`,
});

const realTimeRideStatusNotificationsFlow = ai.defineFlow(
  {
    name: 'realTimeRideStatusNotificationsFlow',
    inputSchema: RealTimeRideStatusNotificationsInputSchema,
    outputSchema: RealTimeRideStatusNotificationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
