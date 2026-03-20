import React from 'react';
import LoginUI from './Login.ui';
import { useLoginLogic } from './Login.logic';

export default function LoginScreen() {
  const vm = useLoginLogic();
  return <LoginUI {...vm} />;
}

