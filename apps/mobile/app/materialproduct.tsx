import MaterialProductScreen from "@/src/screens/materialproducts";
import { useLocalSearchParams } from "expo-router";

export default function materialProduct() {
    const { isGuest } = useLocalSearchParams();
    return <MaterialProductScreen isGuest={isGuest === 'true'} />
}
