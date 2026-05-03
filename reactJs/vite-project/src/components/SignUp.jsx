import React, {useState} from 'react'

const SignUp = () => {
     const [username, setUsername] = useState("")
     const [email, setEmail] = useState("")
     const [mobile, setMobile] = useState("")
     const [passsword, setPasssword] = useState("")
     const [repassword, setRepassword] = useState("")
     let submitHandler=(e)=>{
          e.preventDefault();
          if(passsword == repassword){
               alert(`Welcome`)
          }else{
               alert(`Wrong Password`)
          }

          alert()
     }
  return (
    <>
    <h1>User sign up</h1>
     <form onSubmit={(e)=>{submitHandler(e)}}>

          <input type="text"
          placeholder='user name'
          onChange={(e)=>{setUsername(e.target.value)}}
          name='username'
          value={username} /> <br />

          <input type="text"
          placeholder='email'
          onChange={(e)=>{setEmail(e.target.value)}}
          name='email'
          value={email} /> <br />

          <input type="text"
          name='mobile'
          placeholder='Mobile no'
          value={mobile}
          onChange={(e)=>{setMobile(e.target.value)}} />
          <br />

          <input type="text"
          placeholder='password'
          name='password'
          value={passsword}
          onChange={(e)=>{setPasssword(e.target.value)}} /> <br />

          <input type="text"
          placeholder='Re-password'
          name='repassword'
          value={repassword}
          onChange={(e)=>{setRepassword(e.target.value)}} /> <br />
          <button>SignUp</button>
     </form>
    </>
  )
}

export default SignUp