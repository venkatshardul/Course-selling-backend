
import { signupShema, signinSchema } from "../types/type";
import { User } from "../db/users";
import { SignJWT } from "jose";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

const signup = async (req, res) => {

    const { success, data, error } =
        signupShema.safeParse(req.body);

    if (!success) {
        return res.status(400).json({
            error: error.issues
        });
    }

    try {
        const passwordHash = await Bun.password.hash(data.password);

        const user = await User.create({
            name: data.name,
            email: data.email,
            passwordHash,
            role: "student"
        });

        return res.status(201).json({
            message: "User created successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({
                error: "Email already exists"
            });
        }

        return res.status(500).json({
            error: "Internal server error"
        });
    }
};


const signin = async (req, res) => {

    const { success, data, error } =
        signinSchema.safeParse(req.body);

    if (!success) {
        return res.status(400).json({
            error: error.issues
        });
    }

    const user = await User.findOne({
        email: data.email
    });

    if (!user) {
        return res.status(401).json({
            error: "Invalid email or password"
        });
    }

    const isPasswordValid = await Bun.password.verify(
        data.password,
        user.passwordHash
    );

    if (!isPasswordValid) {
        return res.status(401).json({
            error: "Invalid email or password"
        });
    }

    const token = await new SignJWT({
        id: user._id.toString(),
        role: user.role
    })
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("1h")
        .sign(secret);

    return res.status(200).json({
        message: "Signin successful",
        token
    });
};

export { signup, signin };
