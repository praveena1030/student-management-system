import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem('students')
    return savedStudents ? JSON.parse(savedStudents) : []
  })

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('')
  const [phone, setPhone] = useState('')
  const [search, setSearch] = useState('')
  const [editId, setEditId] = useState(null)

  // Save student data permanently in browser
  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students))
  }, [students])

  // Register and update student
  const handleSubmit = (e) => {
    e.preventDefault()

    if (!name.trim() || !email.trim() || !department || !phone.trim()) {
      alert('Please fill all fields!')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert('Please enter a valid email!')
      return
    }

    if (!/^\d{10}$/.test(phone)) {
      alert('Phone number must contain 10 digits!')
      return
    }

    const student = {
      id: editId || Date.now(),
      name: name.trim(),
      email: email.trim(),
      department,
      phone
    }

    if (editId) {
      setStudents(prev =>
        prev.map(s => s.id === editId ? student : s)
      )
      alert('Student updated successfully!')
    } else {
      setStudents(prev => [...prev, student])
      alert('Student registered successfully!')
    }

    clearForm()
  }

  // Clear form
  const clearForm = () => {
    setName('')
    setEmail('')
    setDepartment('')
    setPhone('')
    setEditId(null)
  }

  // Edit student
  const handleEdit = (student) => {
    setName(student.name)
    setEmail(student.email)
    setDepartment(student.department)
    setPhone(student.phone)
    setEditId(student.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Delete student
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete?')) {
      setStudents(prev => prev.filter(s => s.id !== id))
      if (editId === id) clearForm()
    }
  }

  // Search student
  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">

      <header>
        <h1>🎓 Student Management</h1>
        <p>Student Registration & Management System</p>
      </header>

      <main>

        <section className="form-section">
          <h2>{editId ? 'Edit Student' : 'Register New Student'}</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Student Name"
              value={name}
              onChange={e => setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />

            <select
              value={department}
              onChange={e => setDepartment(e.target.value)}
            >
              <option value="">Select Department</option>
              <option value="AI & Data Science">AI & Data Science</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Electronics">Electronics</option>
            </select>

            <input
              type="tel"
              placeholder="10 Digit Phone Number"
              value={phone}
              onChange={e => setPhone(e.target.value)}
            />

            <button type="submit">
              {editId ? 'Update Student' : 'Register Student'}
            </button>

            {editId && (
              <button
                type="button"
                className="cancel"
                onClick={clearForm}
              >
                Cancel Edit
              </button>
            )}

          </form>
        </section>

        <section className="list-section">

          <h2>Registered Students</h2>

          <p className="count">
            Total Students: {students.length}
          </p>

          <input
            className="search"
            type="text"
            placeholder="🔍 Search student by name..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          {filteredStudents.length === 0 ? (

            <p className="empty">
              No students found. Register a student!
            </p>

          ) : (

            <div className="table-container">
              <table>

                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Phone</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStudents.map(student => (
                    <tr key={student.id}>

                      <td>{student.name}</td>
                      <td>{student.email}</td>
                      <td>{student.department}</td>
                      <td>{student.phone}</td>

                      <td>
                        <button
                          className="edit"
                          onClick={() => handleEdit(student)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete"
                          onClick={() => handleDelete(student.id)}
                        >
                          Delete
                        </button>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

          )}

        </section>

      </main>

      <footer>
        © 2026 Student Management System
      </footer>

    </div>
  )
}

export default App