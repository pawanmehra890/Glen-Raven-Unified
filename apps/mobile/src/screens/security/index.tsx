import React, { useMemo, useState } from 'react';
import { Logger } from '@glen-raven/shared';
import PasswordChangeView from './PasswordChangeView';
import SecurityView from './SecurityView';

function randomPassword(len = 6) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
  let out = '';
  for (let i = 0; i < len; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export default function SecurityController() {
  const [activeView, setActiveView] = useState<'security' | 'password'>(
    'security'
  );
  const [password, setPassword] = useState<string>(() => randomPassword(6));

  const openPassword = () => {
    setPassword(randomPassword(6));
    setActiveView('password');
  };

  const closePassword = () => {
    setActiveView('security');
  };

  const submitPassword = () => {
    Logger.info('Security', 'Password changed', { length: password?.length });
    setActiveView('security');
  };

  // keeping this (like your original), even if not used today
  useMemo(
    () => [
      {
        id: 'change_password',
        title: 'Change Password',
        subtitle: 'Update your account password',
      },
    ],
    []
  );

  if (activeView === 'password') {
    return (
      <PasswordChangeView
        onBack={closePassword}
        password={password}
        onChangePassword={setPassword}
        onSubmit={submitPassword}
      />
    );
  }

  return <SecurityView onChangePassword={openPassword} />;
}
