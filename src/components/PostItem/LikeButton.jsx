import { useContext } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { toggleLike } from "../../api/services";
import { AuthContext } from "../../Context/AuthContext";

export default function LikeButton({ post }) {
  const queryClient = useQueryClient();
  const { userData } = useContext(AuthContext);

  const likes = Array.isArray(post.likes) ? post.likes : [];
  const likesCount = post.likesCount ?? likes.length ?? 0;
  const liked =
    post.isLiked ??
    likes.some((l) => (typeof l === "string" ? l : l?._id) === userData?._id);

  const { mutate, isPending } = useMutation({
    mutationFn: () => toggleLike(post._id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["post", post._id] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });

  return (
    <button
      type="button"
      onClick={() => mutate()}
      disabled={isPending}
      className="flex items-center gap-2 cursor-pointer disabled:opacity-50"
    >
      {liked ? <FaHeart fontSize="20" className="text-red-600" /> : <FaRegHeart fontSize="20" />}
      <span>{likesCount}</span>
    </button>
  );
}
