const express = require('express')
const morgan = require('morgan')

require('dotenv').config()

const Person = require('./models/person')

const app = express()

app.use(express.static('dist'))
app.use(express.json())

morgan.token('body', function getId (req) {
    return JSON.stringify(req.body)
})
app.use(morgan(':method :url :response-time :body'))

app.get('/info', (request, response) => {
    Person.countDocuments({}).then(r => response.send(`<div>persons has info about ${r} people</div><p>${Date()}</p>`))
})

app.get('/api/persons', (request, response) => {
  Person.find({}).then(person => {
    response.json(person)
  })
})

app.put('/api/persons/:id', (request, response) => {
    newPerson = {"name" : request.body.name, "number" : request.body.number}
    Person.findByIdAndUpdate(
        request.params.id, 
        newPerson, 
        {returnDocument: 'after', runValidators: true}
     )
        .then(result => {
            response.status(200).json(result)
        })
        .catch(
            error => next(error)
        )
})

app.get('/api/persons/:id', (request, response) => {
    Person.findById(request.params.id).then(person => response.json(person))
})

app.delete('/api/persons/:id', (request, response) => {
    Person.findByIdAndDelete(request.params.id)
        .then(result => {
            response.status(204).end()
        })
        .catch(
            error => next(error)
        )
})

app.post('/api/persons', (request, response, next) => {
  const body = request.body

  if(!body.name || !body.number) {
    return response.status(400).json({ 
      error: 'incomplete name and/or number fields' 
    })
  }

//   if(persons.some(person => person.name === body.name)) {
//     return response.status(409).json({ 
//       error: 'name must be unique' 
//     })
//   }

  const newPerson = new Person({
    "name" : body.name,
    "number": body.number
  })

   newPerson.save()
   .then(savedPerson => {
    response.json(savedPerson)
   })
   .catch(error => next(error))
})

const unknownEndpoint = (request, response) => {
  response.status(404).send({ error: 'unknown endpoint' })
}

app.use(unknownEndpoint)

const errorHandler = (error, request, response, next) => {
  console.error(error.message)

  if (error.name === 'CastError') {
    return response.status(400).send({ error: 'malformatted id' })
  } else if (error.name === 'ValidationError') {
    return response.status(400).json({ error: error.message })
  }

  next(error)
}

app.use(errorHandler)

const PORT = process.env.PORT
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})