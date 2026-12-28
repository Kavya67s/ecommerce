import CommonForm from "@/components/common/form";
import { useToast } from "@/components/ui/use-toast";
import { loginFormControls } from "@/config";
import { loginUser } from "@/store/auth-slice";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";

const initialState = {
  email: "",
  password: "",
};

function AuthLogin() {
  const [formData, setFormData] = useState(initialState);
  const dispatch = useDispatch();
  const { toast } = useToast();

  // Public demo accounts that exist in the live demo's sample database
  const demoAccounts = [
    { label: "Try as a shopper", email: "user@demo.com", password: "demo1234" },
    { label: "Try as an admin", email: "admin@demo.com", password: "demo1234" },
  ];

  function login(credentials) {
    dispatch(loginUser(credentials)).then((data) => {
      if (data?.payload?.success) {
        toast({
          title: data?.payload?.message,
        });
      } else {
        toast({
          title: data?.payload?.message,
          variant: "destructive",
        });
      }
    });
  }

  function onSubmit(event) {
    event.preventDefault();
    login(formData);
  }

  return (
    <div className="mx-auto w-full max-w-md space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Sign in to your account
        </h1>
        <p className="mt-2">
          Don't have an account
          <Link
            className="font-medium ml-2 text-primary hover:underline"
            to="/auth/register"
          >
            Register
          </Link>
        </p>
      </div>
      <CommonForm
        formControls={loginFormControls}
        buttonText={"Sign In"}
        formData={formData}
        setFormData={setFormData}
        onSubmit={onSubmit}
      />
      <div className="rounded-md border p-4 text-sm space-y-3">
        <p className="text-muted-foreground">
          Live demo: sign in with a demo account, no sign-up needed.
        </p>
        <div className="flex gap-3">
          {demoAccounts.map((account) => (
            <button
              key={account.email}
              type="button"
              onClick={() => login(account)}
              className="flex-1 rounded-md border px-3 py-2 font-medium hover:bg-muted"
            >
              {account.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">
          user@demo.com or admin@demo.com, password demo1234
        </p>
      </div>
    </div>
  );
}

export default AuthLogin;
