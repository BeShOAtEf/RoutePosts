import { useQuery } from "@tanstack/react-query";
import { Alert, Spinner } from "flowbite-react";
import { getPostComments } from "../../api/services";
import { getErrorMessage } from "../../api/client";
import { formatDate } from "../lib/FormatDate";

export default function Comments({ id }) {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["comments", id],
    queryFn: () => getPostComments(id),
  });

  if (isLoading) return <Spinner />;
  if (isError) return <Alert color="failure">{getErrorMessage(error)}</Alert>;

  const comments = data?.data?.comments || data?.comments || [];

  if (comments.length === 0) {
    return <p className="text-sm text-gray-500">No comments yet.</p>;
  }

  return (
    <div className="flex flex-col gap-3">
      {comments.map((comment) => (
        <div
          key={comment._id}
          className="flex gap-3 bg-gray-100 dark:bg-gray-700 rounded-lg p-3"
        >
          <img
            src={comment.commentCreator?.photo}
            alt={comment.commentCreator?.name}
            className="h-10 w-10 rounded-full object-cover"
            onError={(e) => (e.currentTarget.src = "/vite.svg")}
          />
          <div>
            <span className="font-semibold text-sm">{comment.commentCreator?.name}</span>
            <p className="text-xs text-gray-500">{formatDate(comment.createdAt)}</p>
            <p className="font-medium mt-1 break-words">{comment.content}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
