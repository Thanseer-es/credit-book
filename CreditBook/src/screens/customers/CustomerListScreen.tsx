
import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    ActivityIndicator,
    Alert,
    TouchableOpacity,
    TextInput,
} from 'react-native';

import { getCustomers } from '../../services/api';

const CustomerListScreen = ({ navigation }: any) => {
    const [customers, setCustomers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const loadCustomers = async () => {
        try {
            const data = await getCustomers();
            setCustomers(data);
        } catch (error: any) {
            Alert.alert('Error', error.message);
        } finally {
            setLoading(false);
        }
    };

    const [search, setSearch] = useState('');

    useEffect(() => {
        loadCustomers();
    }, []);

    const filteredCustomers = customers.filter(customer =>
        customer.name.toLowerCase().includes(search.toLowerCase()) ||
        customer.phone.includes(search)
    );

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#176B45" />
                <Text>Loading customers...</Text>
            </View>
        );
    }

    return (
    <View style={styles.container}>
        <Text style={styles.heading}>My Customers</Text>

        <TextInput
            style={styles.searchInput}
            placeholder="Search by name or phone..."
            value={search}
            onChangeText={setSearch}
        />

        <FlatList
            data={filteredCustomers}
            keyExtractor={item => item.id.toString()}
            ListEmptyComponent={
                <Text style={styles.emptyText}>
                    {search ? 'No matching customers found.' : 'No customers found.'}
                </Text>
            }
            renderItem={({ item }) => (
                <TouchableOpacity
                    style={styles.customerCard}
                    onPress={() =>
                        navigation.navigate('CustomerDetails', { customer: item })
                    }>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.phone}>{item.phone}</Text>

                    {item.address ? (
                        <Text style={styles.address}>{item.address}</Text>
                    ) : null}
                </TouchableOpacity>
            )}
        />
    </View>
);
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
        padding: 18,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
    },
    heading: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#176B45',
        marginBottom: 18,
    },
    customerCard: {
        backgroundColor: '#FFFFFF',
        padding: 18,
        borderRadius: 12,
        marginBottom: 12,
        elevation: 2,
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#222222',
    },
    phone: {
        fontSize: 15,
        color: '#555555',
        marginTop: 6,
    },
    address: {
        fontSize: 14,
        color: '#777777',
        marginTop: 5,
    },
    emptyText: {
        textAlign: 'center',
        color: '#777777',
        marginTop: 30,
    },
    searchInput: {
        backgroundColor: '#FFFFFF',
        padding: 14,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#DDDDDD',
        marginBottom: 18,
        fontSize: 15,
    },
});

export default CustomerListScreen;
