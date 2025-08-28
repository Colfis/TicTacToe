import React, {useState} from 'react';
import './App.css';
import {gql, useLazyQuery} from "@apollo/client";
import OverflowCard from "./card.jsx";
import Grid from '@mui/joy/Grid';


//Album Query
const GET_ALBUM = gql`
    query SEARCH($search_txt: String!) {
        media {
            search(text: $search_txt) {
                edges {
                    node {
                        __typename
                        albumId
                        previewPicture {
                            image {
                                src
                            }
                        }
                    }
                }
            }
        }
    }
`;

//Albums Functional Component
export function Albums() {
    const [queryText, setQueryText] = useState("");
    const [getResult, {loading, data}] = useLazyQuery(GET_ALBUM);

    const handleSubmit = (e) => {
        e.preventDefault();
        getResult({variables: {search_txt: queryText}}).catch(console.error);
    };

    // Extract albums
    const albumEdges = data?.media?.search?.edges || [];

    return (
        <>
            <h1 id="title">Tresor Frontend Demo</h1>
            <form onSubmit={handleSubmit}>
                <div className="JWT">
                    <input id="JWToken" type="text" placeholder="Enter JWT Token Here"/>
                </div>
                <div className="textQuery">
                    <input
                        id="queryString"
                        type="text"
                        placeholder="Enter Search Text here"
                        required
                        value={queryText}
                        onChange={(e) => setQueryText(e.target.value)}
                    />
                </div>
                <div className="Submit">
                    <input type="submit" value="Submit"/>
                </div>
            </form>

            {loading && <p>Loading ...</p>}

            <div className="album-list">
                <Grid container>
                    {albumEdges.map(({node}) => {
                        const src = node?.previewPicture?.image?.src;
                        if (!src) return null;
                        return (
                            <Grid Item xs={3} sm={3}>
                                <OverflowCard key={node.albumId} link={src} title={node.albumId}/>
                            </Grid>
                        );
                    })}
                </Grid>
            </div>
        </>
    );
}
