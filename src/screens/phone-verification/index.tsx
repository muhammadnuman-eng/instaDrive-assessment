import React from 'react';
import PhoneVerificationUI from './PhoneVerification.ui';
import { usePhoneVerificationLogic } from './PhoneVerification.logic';

export default function PhoneVerificationScreen() {
  const vm = usePhoneVerificationLogic();
  return <PhoneVerificationUI {...vm} />;
}

