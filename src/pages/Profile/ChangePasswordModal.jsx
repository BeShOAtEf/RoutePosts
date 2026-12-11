import { useContext } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import {
  Alert,
  Button,
  Label,
  Modal,
  ModalBody,
  ModalHeader,
  TextInput,
} from "flowbite-react";
import { HiInformationCircle } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import { changePassword } from "../../api/services";
import { getErrorMessage } from "../../api/client";
import { AuthContext } from "../../Context/AuthContext";

export default function ChangePasswordModal({ openModal, setOpenModal }) {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: { password: "", newPassword: "" } });

  const { mutate, isPending, isError, error, isSuccess } = useMutation({
    mutationFn: changePassword,
    onSuccess: (res) => {
      // the API may return a fresh token after the password changes
      const newToken = res?.data?.token || res?.token;
      if (newToken) login(newToken);
      setTimeout(() => {
        setOpenModal(false);
        if (!newToken) navigate("/login");
      }, 1000);
    },
  });

  return (
    <Modal show={openModal} size="md" onClose={() => setOpenModal(false)}>
      <ModalHeader>Change Password</ModalHeader>
      <ModalBody>
        <form onSubmit={handleSubmit((data) => mutate(data))} className="flex flex-col gap-4">
          <div>
            <Label htmlFor="old-password">Current password</Label>
            <TextInput
              id="old-password"
              type="password"
              {...register("password", { required: "Current password is required" })}
            />
            {errors.password && (
              <p className="text-sm text-red-600 mt-1">{errors.password.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="new-password">New password</Label>
            <TextInput
              id="new-password"
              type="password"
              {...register("newPassword", {
                required: "New password is required",
                minLength: { value: 8, message: "At least 8 characters" },
              })}
            />
            {errors.newPassword && (
              <p className="text-sm text-red-600 mt-1">{errors.newPassword.message}</p>
            )}
          </div>

          {isError && (
            <Alert color="failure" icon={HiInformationCircle}>
              {getErrorMessage(error)}
            </Alert>
          )}
          {isSuccess && <Alert color="success">Password changed successfully</Alert>}

          <Button type="submit" disabled={isPending}>
            {isPending ? "Saving..." : "Change Password"}
          </Button>
        </form>
      </ModalBody>
    </Modal>
  );
}
