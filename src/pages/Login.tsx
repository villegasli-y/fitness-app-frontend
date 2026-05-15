import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useNavigate } from "@tanstack/react-router"

export function Login() {
    const navigate = useNavigate();
    return (
        <Card className="w-full max-w-sm shadow-md">
            <CardHeader>
                <CardTitle>Login to your account</CardTitle>

            </CardHeader>
            <CardContent>
                <form>
                    <div className="flex flex-col gap-6">
                        <div className="grid gap-2">
                            <Label htmlFor="email">Correo</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="m@example.com"
                                required
                            />
                        </div>
                        <div className="grid gap-2">
                            <div className="flex items-center">
                                <Label htmlFor="password">Contraseña</Label>
                                <a
                                    href="#"
                                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline text-blue-500"
                                >
                                    ¿Olvidaste tu contraseña?
                                </a>
                            </div>
                            <Input id="password" type="password" required />
                        </div>
                    </div>
                </form>
            </CardContent>
            <CardFooter className="flex-col gap-4">
                <Button type="button" className="w-full hover:bg-green-900" onClick={() => {navigate({to: "/dashboard"})}}>
                    Login
                </Button>
                <Button variant={"outline"} className="w-full">Registrarse</Button>
            </CardFooter>
        </Card>
    )
}
