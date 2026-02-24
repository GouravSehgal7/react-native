// apolloClient.js
import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {gettoken} from '../utils/auth'
// Create an HTTP link to your GraphQL server
const httpLink = createHttpLink({
  uri: 'http://192.168.169.22:3000/graphql', // Replace with your actual server address
});

// Set the authentication and Content-Type headers
const authLink = setContext(async (_, { headers }) => {
  const token = await gettoken();

  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : '',
      'Content-Type': 'application/json',
    },
  };
});

// Create the Apollo Client instance
const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});

export default client;
