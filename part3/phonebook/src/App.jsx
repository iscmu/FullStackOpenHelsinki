import { useState, useEffect} from 'react'
import personService from '/services/persons'
import Notification from '/components/Notification'

const Persons = ({props, personService, setPersons}) => {
  const handleClick = (id, name) => {
    if (window.confirm(`Delete ${name} `)) {
      personService.deletePerson(id)
      setPersons(props.filter(person => person.id != id))
    }
  }
  return props.map(person => <div key={person.name}>{person.name} {person.number} <button onClick={() => handleClick(person.id, person.name)}>delete</button></div>)
}

const PersonForm = ({newName, newNumber, setPersons, setNewName, setNewNumber, persons, personService, setNotificationMessage}) =>{

  const addInfo = (event) => {
    event.preventDefault()
    const item = {name: newName, number: newNumber}

    for (const person of persons) {
      if(person.name === newName) {
        if(window.confirm(`${person.name} already added to phonebook, replace old number with a new one?`)) {
          personService
            .update(person.id, item)
            .then(response => {
              setPersons(persons.filter(p => p.id != person.id).concat(response.data))
              setNewName('')
              setNewNumber('')
              setNotificationMessage(`Updated ${newName}`)
              setTimeout(() => {
                setNotificationMessage(null)
              }, 5000)
            })
            .catch(error => {
              console.log(error)
              setNotificationMessage(`Information of ${item.name} was already deleted from server`)
              setTimeout(() => {
                setNotificationMessage(null)
              }, 5000)
              setPersons(persons.filter(n => n.id !== person.id))
            })
        }
        return
      }
    }

    personService
      .create(item)
      .then(response => {
        console.log("HERE")
        setPersons(persons.concat(response.data))
        setNewName('')
        setNewNumber('')
        setNotificationMessage(`Added ${item.name}`)
        setTimeout(() => {
          setNotificationMessage(null)
        }, 5000)
      })
      .catch(
        error => {
          setNotificationMessage(error.response.data.error)
        }
      )
  }

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  return (
    <form onSubmit={addInfo}>
      <div>
        name: <input value={newName} onChange={handleNameChange}/>
      </div>
      <div>
        number: <input value={newNumber} onChange={handleNumberChange}/>
      </div>
      <div>
        <button type="submit">add</button>
      </div>
    </form>
  )
}

const Filter = ({setNewFilterName, filterName}) => {
  const handleFilterChange = (event) => {
    setNewFilterName(event.target.value.toLowerCase())
  }
  return (
    <div>
      filter shown with <input value={filterName} onChange={handleFilterChange}/>
    </div>
  )
}

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filterName, setNewFilterName] = useState('')

  const [notificationMessage, setNotificationMessage] = useState(null)

  useEffect(() => {
    personService
      .getAll()
      .then(response => {setPersons(response.data)})
  }, [])

  const personsToShow = persons.filter(person => (person.name).toLowerCase().includes(filterName))
  return (
    <div>
      <Notification message={notificationMessage}/>
      <h2>Phonebook</h2>
      <Filter filterName={filterName} setNewFilterName={setNewFilterName}/>
      <h3>add a new</h3>
      <PersonForm 
        newName={newName} 
        newNumber={newNumber} 
        setPersons={setPersons}
        setNewName={setNewName} 
        setNewNumber={setNewNumber} 
        persons={persons} 
        personService={personService}
        setNotificationMessage={setNotificationMessage}
      />
      <h3>Numbers</h3>
      <Persons props={personsToShow} personService={personService} setPersons={setPersons}/>
    </div>
  )
}

export default App