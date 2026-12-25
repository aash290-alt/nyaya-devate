import { useEffect, useState } from 'react';
import {
  hasVerifiedServerEntitlement,
  loadLocalSubscription,
  SUBSCRIPTION_CHANGE_EVENT
} from '../utils/subscriptionManager';

function readProEntitlement(): boolean {
  return hasVerifiedServerEntitlement(loadLocalSubscription());
}

export function useProPassEntitlement(): boolean {
  const [hasProPass, setHasProPass] = useState(readProEntitlement);

  useEffect(() => {
    const refresh = () => setHasProPass(readProEntitlement());
    window.addEventListener(SUBSCRIPTION_CHANGE_EVENT, refresh);
    window.addEventListener('storage', refresh);
    window.addEventListener('focus', refresh);
    return () => {
      window.removeEventListener(SUBSCRIPTION_CHANGE_EVENT, refresh);
      window.removeEventListener('storage', refresh);
      window.removeEventListener('focus', refresh);
    };
  }, []);

  return hasProPass;
}
