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

const Login = () => {
    const [formData, setFormData] = useState({
        email:"",
        password:"",
    })
    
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
        <Input name="email" type="email" placeholder="Enter your email"></Input>
        <Error message={"some error"}/>
    </div>
    <div className="space-y-1">
        <Input name="password" type="password" placeholder="Enter your password"></Input>
        <Error message={"some error"}/>
    </div>
  </CardContent>
  <CardFooter>
    <Button>
        {true ?<BeatLoader/>:"Login"}
    </Button>
  </CardFooter>
    </Card>
  )
}

export default Login
