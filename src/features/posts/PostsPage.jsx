import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { fetchPosts } from "../../utils/asynFns";
import Posts from "./Posts";

export default function PostsPage() {
  const [page, setPage] = useState(1);

  const { isPending, isError, error, data, isFetching, isPlaceholderData } =
    useQuery({
      queryKey: ["posts", page],
      queryFn: () => fetchPosts(page),
      placeholderData: keepPreviousData,
    });

  console.log("is placeholder data: ", isPlaceholderData);
  console.log("data: ", data);

  return (
    <div className="postsContainer">
      <h2>Browse Posts</h2>
      {isPending ? (
        <div>Loading...</div>
      ) : isError ? (
        <div>Error: {error.message}</div>
      ) : (
        <Posts data={data} />
      )}

      {isFetching ? <span>Loading...</span> : null}

      <div className="controls">
        <span>Current Page: {page}</span>
        <button
          onClick={() => setPage(data?.first || 1)}
          disabled={isPlaceholderData || page === data?.first || page === 1}
        >
          First Page
        </button>
        <button
          onClick={() => setPage((i) => i - 1)}
          disabled={isPlaceholderData || data?.prev === null || page === 1}
        >
          Previous Page
        </button>
        <button
          onClick={() => {
            if (!isPlaceholderData && data?.next !== null) {
              setPage((i) => i + 1);
            }
          }}
          disabled={isPlaceholderData || data?.next === null || page === 10}
        >
          Next Page
        </button>
        <button
          onClick={() => setPage(data?.last || 10)}
          disabled={isPlaceholderData || page === data?.last || page === 10}
        >
          Last Page
        </button>
      </div>
    </div>
  );
}
