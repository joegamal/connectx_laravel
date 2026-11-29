import CourseCard from './Components/CourseCard'
import dummyDataBase from './data/data'
import './App.css'

function App() {

  return (
    <>
      <section className='mainBody'>

        {/* <CourseCard>
          <p>this is from child:</p>
        </CourseCard>
        <CourseCard />
        <CourseCard />
        <CourseCard />
        <CourseCard />
        <CourseCard /> */}

        {dummyDataBase.map((course) => <CourseCard {...course}/>)}

      </section>
    </>
  )
}

export default App
