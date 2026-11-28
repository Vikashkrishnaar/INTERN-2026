import { useEffect, useState } from "react"
import axios from "axios"
import {
  Table,
  TableHeader,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
} from "@/components/ui/table"

const USERS_URL = "https://jsonplaceholder.typicode.com/users"

const Users = () => {
  const [users, setUsers] = useState([])

  useEffect(() => {
    const loadAndUpdateUsers = async () => {
      try {
        const [usersResponse, createdUser] = await Promise.all([
          axios.get(USERS_URL),
          axios.post(USERS_URL, {
            name: "Test",
            email: "test@gmail.com",
          }),
          axios.delete(`${USERS_URL}/11`),
        ])

        setUsers(usersResponse.data)
        console.log("Created user:", createdUser.data)
        console.log("User deleted")
      } catch (error) {
        console.error("Failed to load or update users:", error)
      }
    }

    void loadAndUpdateUsers()
  }, [])

  return (
    <div>
      <h1>User Names</h1>
      <hr />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export default Users
