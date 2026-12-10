import React, { useState, useEffect, useRef } from 'react';
import { View, StatusBar, BackHandler, Vibration } from 'react-native';
import { WebView } from 'react-native-webview';
// The whole game is one self-contained HTML string built by web/build.mjs.
import GAME_HTML from './gameHtml';

const BG = '#0F1222';

export default function App() {
  const [key, setKey] = useState(0);
  const webRef = useRef(null);

  // Back button: settings sheet -> close, game -> home, home -> exit (decided inside the page)
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (webRef.current) webRef.current.injectJavaScript('window.__back && window.__back(); true;');
      return true;
    });
    return () => sub.remove();
  }, []);

  const onMessage = (e) => {
    const msg = e.nativeEvent.data || '';
    if (msg === 'exit') BackHandler.exitApp();
    else if (msg.startsWith('vib:')) {
      try { Vibration.vibrate(JSON.parse(msg.slice(4))); } catch (err) {}
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: BG }}>
      <StatusBar hidden translucent backgroundColor="#000000" />
      <WebView
        key={key}
        ref={webRef}
        onRenderProcessGone={() => setKey((k) => k + 1)}
        onMessage={onMessage}
        style={{ flex: 1, backgroundColor: BG }}
        containerStyle={{ backgroundColor: BG }}
        originWhitelist={['*']}
        source={{ html: GAME_HTML, baseUrl: 'https://localhost' }}
        javaScriptEnabled
        domStorageEnabled
        scrollEnabled={false}
        bounces={false}
        overScrollMode="never"
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        setSupportMultipleWindows={false}
        mediaPlaybackRequiresUserAction={false}
        textZoom={100}
      />
    </View>
  );
}
