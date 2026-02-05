import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Dimensions,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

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
  }, [images.length, safeStartIndex, snapInterval]);

  const onMomentumEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = e.nativeEvent.contentOffset.x ?? 0;
    const idx = Math.round(x / snapInterval);
    const clamped = Math.max(0, Math.min(idx, images.length - 1));
    setActiveIndex(clamped);
    onChangeIndex?.(clamped);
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
                <Image
                  source={{ uri }}
                  style={styles.image}
                  resizeMode="cover"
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

  carouselBlock: {
    height: CARD_HEIGHT,
  },

  carousel: {
    height: CARD_HEIGHT,
  },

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
