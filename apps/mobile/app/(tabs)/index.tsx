import HomeView from '@/src/screens/home/view/HomeView';
import { useLocalSearchParams } from 'expo-router';

export default function HomeScreen() {
  const { isGuest } = useLocalSearchParams();
  return <HomeView isGuest={isGuest === 'true'} />;
}
