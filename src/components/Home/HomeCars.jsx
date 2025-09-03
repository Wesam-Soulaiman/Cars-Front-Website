import CarCard from "../CarCard/CarCard";

const HomeCars = ({ cars }) => {
  return (
    <section>
      <div className="mx-auto px-4">
        <ul className="grid max-sm:grid-cols-1 max-lg:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {cars?.slice(0, 4).map((car, index) => (
            <CarCard key={index} car={car} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default HomeCars;
