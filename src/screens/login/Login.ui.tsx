import React from 'react';
import { Text, View } from 'react-native';
import AppInput from '../../components/common/AppInput';
import AppButton from '../../components/common/AppButton';
import ScreenShell from '../../components/common/ScreenShell';
import { styles } from './Login.styles';

type Props = {
  email: string;
  password: string;
  error: string;
  loading: boolean;
  setEmail: (value: string) => void;
  setPassword: (value: string) => void;
  onLogin: () => void;
};

export default function LoginUI({
  email,
  password,
  error,
  loading,
  setEmail,
  setPassword,
  onLogin,
}: Props) {
  return (
    <ScreenShell centered>
      <View style={styles.container}>
        <Text style={styles.title}>Driver Login</Text>
        <Text style={styles.subtitle}>
          Sign in with email/password, then verify your mobile number via OTP.
        </Text>

        <View style={styles.formCard}>
          <AppInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <AppInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          {!!error && <Text style={styles.error}>{error}</Text>}
          <AppButton title="Login" onPress={onLogin} loading={loading} />
        </View>
      </View>
    </ScreenShell>
  );
}

