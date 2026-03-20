import React from 'react';
import AppButtonUI from './AppButton.ui';

type Props = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
};

export default function AppButton(props: Props) {
  return <AppButtonUI {...props} />;
}

