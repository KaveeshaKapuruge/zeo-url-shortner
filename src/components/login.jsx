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
import { useState } from "react"
import * as Yup from 'yup'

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
    <Error message={"some error"}/>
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
        {true ?<BeatLoader/>:"Login"}
    </Button>
  </CardFooter>
    </Card>
  )
}

export default Login
