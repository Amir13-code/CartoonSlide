import Zer from "./Zer"; 
import Button from "./Button";

function ZerGame({ leftNumber, rightNumber, zerAt }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-200 to-pink-200">
      <h1 className="text-4xl font-extrabold text-purple-700 mb-10">
        🎲 Şeş-Beş Oyunu
      </h1>

      <div className="grid grid-cols-2 gap-10 text-center mb-10">
        <Zer number={leftNumber} color="text-purple-600" />
        <Zer number={rightNumber} color="text-pink-600" />
      </div>

      <Button onClick={zerAt} />
    </div>
  );
}

export default ZerGame;