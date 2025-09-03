import CarShowroomCard from "../CarShowroomCard";

const HomeShowrooms = ({ showrooms }) => {
  return (
    <section>
      <div className="mx-auto px-4">
        <ul className="grid max-sm:grid-cols-1 max-md:grid-cols-2 max-lg:grid-cols-3 lg:grid-cols-4 gap-6">
          {showrooms.map((showroom, index) => (
            <CarShowroomCard key={index} showroom={showroom} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default HomeShowrooms;
