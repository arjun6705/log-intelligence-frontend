const Card = ({ title, value }) => (
  <div className="bg-white shadow p-4 rounded-md w-48">
    <p className="text-gray-500">{title}</p>
    <h2 className="text-2xl font-bold">{value}</h2>
  </div>
);

export default Card;
