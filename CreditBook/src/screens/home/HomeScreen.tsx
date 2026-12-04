
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';

import { getDashboard } from '../../services/api';

const HomeScreen = ({ navigation }: any) => {
  const [dashboard, setDashboard] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const loadDashboard = async () => {
    try {
      const data = await getDashboard();
      setDashboard(data);
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#176B45" />
        <Text>Loading dashboard...</Text>
      </View>
    );
  }

  if (!dashboard) {
    return (
      <View style={styles.loader}>
        <Text>Unable to load dashboard.</Text>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => {
            setLoading(true);
            loadDashboard();
          }}>
          <Text style={styles.actionText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const overview = dashboard.overview;
  const today = dashboard.today;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.appName}>Credit Book</Text>
        <Text style={styles.welcome}>Welcome Back!</Text>
        <Text style={styles.shopName}>{dashboard.shop_name}</Text>
      </View>

      <View style={styles.balanceCard}>
        <Text style={styles.cardLabel}>Total Outstanding</Text>
        <Text style={styles.balance}>
          ₹{Number(overview.outstanding_balance).toLocaleString('en-IN')}
        </Text>
        <Text style={styles.cardDescription}>
          Total customer credit balance
        </Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Total Credit</Text>
          <Text style={styles.statValue}>
            ₹{Number(overview.total_credit).toLocaleString('en-IN')}
          </Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Payments</Text>
          <Text style={styles.statValue}>
            ₹{Number(overview.total_payments).toLocaleString('en-IN')}
          </Text>
        </View>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('Customers')}>
            <Text style={styles.actionText}>Customers</Text>
          </TouchableOpacity>
          <Text style={styles.statValue}>
            {overview.active_customers}
          </Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Transactions</Text>
          <Text style={styles.statValue}>
            {overview.total_transactions}
          </Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Today's Summary</Text>

      <View style={styles.statCard}>
        <Text style={styles.statLabel}>Today's Credit</Text>
        <Text style={styles.statValue}>
          ₹{Number(today.credit).toLocaleString('en-IN')}
        </Text>

        <Text style={styles.statLabel}>Today's Payments</Text>
        <Text style={styles.statValue}>
          ₹{Number(today.payments).toLocaleString('en-IN')}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Quick Actions</Text>

      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('AddCustomer')}>
          <Text style={styles.actionText}>Add Customer</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionText}>Customers</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionText}>Transactions</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionText}>Reports</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  header: {
    backgroundColor: '#176B45',
    padding: 25,
    paddingTop: 40,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  appName: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
  },
  welcome: {
    color: '#D9F2E5',
    fontSize: 16,
    marginTop: 20,
  },
  shopName: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 5,
  },
  balanceCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 22,
    borderRadius: 15,
    elevation: 4,
  },
  cardLabel: {
    color: '#666666',
    fontSize: 16,
  },
  balance: {
    color: '#176B45',
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 12,
  },
  cardDescription: {
    color: '#888888',
    marginTop: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    marginHorizontal: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    margin: 8,
    padding: 18,
    borderRadius: 12,
    elevation: 2,
  },
  statLabel: {
    color: '#666666',
    fontSize: 14,
  },
  statValue: {
    color: '#222222',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    margin: 20,
    color: '#222222',
  },
  actionsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  actionButton: {
    backgroundColor: '#176B45',
    padding: 17,
    borderRadius: 10,
    marginBottom: 12,
    alignItems: 'center',
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HomeScreen;
