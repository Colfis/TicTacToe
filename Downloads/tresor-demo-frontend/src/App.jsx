import './App.css';
import {gql, useLazyQuery} from "@apollo/client";
import OverflowCard from "./card.jsx";
import Grid from '@mui/joy/Grid';


//Album Query
const GET_ALBUM = gql`
    query SEARCH($text : String!) {
        media {
            search(text: $text) {
                ...AlbumList
            }
        }
    }

    fragment AlbumList on AlbumList {
        totalCount
        edges {
            node {
                ...Album
            }
        }
    }

    fragment Album on AlbumInterface {
        userId
        albumId
        status {
            status
        }
        thumbnail {
            src
            fsk
        }
    }

`;


const GET_SUGGESTS = gql`
    query SEARCH ($search_txt: String!){
        media {
            searchSuggests(partialText: $search_txt)
        }
    }
`;


//Albums Functional Component
export function Albums() {
    const [getResult, {loading: loadingAlbum, data: albumData, error}] = useLazyQuery(GET_ALBUM, {
        fetchPolicy: "no-cache"
    });
    const [getSuggest, {loading: loadingSuggest, data: suggestData}] = useLazyQuery(GET_SUGGESTS);

    const handleSubmit = (e) => {
        e.preventDefault();
        const queryStr = document.getElementById("queryString").value;
        getResult({variables: {text: queryStr}});
    };

    const handleChange = (e) => {
        getSuggest({variables: {search_txt: e.target.value}});
    }

    const suggestions = suggestData?.media?.searchSuggests || []

    // Extract albums
    const albumEdges = albumData?.media?.search?.edges || [];

    return (
        <>
            <h1 id="title">Tresor Frontend Demo</h1>
            <form onSubmit={handleSubmit}>
                <div className="JWT">
                    <input
                        id="JWToken"
                        type="text"
                        placeholder="Enter JWT Token Here"
                    />
                </div>
                <div className="textQuery">
                    <input
                        autoComplete="off"
                        list="AlbumChoice"
                        id="queryString"
                        type="text"
                        name="album-choice"
                        placeholder="Enter Search Text here"
                        required
                        onChange={(e) => handleChange(e)}
                    />
                    <datalist id="AlbumChoice">
                        {suggestData &&
                            suggestions.map((item, index) => (
                                <option key={index} value={item}></option>
                            ))
                        }
                    </datalist>
                </div>
                <div className="dropdown">

                </div>
                <div className="Submit">
                    <input id="submit" type="submit" value="Submit"/>
                </div>
            </form>

            {loadingAlbum && <p>Loading ...</p>}
            {error && <p>{error}</p>}
            <div className="album-list">
                <Grid container spacing={3}>
                    {albumEdges.map(({node}) => {
                        const albumId = node.albumId;
                        const fsk = node?.thumbnail?.fsk.toUpperCase() || "";
                        const src = node.thumbnail ? node.thumbnail.src : "";
                        const UID = node?.userId || "";
                        return (
                            <Grid item key={albumId} xs={4} sm={4} md={2}>
                                <OverflowCard key={albumId} link={src} title={`UID:${UID} AID:${albumId} ${fsk}`}/>
                            </Grid>
                        );
                    })}
                </Grid>
            </div>
        </>
    );
}
