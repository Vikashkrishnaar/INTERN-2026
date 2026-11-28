import Parent from "@/components/Parent"
import { StudentContext } from "@/StudentContext"
import Count from "@/hooks/Count"

const About = () => (
  <section className="space-y-8">
    <h1 className="text-4xl font-bold">About</h1>
    <StudentContext.Provider value="Student">
      <Parent />
    </StudentContext.Provider>
    <Count />
  </section>
)

export default About
