import React, { useMemo } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';

import OrderDetailsView from './OrderDetailsView';

export default function OrderDetailsController() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const rawOrderId = params?.orderId;

  const orderId =
    typeof rawOrderId === 'string'
      ? rawOrderId
      : Array.isArray(rawOrderId)
        ? rawOrderId[0]
        : 'ORD-000000';

  // Temporary UI state (wire real order lookup later)
  const statusLabel = 'Partially Ready';

  const vm = useMemo(
    () => ({
      orderId,
      statusLabel,
      onBack: () => router.back(),
    }),
    [orderId, statusLabel, router]
  );

  return <OrderDetailsView {...vm} />;
}
