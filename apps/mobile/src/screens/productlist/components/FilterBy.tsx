import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import { useTheme } from '@glen-raven/ui/themes';
import { typography, padding, margin } from '@glen-raven/ui';
import CheckBox from '@/src/components/ui/CheckBox';
import Dropdown from '@/src/components/ui/Dropdown';
import Button from '@/src/components/ui/Button';

const { fontSize, fontWeight } = typography;

interface FilterByProps {
    onApply: (filters: any) => void;
    onReset: () => void;
}

const FilterBy: React.FC<FilterByProps> = ({ onApply, onReset }) => {
    const { colors } = useTheme();
    const styles = makeStyles(colors);

    const [selectedBrands, setSelectedBrands] = useState<string[]>(['Sunbrella']);
    const [selectedDiscounts, setSelectedDiscounts] = useState<string[]>(['10% OFF']);
    const [primaryColor, setPrimaryColor] = useState('');
    const [holeSize, setHoleSize] = useState('');
    const [subCollection, setSubCollection] = useState('');

    const brands = ['Sunbrella', 'phifer', 'DOT', 'YKK', 'Serge Ferrari', 'Rolllease'];
    const discounts = ['10% OFF', '15% OFF', '5% OFF', 'Glen Raven', '15% OFF'];

    const toggleBrand = (brand: string) => {
        setSelectedBrands(prev =>
            prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
        );
    };

    const toggleDiscount = (discount: string) => {
        setSelectedDiscounts(prev =>
            prev.includes(discount) ? prev.filter(d => d !== discount) : [...prev, discount]
        );
    };

    const colorOptions = [
        { label: 'Black', value: 'black' },
        { label: 'Blue', value: 'blue' },
        { label: 'Red', value: 'red' },
    ];

    const holeSizeOptions = [
        { label: 'Small', value: 'small' },
        { label: 'Medium', value: 'medium' },
        { label: 'Large', value: 'large' },
    ];

    const subCollectionOptions = [
        { label: 'Collection A', value: 'a' },
        { label: 'Collection B', value: 'b' },
    ];

    const handleReset = () => {
        setSelectedBrands([]);
        setSelectedDiscounts([]);
        setPrimaryColor('');
        setHoleSize('');
        setSubCollection('');
        if (onReset) onReset();
    };

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <Text style={styles.sectionTitle}>Brands</Text>
                <View style={styles.checkboxGrid}>
                    {brands.map(brand => (
                        <CheckBox
                            key={brand}
                            label={brand}
                            value={selectedBrands.includes(brand)}
                            onValueChange={() => toggleBrand(brand)}
                            containerStyle={styles.checkboxItem}
                        />
                    ))}
                    <TouchableOpacity>
                        <Text style={styles.seeAllText}>See all</Text>
                    </TouchableOpacity>
                </View>

                <Text style={styles.sectionTitle}>Trivantage Plus Discount</Text>
                <View style={styles.checkboxGrid}>
                    {discounts.map((discount, idx) => (
                        <CheckBox
                            key={`${discount}-${idx}`}
                            label={discount}
                            value={selectedDiscounts.includes(discount)}
                            onValueChange={() => toggleDiscount(discount)}
                            containerStyle={styles.checkboxItem}
                        />
                    ))}
                    <TouchableOpacity>
                        <Text style={styles.seeAllText}>See all</Text>
                    </TouchableOpacity>
                </View>

                <Dropdown
                    placeholder="Primary Color"
                    value={primaryColor}
                    onSelect={setPrimaryColor}
                    options={colorOptions}
                    containerStyle={styles.dropdown}
                />

                <Dropdown
                    placeholder="Hole Size"
                    value={holeSize}
                    onSelect={setHoleSize}
                    options={holeSizeOptions}
                    containerStyle={styles.dropdown}
                />

                <Dropdown
                    placeholder="Sub Collection"
                    value={subCollection}
                    onSelect={setSubCollection}
                    options={subCollectionOptions}
                    containerStyle={styles.dropdown}
                />

                <View style={styles.buttonContainer}>
                    <Button
                        title="Reset"
                        onPress={handleReset}
                        variant="secondary"
                        containerStyle={styles.resetButton}
                    />
                    <Button
                        title="Apply"
                        onPress={() => onApply({ selectedBrands, selectedDiscounts, primaryColor, holeSize, subCollection })}
                        containerStyle={styles.applyButton}
                    />
                </View>
            </ScrollView>
        </View>
    );
};

const makeStyles = (colors: any) => StyleSheet.create({
    container: {
        minHeight: 500,
        paddingHorizontal: padding.xl,
    },
    scrollContent: {
        paddingBottom: padding['2xl'],
    },
    sectionTitle: {
        fontSize: fontSize.base,
        fontWeight: fontWeight.bold,
        color: colors['app-primary-dark'],
        marginTop: margin.xl,
        marginBottom: margin.md,
    },
    checkboxGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    checkboxItem: {
        width: '30%',
        marginBottom: margin.xs,
    },
    seeAllText: {
        fontSize: fontSize.xs,
        color: colors['app-secondary-text'] || '#6B7280',
        fontWeight: fontWeight.medium,
        marginTop: 2,
    },
    dropdown: {
        marginTop: margin.lg,
    },
    buttonContainer: {
        flexDirection: 'row',
        marginTop: margin['2xl'],
        gap: margin.md,
    },
    resetButton: {
        flex: 1,
    },
    applyButton: {
        flex: 2,
    },
});

export default FilterBy;
