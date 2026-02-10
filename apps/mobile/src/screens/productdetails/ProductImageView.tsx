import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  PanResponder,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Animated, {
  useSharedValue,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';

import { CloseIcon } from '@/assets/icons';
import { useTheme } from '@glen-raven/ui/themes';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const CARD_HEIGHT = 530;
const CARD_GAP = 18;
const SIDE_PADDING = 20;

const CARD_WIDTH = Math.round(SCREEN_WIDTH * 0.84);

type Props = {
  images: string[];
  startIndex?: number;
  onClose: () => void;
  onChangeIndex?: (idx: number) => void;
};

const clamp = (v: number, min: number, max: number) =>
  Math.max(min, Math.min(v, max));

type ZoomableImageProps = {
  uri: string;
  resetSignal: number;
  onZoomChange?: (zoomed: boolean) => void;
  zoomScale?: number;
};

function ZoomableImage({
  uri,
  resetSignal,
  onZoomChange,
  zoomScale = 2.5,
}: ZoomableImageProps) {
  const scale = useSharedValue(1);
  const tx = useSharedValue(0);
  const ty = useSharedValue(0);

  const isZoomedRef = useRef(false);

  const lastTapRef = useRef(0);

  const panStart = useRef({ x: 0, y: 0 });

  const getBounds = (s: number) => {
    const overflowX = Math.max(0, (CARD_WIDTH * s - CARD_WIDTH) / 2);
    const overflowY = Math.max(0, (CARD_HEIGHT * s - CARD_HEIGHT) / 2);

    return {
      minX: -overflowX,
      maxX: overflowX,
      minY: -overflowY,
      maxY: overflowY,
    };
  };

  const setZoomed = (next: boolean) => {
    isZoomedRef.current = next;
    onZoomChange?.(next);
  };

  const resetToDefault = () => {
    setZoomed(false);
    scale.value = withTiming(1, { duration: 180 });
    tx.value = withTiming(0, { duration: 180 });
    ty.value = withTiming(0, { duration: 180 });
  };

  useEffect(() => {
    isZoomedRef.current = false;
    onZoomChange?.(false);
    scale.value = withTiming(1, { duration: 120 });
    tx.value = withTiming(0, { duration: 120 });
    ty.value = withTiming(0, { duration: 120 });
  }, [resetSignal]);

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gesture) => {
          if (!isZoomedRef.current) return false;
          const dx = Math.abs(gesture.dx);
          const dy = Math.abs(gesture.dy);
          return dx > 2 || dy > 2;
        },
        onPanResponderGrant: () => {
          panStart.current = { x: tx.value, y: ty.value };
        },
        onPanResponderMove: (_, gesture) => {
          if (!isZoomedRef.current) return;

          const bounds = getBounds(zoomScale);
          const nextX = clamp(
            panStart.current.x + gesture.dx,
            bounds.minX,
            bounds.maxX
          );
          const nextY = clamp(
            panStart.current.y + gesture.dy,
            bounds.minY,
            bounds.maxY
          );

          tx.value = nextX;
          ty.value = nextY;
        },
      }),
    [zoomScale]
  );

  const zoomIntoPoint = (tapX: number, tapY: number) => {
    const s = zoomScale;

    const centerX = CARD_WIDTH / 2;
    const centerY = CARD_HEIGHT / 2;

    const dx = (centerX - tapX) * (s - 1);
    const dy = (centerY - tapY) * (s - 1);

    const bounds = getBounds(s);
    const clampedX = clamp(dx, bounds.minX, bounds.maxX);
    const clampedY = clamp(dy, bounds.minY, bounds.maxY);

    setZoomed(true);

    tx.value = withTiming(clampedX, { duration: 180 });
    ty.value = withTiming(clampedY, { duration: 180 });
    scale.value = withTiming(s, { duration: 180 });
  };

  const onTap = (e: any) => {
    const now = Date.now();
    const delta = now - lastTapRef.current;
    lastTapRef.current = now;

    if (delta < 260) {
      if (isZoomedRef.current) {
        resetToDefault();
        return;
      }

      const tapX = e?.nativeEvent?.locationX ?? CARD_WIDTH / 2;
      const tapY = e?.nativeEvent?.locationY ?? CARD_HEIGHT / 2;

      zoomIntoPoint(tapX, tapY);
    }
  };

  const animatedStyle = useMemo(
    () => ({
      transform: [{ translateX: tx }, { translateY: ty }, { scale: scale }],
    }),
    [scale, tx, ty]
  );

  return (
    <Pressable onPressIn={onTap} style={styles.zoomFill}>
      <Animated.View style={styles.zoomFill} {...panResponder.panHandlers}>
        <Animated.Image
          source={{ uri }}
          style={[styles.image, animatedStyle]}
          resizeMode="cover"
        />
      </Animated.View>
    </Pressable>
  );
}

