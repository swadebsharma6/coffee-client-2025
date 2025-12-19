import { useLoaderData } from "react-router";


const CoffeeDetails = () => {
      const coffee = useLoaderData();
      const { photo, name, category, price, supplier, taste, details } = coffee;
      return (
            <div>
                  
                  <div className="card card-side flex justify-center items-center bg-base-100 shadow-lg  md:p-10 p-6">
                       <figure>
                         <img className="w-full" src={photo} alt="Coffee" />
                       </figure>
                       
                         <div className="space-y-3">
                           <h2 className="font-semibold">Name: {name}</h2>
                           <p className="font-semibold text-sm">Category: {category}</p>
                           <p className="font-semibold text-sm">Supplier: {supplier}</p>
                           <p className="font-semibold text-sm">Taste: {taste ? taste : 'Good'}</p>
                           <p className="font-semibold text-sm">Details: {details}</p>
                           <p className="font-semibold text-sm">Price: {price} taka</p>
                         </div>
                     </div>
            </div>
      );
};

export default CoffeeDetails;