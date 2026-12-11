import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Alert, Button, Card, FileInput, Label, Textarea } from "flowbite-react";
import { useForm } from "react-hook-form";
import { HiInformationCircle } from "react-icons/hi";
import { createPost } from "../../api/services";
import { getErrorMessage } from "../../api/client";

export default function CreatePost() {
  const queryClient = useQueryClient();
  const [preview, setPreview] = useState(null);
  const { register, handleSubmit, reset } = useForm({
    defaultValues: { body: "", image: null },
  });

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: (data) => createPost({ body: data.body, image: data.image?.[0] }),
    onSuccess: () => {
      reset();
      setPreview(null);
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });

  return (
    <Card className="max-w-2xl mx-auto mt-5">
      <form onSubmit={handleSubmit((data) => mutate(data))} className="flex flex-col gap-3">
        <div>
          <Label htmlFor="body">What's on your mind?</Label>
          <Textarea
            id="body"
            rows={3}
            placeholder="Write something..."
            {...register("body", { required: true })}
          />
        </div>

        <div>
          <Label htmlFor="image">Image (optional)</Label>
          <FileInput
            id="image"
            accept="image/*"
            {...register("image", {
              onChange: (e) => {
                const file = e.target.files?.[0];
                setPreview(file ? URL.createObjectURL(file) : null);
              },
            })}
          />
          {preview && (
            <img src={preview} alt="preview" className="mt-3 rounded-lg max-h-60 object-cover" />
          )}
        </div>

        {isError && (
          <Alert color="failure" icon={HiInformationCircle}>
            {getErrorMessage(error)}
          </Alert>
        )}

        <Button type="submit" disabled={isPending}>
          {isPending ? "Posting..." : "Create Post"}
        </Button>
      </form>
    </Card>
  );
}
