import { useQuery } from "@tanstack/react-query";
import { Alert, Spinner } from "flowbite-react";
import { HiInformationCircle } from "react-icons/hi";
import { getAllPosts } from "../../api/services";
import { getErrorMessage } from "../../api/client";
import CreatePost from "../../components/PostItem/CreatePost";
import PostItem from "../../components/PostItem/PostItem";

export default function Home() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["posts"],
    queryFn: getAllPosts,
  });

  const posts = data?.data?.posts || data?.posts || [];

  return (
    <>
      <CreatePost />

      {isLoading && (
        <div className="flex justify-center mt-8">
          <Spinner size="xl" />
        </div>
      )}

      {isError && (
        <Alert color="failure" icon={HiInformationCircle} className="mt-3 max-w-2xl mx-auto">
          {getErrorMessage(error)}
        </Alert>
      )}

      {!isLoading && !isError && posts.length === 0 && (
        <p className="text-center text-gray-500 mt-8">No posts yet.</p>
      )}

      {posts.map((post) => (
        <PostItem post={post} key={post._id} />
      ))}
    </>
  );
}
