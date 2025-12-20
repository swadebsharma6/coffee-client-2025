import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router";
import Swal from "sweetalert2";
import axios from "axios";

const SignUp = () => {
  const { signUpUser } = useContext(AuthContext);

  const handleSignUp = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    const email = formData.get('email');
    const password = formData.get('password')


    // making a object form formData
    const userProfile = Object.fromEntries(formData.entries());

    //Signup user on firebase
    signUpUser(email, password)
      .then((result) => {
        const user = result.user;
        
        const profile = {
          ...userProfile,
          creationTime: user.metadata?.creationTime,
          lastSigninTime: user.metadata?.lastSignInTime
        }

        //Send dat to the Backend Server

        axios.post(`https://coffee-server-2025.vercel.app/users`, profile)
        .then(data =>{
          if(data.data.insertedId){
              Swal.fire({
                title: "User signup successful !",
                icon: "success",
                draggable: true,
                timer: 1500,
              });
          }
        })
        


        // fetch(`https://coffee-server-2025.vercel.app/users`, {
        //   method: "POST",
        //   headers: {
        //     "content-type": "application/json",
        //   },
        //   body: JSON.stringify(profile),
        // })
        //   .then((res) => res.json())
        //   .then((data) => {
        //     if (data.insertedId) {
        //       Swal.fire({
        //         title: "User signup successful !",
        //         icon: "success",
        //         draggable: true,
        //         timer: 1500,
        //       });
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
        <h2 className="text-3xl text-center p-4 font-bold">Sign Up Now!</h2>
        <form onSubmit={handleSignUp} className="card-body">
          <fieldset className="fieldset">
            <label className="label">Name</label>
            <input
              type="text"
              name="name"
              className="input"
              placeholder="Name"
            />

            <label className="label">Address</label>
            <input
              type="text"
              name="address"
              className="input"
              placeholder="Address"
            />
            <label className="label">Phone Number</label>
            <input
              type="number"
              name="phone"
              className="input"
              placeholder="Phone Number"
            />
            <label className="label">Photo</label>
            <input
              type="text"
              name="photo"
              className="input"
              placeholder="PhotoUrl"
            />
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
              Sign Up
            </button>
          </fieldset>
        </form>
        <p className="text-sm text-center pb-6 font-bold">
          Already have an Account? visit{" "}
          <Link className="text-primary" to={"/signin"}>
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
