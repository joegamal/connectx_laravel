import CourseCard from './Components/CourseCard/CourseCard'
import dummyDataBase from './data/data'
import Header from './Components/Header/Header'
import './App.css'

function App() {

  return (
    <>
      <Header/>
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
