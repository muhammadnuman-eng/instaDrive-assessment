import React from 'react';
import { View } from 'react-native';
import { WebView } from 'react-native-webview';
import { styles } from './RouteMap.styles';

type Props = {
  mapHtml: string;
};

export default function RouteMapUI({ mapHtml }: Props) {
  return (
    <View style={styles.wrapper}>
      <WebView
        source={{ html: mapHtml }}
        style={styles.webView}
        originWhitelist={['*']}
        javaScriptEnabled
        domStorageEnabled
        scrollEnabled={false}
      />
    </View>
  );
}

