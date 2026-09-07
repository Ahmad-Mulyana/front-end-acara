import AuthLayout from "@/components/layouts/AuthLayout";
import Activation from "@/components/Views/Auth/Activation/Activation";
import environment from "@/config/environment";
import axios from "axios";

interface PropTypes {
  status: "success" | "failed";
}

const ActivationPage = (props: PropTypes) => {
  return (
    <AuthLayout title="Acara | Activation">
      <Activation {...props} />
    </AuthLayout>
  );
};

export async function getServerSideProps(context: { query: { code: string } }) {
  try {
    const result = await axios.post(`${environment.API_URL}/auth/activation`, {
      code: context.query.code,
    });
    if (result.data.data) {
      return {
        props: {
          status: "success",
        },
      };
    } else {
      return {
        props: {
          status: "failed",
        },
      };
    }
  } catch (error) {
    console.log("Activation Error Server-Side:", error);
    return {
      props: {
        status: "failed",
      },
    };
  }
}

export default ActivationPage;
