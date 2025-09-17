// Simple data structure for a user
export interface UserData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  address: {
    street: string;
    city: string;
    state: string;
    postCode: string;
    country: string;
  };
  phone: string;
}

// Function to generate a new user with a unique email and a valid Swiss address
export const generateNewUser = (): UserData => {
  const timestamp = Date.now();
  return {
    firstName: 'Test',
    lastName: 'User',
    email: `testuser-${timestamp}@example.com`,
    password: `Password${timestamp}!`,
    address: {
      street: 'Bahnhofstrasse 1',
      city: 'Zürich',
      state: 'Zürich',
      postCode: '8001',
      country: 'Switzerland',
    },
    phone: '445551234',
  };
};

// Static user for testing login and duplicate registration
export const existingUser = {
  email: 'roni_cost@example.com',
  password: 'roni_cost3@example.com',
};