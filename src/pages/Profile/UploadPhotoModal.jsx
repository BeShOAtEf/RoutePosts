import { useContext, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Alert, Button, FileInput, Label, Modal, ModalBody, ModalHeader } from "flowbite-react";
import { HiInformationCircle } from "react-icons/hi";
import { uploadPhoto } from "../../api/services";
import { getErrorMessage } from "../../api/client";
import { AuthContext } from "../../Context/AuthContext";

export default function UploadPhotoModal({ openModal, setOpenModal }) {
  const queryClient = useQueryClient();
  const { userData, updateUser } = useContext(AuthContext);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: () => uploadPhoto(file),
    onSuccess: (res) => {
      const photo = res?.data?.photo || res?.data?.user?.photo;
      if (photo) updateUser({ ...userData, photo });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      setOpenModal(false);
    },
  });

  function handleChange(e) {
    const selected = e.target.files?.[0] || null;
    setFile(selected);
    setPreview(selected ? URL.createObjectURL(selected) : null);
  }

  return (
    <Modal show={openModal} size="md" onClose={() => setOpenModal(false)}>
      <ModalHeader>Upload Photo</ModalHeader>
      <ModalBody>
        <div className="flex flex-col gap-4">
          <div>
            <Label htmlFor="photo">Choose a photo</Label>
            <FileInput id="photo" accept="image/*" onChange={handleChange} />
          </div>

          {preview && (
            <img
              src={preview}
              alt="preview"
              className="mx-auto h-32 w-32 rounded-full object-cover"
            />
          )}

          {isError && (
            <Alert color="failure" icon={HiInformationCircle}>
              {getErrorMessage(error)}
            </Alert>
          )}

          <Button onClick={() => mutate()} disabled={!file || isPending}>
            {isPending ? "Uploading..." : "Upload"}
          </Button>
        </div>
      </ModalBody>
    </Modal>
  );
}
