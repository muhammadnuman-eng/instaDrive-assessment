import React from 'react';
import { SafeAreaView, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { styles } from './ScreenShell.styles';

type Props = {
  children: React.ReactNode;
  centered?: boolean;
};

export default function ScreenShellUI({ children, centered = false }: Props) {
  return (
    <SafeAreaView style={styles.screen}>
      <LinearGradient
        colors={['#120A22', '#201239', '#2B1748']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}>
        <View style={[styles.content, centered ? styles.centeredContent : undefined]}>
          <View style={styles.maxWidthContainer}>{children}</View>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

