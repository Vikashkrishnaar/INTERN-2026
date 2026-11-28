import { useContext } from "react"
import { StudentContext } from "@/StudentContext"

const Greeting = () => {
  const studentName = useContext(StudentContext)

  return <h2 className="text-2xl font-semibold">Greeting {studentName}</h2>
}

export default Greeting
