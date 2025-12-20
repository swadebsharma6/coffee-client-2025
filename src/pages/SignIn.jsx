import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router";
import Swal from "sweetalert2";
import axios from "axios";

const SignIn = () => {
  const { signInUser } = useContext(AuthContext);

  const handleSignUp = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    //Signup user on firebase
    signInUser(email, password)
      .then((result) => {
        const user = result.user;
        const signinInfo = {
          email,
          lastSignInTime: user?.metadata?.lastSignInTime,
        };
        //update last signin to the database

        // Using Axios
        axios.patch(`https://coffee-server-2025.vercel.app/users`, signinInfo)
        .then(data =>{
          if(data.data.modifiedCount){
            Swal.fire({
                position: "top",
                icon: "success",
                title: "User Signin Successfully",
                showConfirmButton: false,
                timer: 1500,
              });
          }
        })
        // fetch(`https://coffee-server-2025.vercel.app/users`, {
        //   method: "PATCH",
        //   headers: {
        //     "content-type": "application/json",
        //   },
        //   body: JSON.stringify(signinInfo),
        // })
        //   .then((res) => res.json())
        //   .then((data) => {
        //     if (data.modifiedCount) {
        //       Swal.fire({
        //         position: "top",
        //         icon: "success",
        //         title: "User Signin Successfully",
        //         showConfirmButton: false,
        //         timer: 1500,
        //       });

        //       // 
        //       form.reset();
        //     }
        //   });
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="card bg-base-100 w-full mx-auto max-w-sm shrink-0 shadow-2xl">
        <h2 className="text-3xl text-center p-4 font-bold">Signin Now!</h2>
        <form onSubmit={handleSignUp} className="card-body">
          <fieldset className="fieldset">
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input"
              placeholder="Email"
            />
            <label className="label">Password</label>
            <input
              type="password"
              name="password"
              className="input"
              placeholder="Password"
            />
            <button type="submit" className="btn btn-neutral mt-4">
              Sign In
            </button>
          </fieldset>
        </form>
        <p className="text-sm text-center pb-6 font-bold">
          New to this website? visit{" "}
          <Link className="text-primary" to={"/signup"}>
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignIn;
