import Demo from "./components/Demo/Demo";

function App() {

  const studentDetails = [
    {
      name: "Siyam",
      age: 25,
    },
    {
      name: "Raiyan",
      age: 20,
    },
    {
      name: "Rafsun",
      age: 25,
    }
  ]

  return (
    <>
      {
        studentDetails.map((item)=>(
          <Demo details = {item}></Demo>
        ))
      }
    </>
  )
}

export default App
