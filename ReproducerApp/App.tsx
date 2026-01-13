/* eslint-disable react-native/no-inline-styles */
/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import LottieView from 'lottie-react-native';
import { PureComponent } from 'react';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

type Props = { loop: boolean; source: any; style: any; autoPlay: boolean };

class LottiePlayer extends PureComponent<Props> {
  componentDidMount() {
    requestAnimationFrame(() => {
      if (this.animation) {
        this.animation.reset();
        if (this.props.autoPlay !== false) {
          this.animation.play();
        }
      }
    });
  }

  componentWillUnmount() {
    if (this.animation) {
      this.animation.reset();
    }
  }

  animation: any;

  render() {
    const { style, ...other } = this.props;
    return (
      <LottieView
        renderMode="SOFTWARE"
        ref={animation => {
          this.animation = animation;
        }}
        {...other}
        style={{
          backgroundColor: 'transparent',
          // https://github.com/react-community/lottie-react-native/issues/243
          ...style,
        }}
      />
    );
  }
}

function AppContent() {
  return (
    <View style={styles.container}>
      <LottiePlayer
        source={require('./animation_lkekfrcl.lottie')}
        style={{ width: 200, height: 200 }}
        autoPlay
        loop
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
