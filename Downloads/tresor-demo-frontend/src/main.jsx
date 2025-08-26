import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Albums from "./query.jsx";
import './index.css'
import App from './App.jsx'
import {ApolloClient, ApolloProvider, createHttpLink, InMemoryCache} from "@apollo/client";
import Token from "./assets/token.json";
import {setContext} from "@apollo/client/link/context/index.js";

const httpLink = createHttpLink({
    uri: 'https://tresor.services.vxmodels.com/graphql',
});

const authLink = setContext((_, { headers }) => {
    const token = Token === 0 ? document.getElementById("JWToken").value : Token.token;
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
        <App />
        <Albums />
    </ApolloProvider>
);
