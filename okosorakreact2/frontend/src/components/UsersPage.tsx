import { useState } from "react";
import { Table, Button, Form } from "react-bootstrap";

interface User { id:number; name:string; banned:boolean }

export function UsersPage() {
  const [users, setUsers] = useState<User[]>([{id:1,name:"Levente",banned:false},{id:2,name:"Anna",banned:true}]);
  const [newUser,setNewUser] = useState("");

  const addUser = () => { if(!newUser.trim()) return; setUsers([...users,{id:users.length+1,name:newUser,banned:false}]); setNewUser(""); };
  const toggleBan = (id:number)=>{ setUsers(users.map(u=>u.id===id?{...u,banned:!u.banned}:u))};

  return <>
    <h2>Felhasználók</h2>
    <Form className="d-flex gap-2 mb-3">
      <Form.Control placeholder="Felhasználó neve" value={newUser} onChange={e=>setNewUser(e.target.value)}/>
      <Button onClick={addUser}>Hozzáadás</Button>
    </Form>
    <Table hover>
      <thead><tr><th>ID</th><th>Név</th><th>Státusz</th><th>Művelet</th></tr></thead>
      <tbody>
        {users.map(u=>(
          <tr key={u.id}>
            <td>{u.id}</td>
            <td>{u.name}</td>
            <td>{u.banned?"Bannolva":"Aktív"}</td>
            <td><Button variant={u.banned?"success":"danger"} onClick={()=>toggleBan(u.id)}>{u.banned?"Engedélyezés":"Bannolás"}</Button></td>
          </tr>
        ))}
      </tbody>
    </Table>
  </>
}
