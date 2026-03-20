import React from 'react';
import ScreenShellUI from './ScreenShell.ui';

type Props = {
  children: React.ReactNode;
  centered?: boolean;
};

export default function ScreenShell(props: Props) {
  return <ScreenShellUI {...props} />;
}

