import ShopProduct from "@/src/screens/shopproduct";
import { useLocalSearchParams } from "expo-router";

export default function ShopScreen() {
  const { isGuest } = useLocalSearchParams();
  return <ShopProduct isGuest={isGuest === 'true'} />;
}
