import React, { useEffect, useRef } from 'react';
import { Animated, StatusBar, Text } from 'react-native';
import {
  Circle,
  Defs,
  Line,
  LinearGradient,
  Path,
  Rect,
  Stop,
  Svg,
} from 'react-native-svg';
import { styles } from './styles';
import { strings } from '../utils/strings';

interface SplashScreenProps {
  isLoading: boolean;
  onAnimationComplete: () => void;
}

export default function SplashScreen({
  isLoading,
  onAnimationComplete,
}: SplashScreenProps): React.JSX.Element | null {
  // Animation Nodes
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.85)).current;
  const screenFadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // 1. Entry Animation: Fade in and snap up the scale slightly
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // 2. Exit Animation: Wait until global loading finishes, then dissolve screen out
    if (!isLoading) {
      Animated.timing(screenFadeAnim, {
        toValue: 0,
        duration: 450,
        useNativeDriver: true,
      }).start(() => {
        // Notify parent layout context to completely unmount Splash from tree
        onAnimationComplete();
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading]);

  // Intercept layout rendering if completely dissolved
  const pointerEventsProp = isLoading ? 'auto' : 'none';

  return (
    <Animated.View
      style={[styles.container, { opacity: screenFadeAnim }]}
      pointerEvents={pointerEventsProp}
    >
      <StatusBar barStyle="light-content" backgroundColor="#1E3A8A" />

      <Animated.View
        style={[
          styles.contentContainer,
          { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
        ]}
      >
        {/* Native Embedded Logo Elements */}
        <Svg
          width={140}
          height={140}
          viewBox="0 0 512 512"
          style={styles.logoShadow}
        >
          <Defs>
            <LinearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor="#3B82F6" />
              <Stop offset="100%" stopColor="#1E3A8A" />
            </LinearGradient>
            <LinearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor="#EF4444" />
              <Stop offset="100%" stopColor="#DC2626" />
            </LinearGradient>
          </Defs>
          <Rect width="512" height="512" rx="112" fill="url(#bg)" />
          <Path
            d="M160 110H292L382 200V372C382 388.569 368.569 402 352 402H160C143.431 402 130 388.569 130 372V140C130 123.431 143.431 110 160 110Z"
            fill="#FFFFFF"
          />
          <Path
            d="M292 110V170C292 186.569 305.431 200 322 200H382L292 110Z"
            fill="#CBD5E1"
          />
          <Path
            d="M210 210H280C315 210 330 225 330 250C330 275 315 290 280 290H210V330"
            fill="none"
            stroke="url(#accent)"
            strokeWidth="24"
          />
          <Circle cx="280" cy="250" r="16" fill="#EF4444" />
          <Line
            x1="175"
            y1="340"
            x2="335"
            y2="340"
            stroke="#94A3B8"
            strokeWidth="12"
            strokeLinecap="round"
          />
        </Svg>

        <Text style={styles.title}>{strings.PDF_VIEWER}</Text>
      </Animated.View>
    </Animated.View>
  );
}
