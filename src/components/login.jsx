import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "./ui/input"
import { Button } from "./ui/button"
import { BeatLoader } from "react-spinners"
import Error from "./error"
import { use, useEffect, useState } from "react"
import * as Yup from 'yup'
import { login } from "@/db/apiAuth"
import useFetch from "@/hooks/use-fetch";
import { Navigate } from "react-router-dom"
import { UrlState } from "@/context"




const Login = () => {
    const [formData, setFormData] = useState({
        email:"",
        password:"",
    })
    const [errors,setErrors] = useState([])
    const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
        ...prevState,
        [name]: value,
    }));
    };

    const {data,error,loading,fn:fnLogin} = useFetch (login,formData)
    const {fetchUser}=UrlState();

    useEffect (()=>{
        console.log(data)
        if (error === null && data){
           navigate(`/dashboard?${longLink ? `createNew=${longLink}` : ""}`); 
         }
    },[data,error])
    
    const handleLogin =async()=>{
        setErrors([])
        try{
            const schema =Yup.object().shape({
                email:Yup.string()
                    .email("Invalid Email")
                    .required("Email is required"),
                password:Yup.string()
                    .min(6,"Password must be atleast 6 characters")
                    .required("Password is required"),
            })
            await schema.validate(formData,{abortEarly:false}) 
            await fnLogin()
            //api call
        }catch(e){
            const newError ={};

            e?.inner?.forEach((err) =>{
                newError[err.path]=err.message;
            })

            setErrors(newError);
        }
    }



  return (
    <Card>
  <CardHeader>
    <CardTitle>Login </CardTitle>
    <CardDescription>to your account if you already have one</CardDescription>
    <CardAction>Card Action</CardAction>
    {error && <Error message={error.message}/>}
  </CardHeader>
  <CardContent className="space-y-2">
    <div className="space-y-1">
        <Input name="email" type="email" placeholder="Enter your email" onChange={handleInputChange}></Input>
        {errors.email && <Error message={errors.email}/>}
    </div>
    <div className="space-y-1">
        <Input name="password" type="password" placeholder="Enter your password" onChange={handleInputChange}></Input>
        {errors.password && <Error message={errors.password}/>}
    </div>
  </CardContent>
  <CardFooter>
    <Button onClick={handleLogin}>
        {loading ?<BeatLoader/>:"Login"}
    </Button>
  </CardFooter>
    </Card>
  )
}

export default Login
