import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Time } from '../backend';

export function useCreateBooking() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      clientName,
      serviceType,
      dateTime,
      duration,
      message,
    }: {
      clientName: string;
      serviceType: string;
      dateTime: Time;
      duration: bigint;
      message: string;
    }) => {
      if (!actor) {
        throw new Error('Actor not initialized');
      }
      return await actor.createBooking(clientName, serviceType, dateTime, duration, message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
    },
  });
}
