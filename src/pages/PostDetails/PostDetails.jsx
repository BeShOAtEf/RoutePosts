import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { Alert, Spinner } from "flowbite-react";
import { HiInformationCircle } from "react-icons/hi";
import { getSinglePost } from "../../api/services";
import { getErrorMessage } from "../../api/client";
import PostItem from "../../components/PostItem/PostItem";

export default function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["post", id],
    queryFn: () => getSinglePost(id),
  });

  if (isLoading) {
    return (
      <div className="flex justify-center mt-8">
        <Spinner size="xl" />
      </div>
    );
  }

  if (isError) {
    return (
      <Alert color="failure" icon={HiInformationCircle} className="mt-3 max-w-2xl mx-auto">
        {getErrorMessage(error)}
      </Alert>
    );
  }

  const post = data?.data?.post || data?.post;
  if (!post) return <p className="text-center mt-8 text-gray-500">Post not found</p>;

  // after deleting from the details page, go back home
  return <PostItem post={post} onDeleted={() => navigate("/")} />;
}