export default function ProductImageView({
  images,
  startIndex = 0,
  onClose,
  onChangeIndex,
}: Props) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const safeStartIndex = useMemo(() => {
    if (!images?.length) return 0;
    return Math.max(0, Math.min(startIndex, images.length - 1));
  }, [images?.length, startIndex]);

  const snapInterval = CARD_WIDTH + CARD_GAP;

  const scrollRef = useRef<ScrollView>(null);
  const [activeIndex, setActiveIndex] = useState(safeStartIndex);

  const [pagingEnabled, setPagingEnabled] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);

  useEffect(() => {
    if (!images.length) return;

    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({
        x: safeStartIndex * snapInterval,
        y: 0,
        animated: false,
      });
    });

    setActiveIndex(safeStartIndex);
    setResetSignal(s => s + 1);
    setPagingEnabled(true);
  }, [images.length, safeStartIndex, snapInterval]);

  const onMomentumEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = e.nativeEvent.contentOffset.x ?? 0;
    const idx = Math.round(x / snapInterval);
    const clamped = Math.max(0, Math.min(idx, images.length - 1));

    setActiveIndex(clamped);
    onChangeIndex?.(clamped);

    setResetSignal(s => s + 1);
    setPagingEnabled(true);
  };

  const activePillColor = colors['app-primary'] || '#0A185B';
  const pillColor = colors['app-border-subtle'] || '#A9A9A9';
  const bg = colors['app-bg'] || '#FFFFFF';

  return (
    <View
      style={[styles.screen, { backgroundColor: bg, paddingTop: insets.top }]}
    >
      <Pressable onPress={onClose} hitSlop={12} style={styles.closeBtn}>
        <CloseIcon width={18} height={18} />
      </Pressable>

      <View style={styles.carouselBlock}>
        <ScrollView
          ref={scrollRef}
          horizontal
          scrollEnabled={pagingEnabled}
          showsHorizontalScrollIndicator={false}
          decelerationRate="fast"
          snapToInterval={snapInterval}
          snapToAlignment="start"
          disableIntervalMomentum
          bounces={false}
          style={styles.carousel}
          contentContainerStyle={styles.sliderContent}
          onMomentumScrollEnd={onMomentumEnd}
        >
          {images.map((uri, idx) => (
            <View key={`${uri}-${idx}`} style={styles.card}>
              <View style={styles.imageFrame}>
                <ZoomableImage
                  uri={uri}
                  resetSignal={resetSignal + idx * 1000}
                  zoomScale={2.5}
                  onZoomChange={zoomed => {
                    setPagingEnabled(!zoomed);
                  }}
                />
              </View>
            </View>
          ))}
        </ScrollView>
      </View>

      <View style={styles.indicatorWrap}>
        <View style={styles.indicatorRow}>
          {images.map((_, i) => (
            <View
              key={i}
              style={[
                styles.indicatorPill,
                {
                  backgroundColor:
                    i === activeIndex ? activePillColor : pillColor,
                },
              ]}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },

  closeBtn: {
    alignSelf: 'flex-start',
    padding: 20,
    margin: 0,
  },

  carouselBlock: { height: CARD_HEIGHT },
  carousel: { height: CARD_HEIGHT },

  sliderContent: {
    paddingHorizontal: SIDE_PADDING,
    paddingVertical: 0,
    alignItems: 'flex-start',
  },

  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    marginRight: CARD_GAP,
  },

  imageFrame: {
    width: '100%',
    height: '100%',
    borderRadius: 21,
    overflow: 'hidden',
    backgroundColor: '#D9D9D9',
  },

  zoomFill: {
    width: '100%',
    height: '100%',
  },

  image: {
    width: '100%',
    height: '100%',
  },

  indicatorWrap: {
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  indicatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  indicatorPill: {
    width: 29,
    height: 2,
    borderRadius: 100,
  },
});
