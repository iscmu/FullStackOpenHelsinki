const mongoose = require('mongoose')

if (process.argv.length < 3) {
  console.log('give password as argument')
  process.exit(1)
}

const password = process.argv[2]

const url = `mongodb+srv://isergazi_db_user:${password}@cluster0.iuccq5n.mongodb.net/testPhoneApp?retryWrites=true&w=majority&appName=Cluster0`

mongoose.set('strictQuery', false)
mongoose.connect(url)

const noteSchema = new mongoose.Schema({
  name: String,
  phone: String,
})

const Person = mongoose.model('Person', noteSchema)

if (process.argv.length > 3) {

    const note = new Person({
    name: process.argv[3],
    phone: process.argv[4],
    })

    note.save().then(() => {
        console.log(`added ${process.argv[3]} ${process.argv[4]}`)
        mongoose.connection.close()
    })
} else {
    Person.find({})
    .then((result) => {
        result.forEach((person) => {
            console.log(person.name, person.phone)
        })
        mongoose.connection.close()
    })
}
