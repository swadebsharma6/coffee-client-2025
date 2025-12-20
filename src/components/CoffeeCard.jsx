import { Link } from "react-router";
import Swal from "sweetalert2";

const CoffeeCard = ({ coffee, setCoffees, coffees }) => {
  const { _id, photo, name, category, price } = coffee;

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        // Send to Sever
        fetch(`https://coffee-server-2025.vercel.app/coffees/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success",
              });
              
              // Remove the Coffee from the state
              const remainingCoffees = coffees.filter(coffee => coffee._id !== id);
              setCoffees(remainingCoffees)

            }
          });
      }
    });
  };

  return (
    <div className="card card-side bg-base-100 shadow-sm border-2 p-4">
      <figure>
        <img className="w-full" src={photo} alt="Movie" />
      </figure>
      <div className="flex w-full justify-around items-center">
        <div>
          <h2 className="font-semibold">Name: {name}</h2>
          <p className="font-semibold">Category: {category}</p>
          <p className="font-semibold">Price: {price} taka</p>
        </div>
        <div className="card-actions justify-end">
          <div className="join join-vertical space-y-3">
           <button className="btn join-item">
            <Link to={`coffee-details/${_id}`}>View</Link>
           </button>
            <button className="btn join-item">
                  <Link to={`updateCoffee/${_id}`}>Edit</Link>
            </button>
            <button onClick={() => handleDelete(_id)} className="btn join-item">
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoffeeCard;
