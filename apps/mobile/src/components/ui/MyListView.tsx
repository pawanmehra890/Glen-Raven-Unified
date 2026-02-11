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
                            <Ionicons name="list" size={20} color="#000" />
                            <Text style={styles.listName}>{list.name}</Text>
                        </View>
                        <TouchableOpacity
                            onPress={() => {
                                onClose && onClose();
                                handleAddToMyList && handleAddToMyList(list.id);
                            }}
                            style={styles.addButton}
                        >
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
            minHeight: 450,
            paddingBottom: padding.xl,
            backgroundColor: colors['app-bg'] || '#fff',
        },
        headerSpacing: {
            height: 10,
        },
        title: {
            fontSize: typography.fontSize.xl,
            fontWeight: typography.fontWeight.bold,
            color: colors['app-text-primary'] || '#000',
            textAlign: 'center',
            marginBottom: margin.md,

        },
        subtitle: {
            fontSize: typography.fontSize.sm,
            color: colors['app-text-muted'] || '#737373',
            textAlign: 'center',
            marginBottom: margin.xl,
        },
        listContainer: {
            flex: 1,
            marginBottom: margin.lg,
        },
        listContent: {
            gap: 12,
        },
        listItem: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: colors['app-bg-paper'] || '#F4F5F9',
            padding: padding.md,
            borderRadius: borderRadius.xl,
            height: 56,
        },
        listLeft: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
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
            marginTop: 'auto',
        },
        createButtonText: {
            color: '#fff',
            fontSize: typography.fontSize.base,
            fontWeight: typography.fontWeight.medium,
        },
        inputContainer: {
            marginBottom: margin.lg,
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
            marginRight: margin.md,
        },
        input: {
            flex: 1,
            height: '100%',
            fontSize: typography.fontSize.base,
            color: colors['app-text-primary'] || '#000',
        },
        charCount: {
            textAlign: 'right',
            color: 'red',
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
            marginBottom: margin.xl
        },
        dropdownLeft: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        dropdownText: {
            fontSize: typography.fontSize.base,
            color: colors['app-text-muted'] || '#5D5D5D',
        },
        popupOverlay: {
            ...StyleSheet.absoluteFillObject,
            backgroundColor: 'rgba(0,0,0,0.1)',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 100,
        },
        popupContainer: {
            backgroundColor: 'rgba(169, 169, 169, 0.9)',
            width: 150,
            height: 150,
            borderRadius: borderRadius.xxl,
            justifyContent: 'center',
            alignItems: 'center',
        },
        checkCircle: {
            width: 60,
            height: 60,
            borderRadius: borderRadius.full,
            borderWidth: 2,
            borderColor: '#FFF',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 10,
        },
        popupText: {
            color: '#FFF',
            fontSize: typography.fontSize.base,
            fontWeight: typography.fontWeight.medium,
            textAlign: 'center',
        },
    });

export default MyListView;