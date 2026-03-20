import { useState } from 'react';
import { useAppState } from '../../state/AppStateContext';

export const usePhoneVerificationLogic = () => {
  const { requestOtp, verifyOtp } = useAppState();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [otpRequested, setOtpRequested] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const onSendOtp = async () => {
    setError('');
    setSuccess('');
    try {
      setLoading(true);
      await requestOtp(phoneNumber.trim());
      setOtpRequested(true);
      setSuccess('OTP sent. Use 123456 for demo flow.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send OTP.');
    } finally {
      setLoading(false);
    }
  };

  const onVerifyOtp = async () => {
    setError('');
    setSuccess('');
    try {
      setLoading(true);
      const isValid = await verifyOtp(otp.trim());
      if (!isValid) {
        setError('Invalid OTP. Try 123456 for demo.');
        return;
      }
      setSuccess('Phone verified successfully.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'OTP verification failed.');
    } finally {
      setLoading(false);
    }
  };

  return {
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
  };
};

