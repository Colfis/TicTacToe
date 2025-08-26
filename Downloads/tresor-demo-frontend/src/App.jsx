import React from 'react';
import './App.css'
import {gql, useLazyQuery} from "@apollo/client";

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
                <input type="submit" value="Submit" />
            </div>
        </form>
    </>
  )
}

const GET_ALBUM = gql`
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
                        previewPicture {
                            image {
                                src
                            }
                        }
                    }
                }
                pageInfo {
                    hasNextPage
                }
            }
        }
    }`;

const Albums = () => {

    console.log("Hi");
    const [getAlbums, {loading, error, data}] = useLazyQuery(GET_ALBUM);
    if (loading) return <p>Loading ...</p>;
    if (error) return `Error! ${error.message}`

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
                    <input type="submit" value="Submit" />
                </div>
            </form>
        </>)
};

export default Albums;