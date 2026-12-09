import {z} from 'zod';

 const signupShema=z.object({
    name:z.string().min(2),
    email:z.email(),
    password:z.string().min(8),
})

 const  signinSchema=z.object(
    {
        email:z.email(),
        password:z.string().min(1),
    }
)

export{ signupShema, signinSchema};