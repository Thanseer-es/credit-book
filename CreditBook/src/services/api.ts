
import {getAccessToken} from './authStorage';
export const API_BASE_URL = 'http://127.0.0.1:8000/api';

export const loginUser = async (
  phone: string,
  password: string,
) => {
  const response = await fetch(`${API_BASE_URL}/auth/login/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      phone,
      password,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || 'Login failed. Please check your credentials.',
    );
  }

  return data;
};


export const getDashboard = async () => {
  const token = await getAccessToken();

  const response = await fetch(
    `${API_BASE_URL}/reports/dashboard/`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    },
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to load dashboard');
  }

  return data;
};


export const getCustomers = async () => {
  const token = await getAccessToken();

  const response = await fetch(`${API_BASE_URL}/customers/`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to load customers');
  }

  return Array.isArray(data) ? data : data.results || [];
};


export const addCustomer = async (
  name: string,
  phone: string,
  address: string,
) => {
  const token = await getAccessToken();

  const response = await fetch(`${API_BASE_URL}/customers/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      name,
      phone,
      address,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || JSON.stringify(data.errors || data),
    );
  }

  return data;
};


export const getCustomerBalance = async (customerId: string) => {
  const token = await getAccessToken();

  const response = await fetch(
    `${API_BASE_URL}/transactions/balance/${customerId}/`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    },
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to load customer balance');
  }

  return data;
};


export const updateCustomer = async (
  customerId: string,
  name: string,
  phone: string,
  address: string,
) => {
  const token = await getAccessToken();

  const response = await fetch(
    `${API_BASE_URL}/customers/${customerId}/`,
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name,
        phone,
        address,
      }),
    },
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || JSON.stringify(data.errors || data),
    );
  }

  return data;
};


export const deleteCustomer = async (customerId: string) => {
  const token = await getAccessToken();

  const response = await fetch(
    `${API_BASE_URL}/customers/${customerId}/`,
    {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    },
  );

  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.message || 'Failed to delete customer');
  }

  return true;
};


const generateUUID = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, character => {
        const random = Math.random() * 16 | 0;
        const value = character === 'x' ? random : (random & 0x3 | 0x8);

        return value.toString(16);
    });
};

export const addTransaction = async (
    customerId: string,
    transactionType: string,
    amount: string,
    description: string,
) => {
    const token = await getAccessToken();

    const clientTransactionId = generateUUID();

    const response = await fetch(`${API_BASE_URL}/transactions/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
            customer: customerId,
            transaction_type: transactionType,
            amount: amount,
            description: description.trim(),
            client_transaction_id: clientTransactionId,
        }),
    });

    const data = await response.json();

    if (!response.ok) {
        const errorMessage =
            data.detail ||
            data.amount?.[0] ||
            data.customer?.[0] ||
            'Failed to save transaction';

        throw new Error(errorMessage);
    }

    return data;
};
