import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button, Label, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import { createComment } from "../../api/services";

export default function CreateComment({ post }) {
  const queryClient = useQueryClient();
  const { register, handleSubmit, reset } = useForm({ defaultValues: { content: "" } });

  const { mutate, isPending } = useMutation({
    mutationFn: (data) => createComment({ postId: post, content: data.content }),
    onSuccess: () => {
      reset();
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["post", post] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      queryClient.invalidateQueries({ queryKey: ["comments", post] });
    },
    onError: (err) => console.log(err),
  });

  return (
    <form onSubmit={handleSubmit((data) => mutate(data))}>
      <div className="mb-2">
        <Label htmlFor={`comment-${post}`}>Your Comment</Label>
      </div>
      <TextInput
        id={`comment-${post}`}
        {...register("content", { required: true })}
        type="text"
        placeholder="Leave your Comment"
        className="mb-3"
        shadow
      />
      <Button type="submit" disabled={isPending}>
        {isPending ? "Posting..." : "Add Comment"}
      </Button>
    </form>
  );
}
