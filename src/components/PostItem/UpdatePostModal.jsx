import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Alert,
  Button,
  FileInput,
  Label,
  Modal,
  ModalBody,
  ModalHeader,
  Textarea,
} from "flowbite-react";
import { useForm } from "react-hook-form";
import { HiInformationCircle } from "react-icons/hi";
import { updatePost } from "../../api/services";
import { getErrorMessage } from "../../api/client";

export default function UpdatePostModal({ openModal, setOpenModal, post }) {
  const queryClient = useQueryClient();
  const { register, handleSubmit } = useForm({
    defaultValues: { body: post.body || "" },
  });

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: (data) => updatePost({ id: post._id, body: data.body, image: data.image?.[0] }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      queryClient.invalidateQueries({ queryKey: ["post", post._id] });
      setOpenModal(false);
    },
  });

  return (
    <Modal show={openModal} onClose={() => setOpenModal(false)}>
      <ModalHeader>Update Post</ModalHeader>
      <ModalBody>
        <form onSubmit={handleSubmit((data) => mutate(data))} className="flex flex-col gap-3">
          <div>
            <Label htmlFor="update-body">Post text</Label>
            <Textarea id="update-body" rows={4} {...register("body", { required: true })} />
          </div>

          {post.image && (
            <img src={post.image} alt="current" className="rounded-lg max-h-48 object-cover" />
          )}

          <div>
            <Label htmlFor="update-image">Change image (optional)</Label>
            <FileInput id="update-image" accept="image/*" {...register("image")} />
          </div>

          {isError && (
            <Alert color="failure" icon={HiInformationCircle}>
              {getErrorMessage(error)}
            </Alert>
          )}

          <div className="flex justify-end gap-2">
            <Button color="gray" onClick={() => setOpenModal(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Saving..." : "Save"}
            </Button>
          </div>
        </form>
      </ModalBody>
    </Modal>
  );
}
