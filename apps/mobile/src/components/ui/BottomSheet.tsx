// BottomSheet common component, accepts title and other componnents
import { ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Easing,
  Modal,
  Platform,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';

type BottomSheetProps = {
  visible: boolean;
  onClose: () => void;

  title?: string;
  leftActionLabel?: string;
  onLeftActionPress?: () => void;

  rightActionLabel?: string;
  onRightActionPress?: () => void;

  children: ReactNode;

  maxHeightPct?: number;
  sheetStyle?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;

  showHandle?: boolean;
  handleColor?: string;

  backdropColor?: string;
  closeOnBackdropPress?: boolean;

  animationDurationMs?: number;
};

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function BottomSheet({
  visible,
  onClose,

  title = '',
  leftActionLabel = '',
  onLeftActionPress,
  rightActionLabel = '',
  onRightActionPress,

  children,

  maxHeightPct = 0.78,
  sheetStyle,
  contentContainerStyle,

  showHandle = true,
  handleColor = '#626262',

  backdropColor = '#00000066',
  closeOnBackdropPress = true,

  animationDurationMs = 220,
}: BottomSheetProps) {
  const [mounted, setMounted] = useState(visible);

  const translateY = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;

  const sheetMaxHeight = useMemo(() => {
    const pct = Math.max(0.3, Math.min(maxHeightPct, 0.95));
    return Math.round(SCREEN_HEIGHT * pct);
  }, [maxHeightPct]);

  const animateClose = (after?: () => void) => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: SCREEN_HEIGHT,
        duration: animationDurationMs,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(backdropOpacity, {
        toValue: 0,
        duration: animationDurationMs,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start(() => after?.());
  };

  const animateOpen = () => {
    setMounted(true);
    translateY.setValue(SCREEN_HEIGHT);
    backdropOpacity.setValue(0);

    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 0,
        duration: animationDurationMs,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(backdropOpacity, {
        toValue: 1,
        duration: animationDurationMs,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  };

  const close = () => {
    animateClose(() => {
      setMounted(false);
      onClose();
    });
  };

  useEffect(() => {
    if (visible) animateOpen();
    else if (mounted) close();
  }, [visible]);

  if (!mounted) return null;

  const handleBackdropPress = () => {
    if (!closeOnBackdropPress) return;
    close();
  };

  const handleLeftPress = () => {
    if (onLeftActionPress) onLeftActionPress();
    else close();
  };

  return (
    <Modal visible transparent animationType="none" onRequestClose={close}>
      <View style={styles.overlay}>
        <Animated.View
          style={[
            styles.backdrop,
            { backgroundColor: backdropColor, opacity: backdropOpacity },
          ]}
        />
        <Pressable
          style={StyleSheet.absoluteFillObject}
          onPress={handleBackdropPress}
        />

        <Animated.View
          style={[
            styles.sheet,
            { height: sheetMaxHeight, transform: [{ translateY }] },
            sheetStyle,
          ]}
        >
          {showHandle ? (
            <View style={styles.handleWrap}>
              <View style={[styles.handle, { backgroundColor: handleColor }]} />
            </View>
          ) : null}

          {/* ✅ Header: Back (left) + Title (right). NOT centered. */}
          {leftActionLabel || title || rightActionLabel ? (
            <View style={styles.headerRow}>
              <Pressable
                onPress={handleLeftPress}
                hitSlop={10}
                style={({ pressed }) => pressed && styles.pressed}
              >
                <Text style={styles.leftText}>
                  {leftActionLabel ? leftActionLabel : ''}
                </Text>
              </Pressable>

              <View style={styles.headerRightCluster}>
                {rightActionLabel ? (
                  <Pressable
                    onPress={onRightActionPress}
                    hitSlop={10}
                    disabled={!onRightActionPress}
                    style={({ pressed }) => pressed && styles.pressed}
                  >
                    <Text style={styles.rightActionText}>
                      {rightActionLabel}
                    </Text>
                  </Pressable>
                ) : null}

                <Text style={styles.titleRightText} numberOfLines={1}>
                  {title}
                </Text>
              </View>
            </View>
          ) : null}

          <View style={[styles.contentContainer, contentContainerStyle]}>
            {children}
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end' },

  backdrop: { ...StyleSheet.absoluteFillObject },

  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    paddingTop: 8,
    // paddingHorizontal: 20,
    paddingBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.12,
        shadowRadius: 10,
      },
      android: { elevation: 10 },
    }),
  },

  handleWrap: { alignItems: 'center', paddingTop: 6, paddingBottom: 10 },
  handle: { width: 44, height: 5, borderRadius: 100 },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 14,
    paddingHorizontal: 20,
  },

  leftText: {
    fontFamily: 'Poppins-SemiBold',
    fontWeight: '600',
    fontSize: 16,
    lineHeight: 16,
    letterSpacing: 0,
    color: '#000000',
  },

  headerRightCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 12,
    maxWidth: '75%',
  },

  titleRightText: {
    fontFamily: 'Poppins-Medium',
    fontWeight: '500',
    fontSize: 16,
    lineHeight: 16,
    letterSpacing: 0,
    color: '#000000',
    textAlign: 'right',
    flexShrink: 1,
  },

  rightActionText: {
    fontFamily: 'Poppins-SemiBold',
    fontWeight: '600',
    fontSize: 16,
    lineHeight: 16,
    letterSpacing: 0,
    color: '#000000',
  },

  contentContainer: {
    flex: 1,
    paddingTop: 6,
    minHeight: 0,
  },

  pressed: { opacity: 0.85 },
});
