import React from 'react';
import { TextInputProps } from 'react-native';
import AppInputUI from './AppInput.ui';

type Props = TextInputProps & {
  label: string;
  errorText?: string;
};

export default function AppInput(props: Props) {
  return <AppInputUI {...props} />;
}

