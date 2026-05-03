import React ,{ useState } from 'react'


const SignUpForm = () => {
    const [userForm, setUserForm] = useState({
        username:"",
        email:"",
        mobile:"",
        password:"",
        repassword:""
    })
    let changeHandler=(e)=>{
        // let name=e.target.name
        // let value=e.target.value
        //let {name,value}=e.target
        setUserForm({...userForm,
            [e.target.name]:e.target.value
        })
    }
    let submitHandler=(e)=>{
        e.preventDefault();
        console.log(userForm)
        alert(userForm.username)
        alert(userForm.email)
        alert(userForm.mobile)
        alert(userForm.password)
        alert(userForm.repassword)
    }
return (
    <div>
        <h1>user sign up</h1>
     <form onSubmit={(e)=>{
        submitHandler(e)
     }}>
          
     <input type="text" 
     name="username"
     placeholder='enter name'
     value={userForm.username}
     onChange={(e)=>{changeHandler(e)}}/>
     <br />

     <input type="text" 
     name="email"
     placeholder='enter email'
     value={userForm.email}
     onChange={(e)=>{changeHandler(e)}}/>
    

     <input type="text"
     name='mobile'
     placeholder='enter mobile no'
     value={userForm.mobile}
     onChange={(e)=>{changeHandler(e)}} />

     <input type="text"
     placeholder='enter password'
     name='password'
     value={userForm.password}
     onChange={(e)=>{changeHandler(e)}} />

     <input type="text"
     placeholder='enter re-password'
     name='repassword'
     value={userForm.repassword}
     onCanPlay={(e)=>{changeHandler(e)}} />

      <button> sign up </button>
     </form>
    </div>
  )
}

export default SignUpForm