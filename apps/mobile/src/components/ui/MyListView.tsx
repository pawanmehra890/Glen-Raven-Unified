import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    TextInput,
    ScrollView,
    Platform,
} from 'react-native';
import { useTheme } from '@glen-raven/ui/themes';
import { typography, padding, margin, borderRadius } from '@glen-raven/ui';
import { Ionicons } from '@expo/vector-icons';



interface MyListViewProps {
    productId?: string;
    onClose?: () => void;
    handleAddToMyList?: (listId: string) => void;
    mockLists?: any;
}

const MyListView: React.FC<MyListViewProps> = ({ productId, onClose, handleAddToMyList, mockLists }) => {
    const { colors } = useTheme();
    const styles = makeStyles(colors);

    const [view, setView] = useState<'select' | 'create'>('select');
    const [newListName, setNewListName] = useState('');
    const [privacy, setPrivacy] = useState('Private');

    const handleCreateList = () => {
        console.log('Create list:', newListName, privacy);
        onClose && onClose()
    };

    const renderSelectView = () => (
        <View style={styles.container}>
            {/* Handle or Pull Indicator usually handled by BottomSheet wrapper, but we can add spacing */}
            <View style={styles.headerSpacing} />

            <Text style={styles.title}>
                Select the My list in which you want to add the product
            </Text>

            <ScrollView style={styles.listContainer} contentContainerStyle={styles.listContent}>
                {mockLists?.map((list: any) => (
                    <View key={list.id} style={styles.listItem}>
                        <View style={styles.listLeft}>
                            <Ionicons name="list" size={20} color="#000" style={styles.listIcon} />
                            <Text style={styles.listName}>{list.name}</Text>
                        </View>
                        <TouchableOpacity onPress={() => handleAddToMyList && handleAddToMyList(list.id)} style={styles.addButton}>
                            <Ionicons name="add" size={24} color="#000" />
                        </TouchableOpacity>
                    </View>
                ))}
            </ScrollView>

            <TouchableOpacity
                style={styles.createButton}
                onPress={() => setView('create')}>
                <Text style={styles.createButtonText}>Create new My list</Text>
            </TouchableOpacity>

            {/* {showSuccessPopup && renderSuccessPopup()} */}
        </View>
    );

    const renderCreateView = () => (
        <View style={styles.container}>
            <View style={styles.headerSpacing} />
            <Text style={styles.title}>Enter the My List name</Text>
            <Text style={styles.subtitle}>
                create the My list to order same things repeatedly
            </Text>

            <View style={styles.inputContainer}>
                <View style={styles.inputWrapper}>
                    <Ionicons name="list" size={20} color="#000" style={styles.inputIcon} />
                    <TextInput
                        style={styles.input}
                        placeholder="Enter wish list name"
                        placeholderTextColor="#AFAFAF"
                        value={newListName}
                        onChangeText={setNewListName}
                        maxLength={15}
                    />
                </View>
                <Text style={styles.charCount}>{newListName.length}/15</Text>
            </View>

            <View style={styles.dropdown}>
                <View style={styles.dropdownLeft}>
                    <Ionicons name="shield-checkmark-outline" size={20} color="#000" style={styles.inputIcon} />
                    <Text style={styles.dropdownText}>{privacy}</Text>
                </View>
                <Ionicons name="chevron-down" size={20} color="#000" />
            </View>

            <TouchableOpacity style={styles.createButton} onPress={handleCreateList}>
                <Text style={styles.createButtonText}>Confirm and Create</Text>
            </TouchableOpacity>
        </View>
    );

    return view === 'select' ? renderSelectView() : renderCreateView();
};

const makeStyles = (colors: any) =>
    StyleSheet.create({
        container: {
            width: '100%',
            height: 450, // Fixed height to ensure visibility in BottomSheet
            // paddingHorizontal: padding.xl,
            paddingBottom: padding.xl,
            backgroundColor: colors['app-bg'] || '#fff',
        },
        headerSpacing: {
            height: 10,
        },
        title: {
            fontSize: typography.fontSize.lg,
            fontWeight: typography.fontWeight.bold,
            color: colors['app-text-primary'] || '#000',
            textAlign: 'center',
            marginBottom: margin.md,
            paddingHorizontal: padding.lg,
        },
        subtitle: {
            fontSize: typography.fontSize.sm,
            color: colors['app-text-muted'] || '#737373',
            textAlign: 'center',
            marginBottom: margin.xl,
        },
        listContainer: {
            flex: 1, // Now this works because parent has height
            marginBottom: margin.lg,
        },
        listContent: {
            gap: 12,
            paddingHorizontal: padding.xl,
        },
        listItem: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: colors['app-bg-paper'] || '#F4F5F9', // Light gray bg
            padding: padding.md,
            borderRadius: borderRadius.xl, // Fully rounded ends
            height: 56,
        },
        listLeft: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
        },
        listIcon: {
            // Icon style
        },
        listName: {
            fontSize: typography.fontSize.base,
            color: colors['app-text-muted'] || '#5D5D5D',
            fontWeight: typography.fontWeight.medium,
        },
        addButton: {
            padding: 4,
        },
        createButton: {
            backgroundColor: colors['app-button-primary-dark'] || '#00012B',
            borderRadius: borderRadius.lg,
            paddingVertical: padding.lg,
            alignItems: 'center',
            marginTop: 'auto', // Push to bottom if container has flex
            marginHorizontal: padding.xl,
        },
        createButtonText: {
            color: '#fff',
            fontSize: typography.fontSize.base,
            fontWeight: typography.fontWeight.medium,
        },

        // Create View Styles
        inputContainer: {
            marginBottom: margin.lg,
            paddingHorizontal: padding.xl,
        },
        inputWrapper: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: colors['app-bg-paper'] || '#F4F5F9',
            borderRadius: borderRadius.xl,
            paddingHorizontal: padding.lg,
            height: 56,
        },
        inputIcon: {
            marginRight: 10,
        },
        input: {
            flex: 1,
            height: '100%',
            fontSize: typography.fontSize.base,
            color: colors['app-text-primary'] || '#000',
        },
        charCount: {
            textAlign: 'right',
            color: 'red', // Or theme error color
            fontSize: typography.fontSize.xs,
            marginTop: 4,
        },
        dropdown: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: colors['app-bg-paper'] || '#F4F5F9',
            borderRadius: borderRadius.xl,
            paddingHorizontal: padding.lg,
            height: 56,
            marginBottom: 30, // Spacing before button
            marginHorizontal: padding.xl,
        },
        dropdownLeft: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        dropdownText: {
            fontSize: typography.fontSize.base,
            color: colors['app-text-muted'] || '#5D5D5D',
        },
        // Popup Styles
        popupOverlay: {
            ...StyleSheet.absoluteFillObject,
            backgroundColor: 'rgba(0,0,0,0.1)', // Light blur effect
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 100,
        },
        popupContainer: {
            backgroundColor: 'rgba(169, 169, 169, 0.9)', // Grayish transparency
            width: 150,
            height: 150,
            borderRadius: 20,
            justifyContent: 'center',
            alignItems: 'center',
        },
        checkCircle: {
            width: 60,
            height: 60,
            borderRadius: 30,
            borderWidth: 2,
            borderColor: '#FFF',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 10,
        },
        popupText: {
            color: '#FFF',
            fontSize: 16,
            fontWeight: '600',
            textAlign: 'center',
        },
    });

export default MyListView;