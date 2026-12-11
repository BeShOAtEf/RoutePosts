import { useContext } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { Alert, Button, Card, Label, TextInput } from "flowbite-react";
import { HiInformationCircle } from "react-icons/hi";
import { signIn } from "../../api/services";
import { getErrorMessage } from "../../api/client";
import { AuthContext } from "../../Context/AuthContext";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: { email: "", password: "" } });

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: signIn,
    onSuccess: (res) => {
      const token = res?.data?.token || res?.token;
      const user = res?.data?.user || res?.user;
      login(token, user);
      navigate("/");
    },
  });

  return (
    <Card className="max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-bold text-gray-900">Login</h1>
      <form onSubmit={handleSubmit((data) => mutate(data))} className="flex flex-col gap-4">
        <div>
          <Label htmlFor="email">Email</Label>
          <TextInput
            id="email"
            type="email"
            placeholder="name@example.com"
            color={errors.email ? "failure" : "gray"}
            {...register("email", { required: "Email is required" })}
          />
          {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <Label htmlFor="password">Password</Label>
          <TextInput
            id="password"
            type="password"
            color={errors.password ? "failure" : "gray"}
            {...register("password", { required: "Password is required" })}
          />
          {errors.password && (
            <p className="text-sm text-red-600 mt-1">{errors.password.message}</p>
          )}
        </div>

        {isError && (
          <Alert color="failure" icon={HiInformationCircle}>
            {getErrorMessage(error)}
          </Alert>
        )}

        <Button type="submit" disabled={isPending}>
          {isPending ? "Logging in..." : "Login"}
        </Button>

        <p className="text-sm text-gray-500 text-center">
          Don't have an account?{" "}
          <Link to="/register" className="text-cyan-700 hover:underline">
            Register
          </Link>
        </p>
      </form>
    </Card>
  );
}
