import {gql, useLazyQuery} from "@apollo/client";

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
    /*const [getAlbums, {loading, error, data}] = useLazyQuery(GET_ALBUM);
    if (loading) return <p>Loading ...</p>;
    if (error) return `Error! ${error.message}`

     */
};
*/
export default Albums;
