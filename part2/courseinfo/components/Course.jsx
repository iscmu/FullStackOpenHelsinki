const Header = (props) => <h1>{props.course}</h1>

const Content = (props) => (
  <div>
    { props.parts.map(part => <Part key={part.id} part={part} />) }
  </div>
)

const Part = (props) => (
  <p>
    {props.part.name} {props.part.exercises}
  </p>
)

const Total = (props) => <p><strong>Total of {props.total} exercises</strong></p>

const Course = ({course}) => {

  return (
    <div>
      <Header course={course.name} />
      <Content parts={course.parts} />
      <Total total={course.parts.reduce((accumulator, currentValue) => accumulator + currentValue.exercises, 0)} />
    </div>
  )
}

export default Course