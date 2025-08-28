
import { createRoot } from 'react-dom/client'
import {Albums} from "./App.jsx";
import './index.css'
import {ApolloClient, ApolloProvider, createHttpLink, InMemoryCache} from "@apollo/client";
import Token from "./assets/token.json";
import {setContext} from '@apollo/client/link/context/index.js';

const httpLink = createHttpLink({
    uri: 'https://tresor.services.vxmodels.com/graphql',
});

const authLink = setContext((_, { headers }) => {
    const token = Token.token === "" ? document.getElementById("JWToken").value : Token.token;
    return {
        headers: {
            ...headers,
            authorization: token ? `Bearer ${token}` : "",
        }
    }
});

const client = new ApolloClient({
    link: authLink.concat(httpLink),
    cache: new InMemoryCache(),
});


createRoot(document.getElementById('root')).render(
    <ApolloProvider client={client}>
        <Albums />
    </ApolloProvider>
);
