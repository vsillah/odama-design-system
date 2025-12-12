import React from 'react'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../components/Table'
import { Badge } from '../../components/Badge'

export const TableSection: React.FC = () => {
  const [selectedRow, setSelectedRow] = React.useState<number | null>(null)
  
  const data = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Inactive' },
    { id: 4, name: 'Alice Williams', email: 'alice@example.com', role: 'Manager', status: 'Active' },
    { id: 5, name: 'Charlie Brown', email: 'charlie@example.com', role: 'User', status: 'Active' },
  ]
  
  return (
    <section className="mb-64">
      <h2 className="text-h2 font-bold mb-32">Tables</h2>
      
      <div className="space-y-32">
        <div>
          <h3 className="text-h4 font-semibold mb-16">Basic Table</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((row) => (
                <TableRow 
                  key={row.id}
                  selected={selectedRow === row.id}
                  onClick={() => setSelectedRow(row.id)}
                  className="cursor-pointer"
                >
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.email}</TableCell>
                  <TableCell>{row.role}</TableCell>
                  <TableCell>
                    <Badge variant={row.status === 'Active' ? 'success' : 'secondary'}>
                      {row.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <p className="text-body-small text-middle-grey mt-12">
            Click on a row to select it
          </p>
        </div>
        
        <div>
          <h3 className="text-h4 font-semibold mb-16">Alternating Rows</h3>
          <Table alternatingRows>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.email}</TableCell>
                  <TableCell>{row.role}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  )
}
