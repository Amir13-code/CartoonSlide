function Zer({ number, color }) {
  return (
    <div className="text-center">
      <div className={`text-8xl font-bold ${color}`}>
        {number}
      </div>
    </div>
  );
}

export default Zer;