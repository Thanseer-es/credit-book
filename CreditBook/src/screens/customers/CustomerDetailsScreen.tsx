
import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ActivityIndicator,
    Alert,
    TouchableOpacity,
} from 'react-native';

import {
    getCustomerBalance,
    deleteCustomer,
} from '../../services/api';

const CustomerDetailsScreen = ({ route, navigation }: any) => {
    const { customer } = route.params;

    const [balance, setBalance] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const loadBalance = async () => {
        try {
            const data = await getCustomerBalance(customer.id);
            setBalance(data);
        } catch (error: any) {
            Alert.alert('Error', error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = () => {
        Alert.alert(
            'Delete Customer',
            `Are you sure you want to deactivate ${customer.name}?`,
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await deleteCustomer(customer.id);

                            Alert.alert(
                                'Success',
                                'Customer deactivated successfully!',
                                [
                                    {
                                        text: 'OK',
                                        onPress: () => navigation.popToTop(),
                                    },
                                ],
                            );
                        } catch (error: any) {
                            Alert.alert('Error', error.message);
                        }
                    },
                },
            ],
        );
    };

    useEffect(() => {
        loadBalance();
    }, []);

    return (
        <View style={styles.container}>
            <View style={styles.profileCard}>
                <Text style={styles.name}>{customer.name}</Text>
                <Text style={styles.phone}>{customer.phone}</Text>
                <Text style={styles.address}>
                    {customer.address || 'No address available'}
                </Text>
            </View>

            {loading ? (
                <ActivityIndicator size="large" color="#176B45" />
            ) : balance ? (
                <>
                    <Text style={styles.heading}>Account Summary</Text>

                    <View style={styles.card}>
                        <Text style={styles.label}>Total Credit</Text>
                        <Text style={styles.value}>
                            ₹{Number(balance.credit_total).toLocaleString('en-IN')}
                        </Text>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.label}>Total Payments</Text>
                        <Text style={styles.value}>
                            ₹{Number(balance.payment_total).toLocaleString('en-IN')}
                        </Text>
                    </View>

                    <View style={styles.balanceCard}>
                        <Text style={styles.balanceLabel}>
                            Outstanding Balance
                        </Text>
                        <Text style={styles.balanceValue}>
                            ₹{Number(balance.outstanding_balance).toLocaleString('en-IN')}
                        </Text>
                    </View>
                </>
            ) : (
                <Text style={styles.label}>
                    Unable to load account summary.
                </Text>
            )}

            <TouchableOpacity
                style={styles.editButton}
                onPress={() =>
                    navigation.navigate('EditCustomer', { customer })
                }>
                <Text style={styles.editButtonText}>Edit Customer</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.editButton}
                onPress={() =>
                    navigation.navigate('AddTransaction', { customer })
                }>
                <Text style={styles.editButtonText}>Add Transaction</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.deleteButton}
                onPress={handleDelete}>
                <Text style={styles.deleteButtonText}>
                    Delete Customer
                </Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
        padding: 20,
    },
    profileCard: {
        backgroundColor: '#176B45',
        padding: 22,
        borderRadius: 15,
        marginBottom: 25,
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    phone: {
        fontSize: 16,
        color: '#E0F2E9',
        marginTop: 10,
    },
    address: {
        fontSize: 14,
        color: '#E0F2E9',
        marginTop: 6,
    },
    heading: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#222222',
        marginBottom: 15,
    },
    card: {
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 12,
        marginBottom: 15,
        elevation: 2,
    },
    label: {
        fontSize: 15,
        color: '#666666',
    },
    value: {
        fontSize: 23,
        fontWeight: 'bold',
        color: '#222222',
        marginTop: 8,
    },
    balanceCard: {
        backgroundColor: '#176B45',
        padding: 22,
        borderRadius: 12,
        marginTop: 5,
    },
    balanceLabel: {
        color: '#E0F2E9',
        fontSize: 16,
    },
    balanceValue: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: 'bold',
        marginTop: 10,
    },
    editButton: {
        backgroundColor: '#176B45',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 20,
    },
    editButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    deleteButton: {
        backgroundColor: '#D32F2F',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 12,
    },
    deleteButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default CustomerDetailsScreen;
