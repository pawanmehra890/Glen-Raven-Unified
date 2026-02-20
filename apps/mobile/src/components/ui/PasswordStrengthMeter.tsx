import { useTheme } from '@glen-raven/ui/themes';
import { StyleSheet, Text, View } from 'react-native';

const SEGMENT_COUNT = 5;
const SEGMENT_GAP = 4;

/** Filled segments per strength: weak=1, medium=3, strong=5 */
const FILLED_BY_STRENGTH: Record<'weak' | 'medium' | 'strong', number> = {
  weak: 1,
  medium: 3,
  strong: 5,
};

interface Props {
  strength: 'weak' | 'medium' | 'strong';
  error: string;
  match: boolean;
  hasConfirm: boolean;
}

export default function PasswordStrengthMeter({
  strength,
  error,
  match,
  hasConfirm,
}: Props) {
  const { colors } = useTheme();
  let color =
    colors['app-input-border-error'] || colors['app-text-error'] || '#FF3D71';
  let label = 'weak';

  // Strength Logic
  if (strength === 'strong') {
    color = colors['app-primary-dark'] || '#0F7B2E';
    label = 'strong';
  } else if (strength === 'medium') {
    color = colors['app-warning-text'] || colors['warning'] || '#F5A623';
    label = 'medium';
  }

  // Error Override
  if (error) {
    label = error;
    color =
      colors['app-input-border-error'] || colors['app-text-error'] || '#FF3D71';
  }

  // Match Logic (Take precedence if confirm field is active)
  if (hasConfirm) {
    if (match) {
      color = colors['app-primary-dark'] || '#0F7B2E';
      label = 'Passwords match';
    } else {
      color =
        colors['app-input-border-error'] ||
        colors['app-text-error'] ||
        '#FF3D71';
      label = 'Passwords do not match';
    }
  }

  const filledCount = hasConfirm ? 0 : FILLED_BY_STRENGTH[strength];
  const segmentColor = colors['app-border-subtle'] || '#E0E0E0';

  return (
    <View style={styles.row}>
      <Text style={[styles.label, { color }]}>{label}</Text>
      {!hasConfirm && (
        <View style={styles.barContainer}>
          {Array.from({ length: SEGMENT_COUNT }).map((_, index) => (
            <View
              key={index}
              style={[
                styles.segment,
                {
                  backgroundColor: index < filledCount ? color : segmentColor,
                  marginRight: index < SEGMENT_COUNT - 1 ? SEGMENT_GAP : 0,
                },
              ]}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
    marginTop: 4,
    marginHorizontal: 4,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'lowercase',
  },
  barContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    maxWidth: 140,
    marginLeft: 12,
  },
  segment: {
    flex: 1,
    height: 6,
    borderRadius: 2,
  },
});
