import Token from './assets/token.json';
import './App.css'
import {ApolloClient, InMemoryCache, ApolloProvider, gql, createHttpLink} from '@apollo/client';
import { setContext } from "@apollo/client/link/context/index.js";

const httpLink = createHttpLink({
    uri: 'https://tresor.services.vxmodels.com/graphql',
});

const authLink = setContext((_, { headers }) => {
    console.log(Token.token);
    const token = Token === 0 ? document.getElementById("JWToken").value : Token.token;
    //const token = "eyJ0eXAiOiJKV1QiLCJ0IjoiYSIsImFsZyI6IkVkRFNBIn0.eyJqdGkiOiIwMjZiZmY5YzkzODE5YzNjZmU4YTJhOGY3ZjA0YWYyYSIsInVzZXIiOnsidXNlcklkIjoiMTgwNDg5OCIsInVzZXJuYW1lIjoicHVzMDAxIiwic2NvcGUiOiJ2eG1vZGVscyIsInJvbGVzIjpbIlZYX1VTRVIiLCJWWF9VU0VSX0lOVEVSTkFMX0FDQ09VTlQiLCJWWF9VU0VSX1ZYTU9ERUxTIl0sImxhbmciOiJkZSJ9LCJpYXQiOjE3NTU3NjgwOTYsImV4cCI6MTc1NjAyNzI5Nn0.DrPmGcZOHX41EzKFNEZ8eU27gZuVgvw92-5L3KxSglIkAzIC3ITgVBWbxYUMrVzDsOMU89Jh2WPcwL4-MhftDw";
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

// const client = ...

client.query({
    query: gql`
        query SEARCH {
            media {
                # searchSuggests(partialText: "son")
                search(text: "sommer") {
                    totalCount
                    edges {
                        cursor
                        node {
                            __typename
                            albumId
                            #previewPicture {
                            #  image {
                            #    src
                            #  }
                            #}
                        }
                    }
                    pageInfo {
                        hasNextPage
                    }
                }
            }
        }
    `,
})
.then((result) => console.log(result));

function App() {
  return (
    <>
      <h1 id="title">Tresor Frontend Demo</h1>
        <form>
            <div className="JWT">
                <input id="JWToken" type="text" placeholder="Enter JWT Token Here" required/>
            </div>
            <div className="textQuery">
                <input id="queryString" type="text" placeholder="Enter Search Text here" required/>
            </div>
            <div className="Submit">
                <input type="submit"   value="Submit" />
            </div>
        </form>
    </>
  )
}

export default App