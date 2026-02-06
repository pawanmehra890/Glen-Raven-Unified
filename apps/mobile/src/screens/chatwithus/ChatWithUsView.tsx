import {
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import FontAwesome from '@expo/vector-icons/FontAwesome';

import { Header } from '@/src/components/ui/Header';
import {
  borderRadius,
  margin,
  padding as paddingTokens,
  typography,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

const ONLINE_GREEN = '#22C55E';
const BOT_AVATAR_BG = '#F5F0E8';
const CHAT_BUBBLE_BG = '#001A4D';

interface Props {
  onBack: () => void;
  onStartChat?: () => void;
  onViewFaq?: () => void;
}

export default function ChatWithUsView({
  onBack,
  onStartChat,
  onViewFaq,
}: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  const primaryDark = colors['app-button-primary-dark'] ?? CHAT_BUBBLE_BG;

  const handleStartChat = () => {
    if (onStartChat) {
      onStartChat();
      return;
    }
    // Placeholder: could open in-app chat or external URL
  };

  const handleViewFaq = () => {
    if (onViewFaq) {
      onViewFaq();
      return;
    }
    Linking.openURL('https://example.com/faq').catch(() => {});
  };

  return (
    <SafeAreaView
      style={dynamicStyles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <Header title="Chat With us" onBack={onBack} />

      <ScrollView
        style={dynamicStyles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          dynamicStyles.content,
          { paddingBottom: insets.bottom + paddingTokens.xl },
        ]}
      >
        {/* Support Specialist card */}
        <View style={dynamicStyles.specialistCard}>
          <View style={dynamicStyles.avatarWrap}>
            <View style={dynamicStyles.avatar}>
              <FontAwesome
                name="user"
                size={48}
                color={colors['app-text-on-primary-muted'] ?? '#94A3B8'}
              />
            </View>
            <View style={dynamicStyles.onlineBadge} />
          </View>
          <Text style={dynamicStyles.hereToHelp}>We're here to help</Text>
          <Text style={dynamicStyles.specialistTitle}>Support Specialist</Text>
          <View style={dynamicStyles.onlineRow}>
            <View style={dynamicStyles.onlineDot} />
            <Text style={dynamicStyles.onlineText}>Online</Text>
          </View>
        </View>

        {/* Intro text */}
        <Text style={dynamicStyles.introText}>
          Questions about your account or legal terms? Our team is online and
          ready to assist you in real-time.
        </Text>

        {/* Bot message preview */}
        <View style={dynamicStyles.botPreview}>
          <View style={dynamicStyles.botAvatarWrap}>
            <FontAwesome
              name="comments"
              size={22}
              color={colors['app-text-muted'] ?? '#616F89'}
            />
          </View>
          <View
            style={[dynamicStyles.chatBubble, { backgroundColor: primaryDark }]}
          >
            <Text style={dynamicStyles.chatBubbleText}>
              Hi! 👋 How can we help you today?
            </Text>
          </View>
        </View>

        {/* CTA */}
        <Pressable
          onPress={handleStartChat}
          style={({ pressed }) => [
            dynamicStyles.startChatBtn,
            { backgroundColor: primaryDark },
            pressed && dynamicStyles.pressed,
          ]}
        >
          <FontAwesome name="comments" size={20} color="#FFFFFF" />
          <Text style={dynamicStyles.startChatText}>Start Chat</Text>
        </Pressable>

        <Pressable
          onPress={handleViewFaq}
          style={({ pressed }) => [
            dynamicStyles.faqLinkWrap,
            pressed && dynamicStyles.pressed,
          ]}
        >
          <Text style={dynamicStyles.faqLink}>View FAQ</Text>
        </Pressable>

        <View style={dynamicStyles.responseTimeRow}>
          <FontAwesome
            name="clock-o"
            size={14}
            color={colors['app-text-muted'] ?? '#616F89'}
          />
          <Text style={dynamicStyles.responseTimeText}>
            Typical response time: &lt; 5 mins
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = (colors: Record<string, string>) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors['app-bg'],
    },
    scroll: { flex: 1 },
    content: {
      paddingHorizontal: paddingTokens.xl,
      paddingTop: margin.lg,
    },
    specialistCard: {
      alignItems: 'center',
      backgroundColor: colors['app-bg'] ?? '#FFFFFF',
      borderRadius: borderRadius.xl,
      paddingVertical: paddingTokens.xl,
      paddingHorizontal: paddingTokens.lg,
      marginBottom: margin.lg,
      ...Platform.select({
        ios: {
          shadowColor: colors.foreground,
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.08,
          shadowRadius: 8,
        },
        android: { elevation: 3 },
      }),
    },
    avatarWrap: {
      position: 'relative',
      marginBottom: margin.md,
    },
    avatar: {
      width: 100,
      height: 100,
      borderRadius: 50,
      backgroundColor: colors['app-button-primary-dark'] ?? '#0F172A',
      justifyContent: 'center',
      alignItems: 'center',
    },
    onlineBadge: {
      position: 'absolute',
      right: 2,
      bottom: 2,
      width: 16,
      height: 16,
      borderRadius: 8,
      backgroundColor: ONLINE_GREEN,
      borderWidth: 2,
      borderColor: colors['app-bg'] ?? '#FFFFFF',
    },
    hereToHelp: {
      fontSize: typography.fontSize.xl,
      fontWeight: typography.fontWeight.semibold,
      color: '#0D121B',
      marginBottom: 4,
    },
    specialistTitle: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-text-primary'] ?? colors['app-login-title'],
      marginBottom: 4,
    },
    onlineRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    onlineDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: ONLINE_GREEN,
    },
    onlineText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.normal,
      color: colors['app-text-muted'] ?? colors['app-login-subtitle'],
    },
    introText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.normal,
      color: colors['app-text-muted'] ?? colors['app-login-subtitle'],
      lineHeight: 22,
      marginBottom: margin.lg,
    },
    botPreview: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      marginBottom: margin.xl,
      gap: margin.sm,
    },
    botAvatarWrap: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: BOT_AVATAR_BG,
      justifyContent: 'center',
      alignItems: 'center',
    },
    chatBubble: {
      flex: 1,
      maxWidth: '85%',
      paddingVertical: paddingTokens.md,
      paddingHorizontal: paddingTokens.lg,
      borderRadius: borderRadius.xl,
      borderBottomLeftRadius: 4,
    },
    chatBubbleText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.normal,
      color: '#FFFFFF',
    },
    startChatBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      paddingVertical: paddingTokens.lg,
      paddingHorizontal: paddingTokens.xl,
      borderRadius: borderRadius.xl,
      marginBottom: margin.md,
    },
    startChatText: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semibold,
      color: '#FFFFFF',
    },
    pressed: { opacity: 0.85 },
    faqLinkWrap: {
      alignSelf: 'center',
      marginBottom: margin.lg,
    },
    faqLink: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-text-primary'] ?? colors['app-login-title'],
    },
    responseTimeRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
    },
    responseTimeText: {
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.normal,
      color: colors['app-text-muted'] ?? colors['app-login-subtitle'],
    },
  });
