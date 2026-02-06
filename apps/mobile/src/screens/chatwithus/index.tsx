import { useRouter } from 'expo-router';
import ChatWithUsView from './ChatWithUsView';

export default function ChatWithUsController() {
  const router = useRouter();

  const handleBack = () => {
    router.replace('/profile');
  };

  return <ChatWithUsView onBack={handleBack} />;
}
