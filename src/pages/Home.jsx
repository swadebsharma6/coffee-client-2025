import { useLoaderData } from "react-router";
import CoffeeCard from "../components/CoffeeCard";
import { useState } from "react";


const Home = () => {
      const initialCoffees = useLoaderData();
      const [coffees, setCoffees] = useState(initialCoffees)
      return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 ">
                  {
                        coffees.map(coffee => <CoffeeCard
                        key={coffee._id}
                        coffee={coffee}
                        coffees={coffees}
                        setCoffees={setCoffees}
                        ></CoffeeCard>)
                  }
            </div>
      );
};

export default Home;