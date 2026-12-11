import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { Alert, Button, Card, Label, Select, TextInput } from "flowbite-react";
import { HiInformationCircle } from "react-icons/hi";
import { signUp } from "../../api/services";
import { getErrorMessage } from "../../api/client";

export default function Register() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      username: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "male",
    },
  });

  const { mutate, isPending, isError, error, isSuccess } = useMutation({
    mutationFn: signUp,
    onSuccess: () => {
      setTimeout(() => navigate("/login"), 1200);
    },
  });

  const fieldError = (name) =>
    errors[name] && <p className="text-sm text-red-600 mt-1">{errors[name].message}</p>;

  return (
    <Card className="max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-bold text-gray-900">Create account</h1>
      <form onSubmit={handleSubmit((data) => mutate(data))} className="flex flex-col gap-4">
        <div>
          <Label htmlFor="name">Name</Label>
          <TextInput id="name" {...register("name", { required: "Name is required" })} />
          {fieldError("name")}
        </div>

        <div>
          <Label htmlFor="username">Username</Label>
          <TextInput
            id="username"
            {...register("username", {
              required: "Username is required",
              pattern: {
                value: /^[a-zA-Z0-9_]{3,30}$/,
                message: "3-30 chars: letters, numbers and _ only",
              },
            })}
          />
          {fieldError("username")}
        </div>

        <div>
          <Label htmlFor="reg-email">Email</Label>
          <TextInput
            id="reg-email"
            type="email"
            {...register("email", { required: "Email is required" })}
          />
          {fieldError("email")}
        </div>

        <div>
          <Label htmlFor="reg-password">Password</Label>
          <TextInput
            id="reg-password"
            type="password"
            {...register("password", {
              required: "Password is required",
              minLength: { value: 8, message: "At least 8 characters" },
            })}
          />
          {fieldError("password")}
        </div>

        <div>
          <Label htmlFor="rePassword">Confirm password</Label>
          <TextInput
            id="rePassword"
            type="password"
            {...register("rePassword", {
              required: "Please confirm your password",
              validate: (v) => v === getValues("password") || "Passwords do not match",
            })}
          />
          {fieldError("rePassword")}
        </div>

        <div>
          <Label htmlFor="dateOfBirth">Date of birth</Label>
          <TextInput
            id="dateOfBirth"
            type="date"
            {...register("dateOfBirth", { required: "Date of birth is required" })}
          />
          {fieldError("dateOfBirth")}
        </div>

        <div>
          <Label htmlFor="gender">Gender</Label>
          <Select id="gender" {...register("gender")}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </Select>
        </div>

        {isError && (
          <Alert color="failure" icon={HiInformationCircle}>
            {getErrorMessage(error)}
          </Alert>
        )}
        {isSuccess && <Alert color="success">Account created! Redirecting to login...</Alert>}

        <Button type="submit" disabled={isPending}>
          {isPending ? "Creating..." : "Register"}
        </Button>

        <p className="text-sm text-gray-500 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-cyan-700 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </Card>
  );
}
