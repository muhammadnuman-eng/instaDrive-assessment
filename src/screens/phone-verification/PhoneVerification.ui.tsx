import React from 'react';
import { Text, View } from 'react-native';
import AppButton from '../../components/common/AppButton';
import AppInput from '../../components/common/AppInput';
import ScreenShell from '../../components/common/ScreenShell';
import { styles } from './PhoneVerification.styles';

type Props = {
  phoneNumber: string;
  otp: string;
  otpRequested: boolean;
  error: string;
  success: string;
  loading: boolean;
  setPhoneNumber: (value: string) => void;
  setOtp: (value: string) => void;
  onSendOtp: () => void;
  onVerifyOtp: () => void;
};

export default function PhoneVerificationUI({
  phoneNumber,
  otp,
  otpRequested,
  error,
  success,
  loading,
  setPhoneNumber,
  setOtp,
  onSendOtp,
  onVerifyOtp,
}: Props) {
  return (
    <ScreenShell centered>
      <View style={styles.container}>
        <Text style={styles.title}>Phone Verification</Text>
        <Text style={styles.subtitle}>
          Enter mobile number, receive OTP, then verify to access deliveries.
        </Text>

        <View style={styles.formCard}>
          <AppInput
            label="Mobile Number"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            keyboardType="phone-pad"
            placeholder="+92 300 0000000"
          />
          <AppButton title="Send OTP" onPress={onSendOtp} loading={loading} />

          {otpRequested && (
            <>
              <AppInput
                label="OTP Code"
                value={otp}
                onChangeText={setOtp}
                keyboardType="number-pad"
                placeholder="6-digit code"
              />
              <AppButton
                title="Verify OTP"
                onPress={onVerifyOtp}
                loading={loading}
              />
            </>
          )}

          <Text style={styles.hint}>Demo OTP: 123456</Text>
          {!!error && <Text style={styles.error}>{error}</Text>}
          {!!success && <Text style={styles.success}>{success}</Text>}
        </View>
      </View>
    </ScreenShell>
  );
}

