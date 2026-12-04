
import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from 'react-native';
import { addTransaction } from '../../services/api';

const AddTransactionScreen = ({ navigation, route }: any) => {
    const { customer } = route.params;

    const [transactionType, setTransactionType] = useState('CREDIT');
    const [amount, setAmount] = useState('');
    const [description, setDescription] = useState('');

    const handleSave = async () => {
    if (!amount.trim()) {
        Alert.alert('Error', 'Please enter an amount.');
        return;
    }

    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
        Alert.alert('Error', 'Please enter a valid amount greater than zero.');
        return;
    }

    try {
        const data = await addTransaction(
            customer.id,
            transactionType,
            amount,
            description
        );

        Alert.alert(
            'Success',
            'Transaction saved successfully!',
            [
                {
                    text: 'OK',
                    onPress: () => navigation.goBack(),
                },
            ]
        );

    } catch (error: any) {
        Alert.alert('Error', error.message);
    }
};

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Add Transaction</Text>

            <Text style={styles.customerName}>{customer.name}</Text>
            <Text style={styles.customerPhone}>{customer.phone}</Text>

            <Text style={styles.label}>Transaction Type</Text>

            <View style={styles.typeContainer}>
                <TouchableOpacity
                    style={[
                        styles.typeButton,
                        transactionType === 'CREDIT' && styles.selectedCredit,
                    ]}
                    onPress={() => setTransactionType('CREDIT')}>
                    <Text style={styles.typeText}>Credit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.typeButton,
                        transactionType === 'PAYMENT' && styles.selectedPayment,
                    ]}
                    onPress={() => setTransactionType('PAYMENT')}>
                    <Text style={styles.typeText}>Payment</Text>
                </TouchableOpacity>
            </View>

            <Text style={styles.label}>Amount</Text>

            <TextInput
                style={styles.input}
                placeholder="Enter amount"
                keyboardType="decimal-pad"
                value={amount}
                onChangeText={setAmount}
            />

            <Text style={styles.label}>Description (Optional)</Text>

            <TextInput
                style={[styles.input, styles.descriptionInput]}
                placeholder="Enter description"
                value={description}
                onChangeText={setDescription}
                multiline
            />

            <TouchableOpacity
                style={styles.saveButton}
                onPress={handleSave}>
                <Text style={styles.saveButtonText}>Save Transaction</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
        padding: 18,
    },
    heading: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#176B45',
        marginBottom: 20,
    },
    customerName: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#222222',
    },
    customerPhone: {
        fontSize: 15,
        color: '#666666',
        marginTop: 5,
        marginBottom: 25,
    },
    label: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#333333',
        marginBottom: 10,
        marginTop: 15,
    },
    typeContainer: {
        flexDirection: 'row',
        gap: 12,
    },
    typeButton: {
        flex: 1,
        padding: 15,
        borderRadius: 10,
        backgroundColor: '#E5E7EB',
        alignItems: 'center',
    },
    selectedCredit: {
        backgroundColor: '#D1FAE5',
        borderWidth: 1,
        borderColor: '#176B45',
    },
    selectedPayment: {
        backgroundColor: '#DBEAFE',
        borderWidth: 1,
        borderColor: '#2563EB',
    },
    typeText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#222222',
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#DDDDDD',
        borderRadius: 10,
        padding: 14,
        fontSize: 16,
    },
    descriptionInput: {
        height: 90,
        textAlignVertical: 'top',
    },
    saveButton: {
        backgroundColor: '#176B45',
        padding: 16,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 30,
    },
    saveButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default AddTransactionScreen;
