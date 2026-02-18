import { useRouter, usePathname } from 'expo-router';
import { captureGuestContextAndNavigateToLogin } from '@/src/services/guestContext';
import { useCallback, useMemo, useState } from 'react';

import QuickOrderView from './QuickOrderView';
import { useAuthStore, Logger } from '@glen-raven/shared';

export type QuickOrderRow = {
  id: string;
  itemNo: string;
  qty: string;
};

export type QuickOrderProduct = {
  itemNo: string;
  title: string;
  imageUrl: string;
  availabilityLabel: string;
};

const makeRowId = () => `qo_${Date.now()}_${Math.floor(Math.random() * 10000)}`;

const normalizeDigitsToAscii = (input: string) => {
  if (!input) return '';

  let out = '';
  for (const ch of input) {
    const code = ch.charCodeAt(0);

    if (code >= 48 && code <= 57) {
      out += ch;
      continue;
    }

    if (code >= 0x0966 && code <= 0x096f) {
      out += String(code - 0x0966);
      continue;
    }

    if (code >= 0x0660 && code <= 0x0669) {
      out += String(code - 0x0660);
      continue;
    }

    if (code >= 0x06f0 && code <= 0x06f9) {
      out += String(code - 0x06f0);
      continue;
    }
  }

  return out.replace(/[^\d]/g, '');
};

export default function QuickOrderScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const { isGuest } = useAuthStore();
  const [rows, setRows] = useState<QuickOrderRow[]>([]);

  const catalog: Record<string, QuickOrderProduct> = useMemo(() => {
    const imgs = [
      'https://cdn.pixabay.com/photo/2012/04/26/22/31/fabric-43354_1280.jpg',
      'https://cdn.pixabay.com/photo/2023/01/24/21/59/material-7742102_1280.jpg',
      'http://cdn.pixabay.com/photo/2019/10/28/23/35/turquoise-4585903_1280.jpg',
    ];

    return {
      '123456': {
        itemNo: '123456',
        title: 'Sunbrella Awning / Marine 46” Equate Cashmere 4709-0000',
        imageUrl: imgs[0],
        availabilityLabel: 'Available for Delivery',
      },
      '123457': {
        itemNo: '123457',
        title: 'Sunbrella® Awning / Marine 43" Logan Paul 14437-0120',
        imageUrl: imgs[1],
        availabilityLabel: 'Available for Delivery',
      },
      '123458': {
        itemNo: '123458',
        title: 'Sunbrella® Awning / Marine 46" Hogan Flame 14617-0000',
        imageUrl: imgs[2],
        availabilityLabel: 'Available for Delivery',
      },
    };
  }, []);

  const onBack = useCallback(() => router.back(), [router]);

  const onAddRow = useCallback(() => {
    setRows(prev => [...prev, { id: makeRowId(), itemNo: '', qty: '' }]);
  }, []);

  const onChangeRow = useCallback(
    (id: string, field: 'itemNo' | 'qty', value: string) => {
      const cleaned = normalizeDigitsToAscii(value);

      setRows(prev =>
        prev.map(r => {
          if (r.id !== id) return r;

          if (field === 'itemNo') {
            return { ...r, itemNo: cleaned.slice(0, 6) };
          }

          return { ...r, qty: cleaned.slice(0, 3) };
        })
      );
    },
    []
  );

  const rowMatches = useMemo(() => {
    const out: Record<string, QuickOrderProduct | null> = {};
    for (const r of rows) {
      const key = r.itemNo?.trim();
      out[r.id] = key?.length === 6 && catalog[key] ? catalog[key] : null;
    }
    return out;
  }, [rows, catalog]);

  const validRowsForAction = useMemo(() => {
    return rows.filter(r => {
      const itemNo = r.itemNo.trim();
      const itemOk = itemNo.length === 6 && !!catalog[itemNo];
      const qtyNum = Number(r.qty || '0');
      const qtyOk = Number.isFinite(qtyNum) && qtyNum > 0;
      return itemOk && qtyOk;
    });
  }, [rows, catalog]);

  const onAddToList = useCallback(() => {
    if (!validRowsForAction.length) {
      Logger.debug(
        'QuickOrder',
        'No valid items for list. Need 6-digit Item # + Quantity > 0.',
        { rows }
      );
      return;
    }
    Logger.debug('QuickOrder', 'Add to List (valid)', validRowsForAction);
  }, [validRowsForAction, rows]);

  const onAddToCart = useCallback(() => {
    if (isGuest) {
      captureGuestContextAndNavigateToLogin(
        {
          pathname: pathname ?? '/quickorder',
          formData: { rows: rows.map(r => ({ itemNo: r.itemNo, qty: r.qty })) },
        },
        () => router.push('/login')
      );
      return;
    }
    if (!validRowsForAction.length) {
      Logger.debug(
        'QuickOrder',
        'No valid items for cart. Need 6-digit Item # + Quantity > 0.',
        { rows }
      );
      return;
    }
    Logger.debug('QuickOrder', 'Add to Cart (valid)', validRowsForAction);
  }, [validRowsForAction, rows, pathname, router, isGuest]);

  return (
    <QuickOrderView
      title="Quick Order"
      rows={rows}
      onBack={onBack}
      onAddRow={onAddRow}
      onChangeRow={onChangeRow}
      rowMatches={rowMatches}
      onAddToList={onAddToList}
      onAddToCart={onAddToCart}
    />
  );
}
