import { Profile } from '@/assets/icons';
import HomeView from '@/src/screens/home/view/HomeView';
import ProfileController from '@/src/screens/profile';
import { useLocalSearchParams } from 'expo-router';

// export default function HomeScreen() {
//   const { isGuest } = useLocalSearchParams();
//   return <HomeView isGuest={isGuest === 'true'} />;
// }

export default function HomeScreen() {
  return <ProfileController />;
}
