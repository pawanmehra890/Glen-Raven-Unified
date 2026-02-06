import MaterialProductScreen from "@/src/screens/materialproducts";
import { useLocalSearchParams } from "expo-router";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect } from 'react';

export default function materialProduct() {
    // const { isGuest: urlIsGuest } = useLocalSearchParams();
    // const [isGuest, setIsGuest] = useState(false);

    // useEffect(() => {
    //     const loadGuestState = async () => {
    //         try {
    //             const storedGuest = await AsyncStorage.getItem('isGuest');
    //             // Prefer AsyncStorage value, fall back to URL param
    //             setIsGuest(storedGuest === 'true' || urlIsGuest === 'true');
    //         } catch (error) {
    //             // Fall back to URL param if AsyncStorage fails
    //             setIsGuest(urlIsGuest === 'true');
    //         }
    //     };
    //     loadGuestState();
    // }, [urlIsGuest]);

    return <MaterialProductScreen />
}
