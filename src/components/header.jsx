import { Link, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { DropdownMenu } from "./ui/dropdown-menu";
import { DropdownMenuTrigger } from "./ui/dropdown-menu";
import { DropdownMenuContent } from "./ui/dropdown-menu";
import { DropdownMenuLabel } from "./ui/dropdown-menu";
import { DropdownMenuItem } from "./ui/dropdown-menu";
import { DropdownMenuSeparator } from "./ui/dropdown-menu";
import { Avatar } from "./ui/avatar";
import { AvatarImage } from "./ui/avatar";
import { AvatarFallback } from "./ui/avatar";
import { LinkIcon, LogOut } from "lucide-react";

const Header = () => {

    const navigate =useNavigate();
    const user =false;
  return (
    <nav className="py-4 container mx-auto flex justify-between items-center sticky top-0 z-50 py-4 container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-4">
        <Link to="/">
        <img src="/zeo-transparent.png"  className="h-16 margin-10" alt="zeo logo" /></Link>
        <div className="font-bold text-lg">
            ZEO Url Shortner
        </div>
        </div>
        <div>
            {!user ?
                <Button onClick={()=>navigate("/auth")}>Login</Button>
             :(
                <DropdownMenu>
                    <DropdownMenuTrigger className="w-8 rounded-full overflow-hidden" >
                        <Avatar>
                            <AvatarImage src="https://github.com/shadcn.png" />
                            <AvatarFallback>KK</AvatarFallback>
                            </Avatar>
                    </DropdownMenuTrigger>
                <   DropdownMenuContent>
                        <DropdownMenuLabel>Kaveesha Kapuruge</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        
                        
                        <DropdownMenuItem>
                            <LinkIcon className="mr-2 h-4 w-4"/>
                            <span>
                                My Links
                            </span>
                            
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-400">
                            <LogOut className="mr-2 h-4 w-4"/>
                            <span>
                                Log Out
                            </span>
                            </DropdownMenuItem>
                    </DropdownMenuContent>
                    </DropdownMenu>
                )
            }
            
        </div>
    </nav>
  )
}

export default Header
