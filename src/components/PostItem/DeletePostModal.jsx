import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Alert, Button, Modal, ModalBody, ModalHeader } from "flowbite-react";
import { HiInformationCircle, HiOutlineExclamationCircle } from "react-icons/hi";
import { deletePost } from "../../api/services";
import { getErrorMessage } from "../../api/client";

export default function DeletePostModal({ openModal, setOpenModal, postId, onDeleted }) {
  const queryClient = useQueryClient();

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: () => deletePost(postId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      setOpenModal(false);
      onDeleted?.();
    },
  });

  return (
    <Modal show={openModal} size="md" onClose={() => setOpenModal(false)} popup>
      <ModalHeader />
      <ModalBody>
        <div className="text-center">
          <HiOutlineExclamationCircle className="mx-auto mb-4 h-14 w-14 text-gray-400" />
          <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
            Are you sure you want to delete this post?
          </h3>

          {isError && (
            <Alert color="failure" icon={HiInformationCircle} className="mb-4 text-left">
              {getErrorMessage(error)}
            </Alert>
          )}

          <div className="flex justify-center gap-4">
            <Button color="red" onClick={() => mutate()} disabled={isPending}>
              {isPending ? "Deleting..." : "Yes, delete"}
            </Button>
            <Button color="gray" onClick={() => setOpenModal(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
}
