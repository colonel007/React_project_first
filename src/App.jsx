function App() {

  let name = "Abhishek";
  let age = 21;
  let isStudent = true;
  let hasFees = true;
  let city = "Nagpur";
  let marks = 75;
  return (
    <>
    <h2>{name.toUpperCase()}</h2>
    <p>{age}</p>
    {isStudent ? " Currently Studying" : " Working Professional"}
    {isStudent && hasFees && <button>Pay Fees</button>}
    <h3>Hello {name}, from {city}!</h3>
    <h3>
  {marks >= 40 ? "✅ Passed" : "❌ Failed"}
</h3>
    </>
  )
}

export default App