import CustomButton from "@/component/ui/custom-button";
import { signIn } from "@/auth";
import { Metadata } from "next";
import { FaG } from "react-icons/fa6";

export const metadata: Metadata = {
  title: "Sign In",
};

const SignInPage = () => {
  return (
    <div className="min-h-screen flex items-center">
      <div className="bg-white w-96 mx-auto rounded-sm shadow-sm p-8">
        <h1 className="text-4xl font-bold mb-1">Sign In</h1>
        <p className="font-medium mb-5 text-gray-500">
          Sign In to your account
        </p>
        <div className="py-4 text-center">
          <form
            action={async () => {
              "use server";
              await signIn("google", { redirectTo: "/" });
            }}
          >
            <CustomButton
              label="Sign In With Google"
              type="submit"
              className="w-full"
              icon={<FaG className="size-6"></FaG>}
            />
            
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
