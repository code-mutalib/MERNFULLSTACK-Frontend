import React from 'react'
import Card from './components/Card'

const App = () => {
  let user=[
  {
    "username": "Aarav_Shah",
    "age": 24,
    "profession": "Frontend Developer",
    "profilePhoto": "https://randomuser.me/api/portraits/men/75.jpg",
    "description": "Passionate about building modern UIs using React and Tailwind. Loves coding and coffee."
  },
  {
    "username": "Meera_Patel",
    "age": 28,
    "profession": "Graphic Designer",
    "profilePhoto": "https://randomuser.me/api/portraits/women/44.jpg",
    "description": "Creative designer specializing in branding, UI/UX, and digital illustrations."
  },
  {
    "username": "Rohan_Verma",
    "age": 30,
    "profession": "Data Analyst",
    "profilePhoto": "https://randomuser.me/api/portraits/men/32.jpg",
    "description": "Data-driven mindset with experience in Python, SQL, and data visualization tools."
  },
  {
    "username": "Sara_Khan",
    "age": 26,
    "profession": "Content Writer",
    "profilePhoto": "https://randomuser.me/api/portraits/women/68.jpg",
    "description": "Writes engaging articles and marketing content. Loves traveling and blogging."
  },
  {
    "username": "Aditya_Rao",
    "age": 35,
    "profession": "Project Manager",
    "profilePhoto": "https://randomuser.me/api/portraits/men/9.jpg",
    "description": "Experienced manager skilled in team leadership, planning, and agile workflow."
  }
]

  return (
    <>
    <div>
      <div className='p-10'>
        {user.map((elem,ind)=>{
          return <Card key={ind} username={elem.username} age={elem.age} profession={elem.profession} profilePhoto={elem.profilePhoto} description={elem.description} />
        })}
      </div>
    </div>
    </>
  )
}

export default App