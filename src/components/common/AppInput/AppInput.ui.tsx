import React from 'react';
import { Text, TextInput, TextInputProps, View } from 'react-native';
import { styles } from './AppInput.styles';

type Props = TextInputProps & {
  label: string;
  errorText?: string;
};

export default function AppInputUI({ label, errorText, ...props }: Props) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <TextInput {...props} style={styles.input} placeholderTextColor="#9CA3AF" />
      {!!errorText && <Text style={styles.error}>{errorText}</Text>}
    </View>
  );
}

